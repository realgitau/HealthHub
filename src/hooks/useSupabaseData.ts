import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';
import type {
  ProviderWithProfile,
  AppointmentWithDetails,
  Review,
  Notification,
  Profile,
} from '../types/supabase';

// Generic hook for data fetching with loading and error states
export function useSupabaseQuery<T>(
  queryFn: () => Promise<{ data: T | null; error: any }>,
  deps: any[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const result = await queryFn();
        if (result.error) {
          setError(result.error.message || 'An error occurred');
        } else {
          setData(result.data);
        }
      } catch (err: any) {
        setError(err.message || 'An unexpected error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, deps);

  const refetch = async () => {
    // Re-run the query function
    setLoading(true);
    setError(null);
    
    try {
      const result = await queryFn();
      if (result.error) {
        setError(result.error.message || 'An error occurred');
      } else {
        setData(result.data);
      }
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, refetch };
}

// Provider-related hooks
export function useProviders(filters?: { 
  verified?: boolean; 
  accepting_patients?: boolean; 
  specialization?: string;
  city?: string;
}) {
  const queryFn = async () => {
    let query = supabase
      .from('provider_profiles')
      .select(`
        *,
        profiles(full_name, email, phone, city, country),
        reviews(rating, review_text, created_at)
      `);

    if (filters?.verified) {
      query = query.eq('verified', filters.verified);
    }
    if (filters?.accepting_patients) {
      query = query.eq('accepting_patients', filters.accepting_patients);
    }
    if (filters?.specialization) {
      query = query.ilike('specialization', `%${filters.specialization}%`);
    }
    if (filters?.city) {
      query = query.eq('profiles.city', filters.city);
    }

    const { data, error } = await query;
    return { data: data as ProviderWithProfile[] | null, error };
  };

  return useSupabaseQuery<ProviderWithProfile[]>(queryFn, [filters]);
}

export function useProvider(providerId: string) {
  const queryFn = async () => {
    const { data, error } = await supabase
      .from('provider_profiles')
      .select(`
        *,
        profiles(full_name, email, phone, city, country, address),
        reviews(rating, review_text, created_at, profiles(full_name))
      `)
      .eq('id', providerId)
      .single();

    return { data: data as ProviderWithProfile | null, error };
  };

  return useSupabaseQuery<ProviderWithProfile>(queryFn, [providerId]);
}

// Appointment-related hooks
export function useAppointments(userId?: string, role?: 'patient' | 'provider') {
  const { profile } = useAuth();
  const actualUserId = userId || profile?.id;
  const actualRole = role || profile?.role;

  const queryFn = async () => {
    if (!actualUserId || !actualRole) {
      return { data: null, error: { message: 'User not authenticated' } };
    }

    let query = supabase
      .from('appointments')
      .select(`
        *,
        patient:profiles!appointments_patient_id_fkey(full_name, email, phone),
        provider:provider_profiles!appointments_provider_id_fkey(
          *,
          profiles(full_name, email, phone)
        ),
        clinics(*),
        payments(*)
      `);

    if (actualRole === 'patient') {
      query = query.eq('patient_id', actualUserId);
    } else if (actualRole === 'provider') {
      query = query.eq('provider_id', actualUserId);
    }

    query = query.order('appointment_date', { ascending: false });

    const { data, error } = await query;
    return { data: data as AppointmentWithDetails[] | null, error };
  };

  return useSupabaseQuery<AppointmentWithDetails[]>(queryFn, [actualUserId, actualRole]);
}

// --- NEW HOOK ---
export function useAppointment(appointmentId: string) {
  const queryFn = async () => {
    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        patient:profiles!appointments_patient_id_fkey(*),
        provider_profiles:provider_profiles!appointments_provider_id_fkey(
          *,
          profiles(*)
        ),
        clinics(*),
        payments(*)
      `)
      .eq('id', appointmentId)
      .single();

    return { data: data as AppointmentWithDetails | null, error };
  };

  return useSupabaseQuery<AppointmentWithDetails>(queryFn, [appointmentId]);
}


export function useUpcomingAppointments(userId?: string, role?: 'patient' | 'provider') {
  const { profile } = useAuth();
  const actualUserId = userId || profile?.id;
  const actualRole = role || profile?.role;

  const queryFn = async () => {
    if (!actualUserId || !actualRole) {
      return { data: null, error: { message: 'User not authenticated' } };
    }

    const today = new Date().toISOString().split('T')[0];

    let query = supabase
      .from('appointments')
      .select(`
        *,
        patient:profiles!appointments_patient_id_fkey(full_name, email, phone),
        provider_profiles:provider_profiles!appointments_provider_id_fkey(
          *,
          profiles(full_name, email, phone, city)
        ),
        clinics(*)
      `)
      .gte('appointment_date', today)
      .in('status', ['scheduled', 'confirmed']);

    if (actualRole === 'patient') {
      query = query.eq('patient_id', actualUserId);
    } else if (actualRole === 'provider') {
      query = query.eq('provider_id', actualUserId);
    }

    query = query
      .order('appointment_date', { ascending: true })
      .order('appointment_time', { ascending: true })
      .limit(10);

    const { data, error } = await query;
    return { data: data as AppointmentWithDetails[] | null, error };
  };

  return useSupabaseQuery<AppointmentWithDetails[]>(queryFn, [actualUserId, actualRole]);
}

// Review-related hooks
export function useProviderReviews(providerId: string) {
  const queryFn = async () => {
    const { data, error } = await supabase
      .from('reviews')
      .select(`
        *,
        patient:profiles!reviews_patient_id_fkey(full_name)
      `)
      .eq('provider_id', providerId)
      .order('created_at', { ascending: false });

    return { data, error };
  };

  return useSupabaseQuery<Review[]>(queryFn, [providerId]);
}

// Notification hooks
export function useNotifications(userId?: string) {
  const { profile } = useAuth();
  const actualUserId = userId || profile?.id;

  const queryFn = async () => {
    if (!actualUserId) {
      return { data: null, error: { message: 'User not authenticated' } };
    }

    const { data, error } = await supabase
      .from('notifications')
      .select('*')
      .eq('user_id', actualUserId)
      .order('created_at', { ascending: false });

    return { data, error };
  };

  return useSupabaseQuery<Notification[]>(queryFn, [actualUserId]);
}

// Profile hooks
export function useProfile(userId?: string) {
  const { profile: authProfile } = useAuth();
  const actualUserId = userId || authProfile?.id;

  const queryFn = async () => {
    if (!actualUserId) {
      return { data: null, error: { message: 'User not authenticated' } };
    }

    const { data, error } = await supabase
      .from('profiles')
      .select(`
        *,
        provider_profiles(*)
      `)
      .eq('id', actualUserId)
      .single();

    return { data, error };
  };

  return useSupabaseQuery<Profile>(queryFn, [actualUserId]);
}

// --- NEW HOOK ---
export function usePatientProfile(patientId: string) {
    const queryFn = async () => {
        if (!patientId) {
            return { data: null, error: { message: 'Patient ID is required' } };
        }
        const { data, error } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', patientId)
            .eq('role', 'patient')
            .single();
        return { data: data as Profile | null, error };
    };
    return useSupabaseQuery<Profile>(queryFn, [patientId]);
}


// Analytics hooks for providers
export function useProviderStats(providerId?: string) {
  const { profile } = useAuth();
  const actualProviderId = providerId || profile?.id;

  const queryFn = async () => {
    if (!actualProviderId) {
      return { data: null, error: { message: 'Provider not authenticated' } };
    }

    // Get total appointments
    const { data: appointments, error: appointmentsError } = await supabase
      .from('appointments')
      .select('id, status, consultation_fee, appointment_date')
      .eq('provider_id', actualProviderId);

    if (appointmentsError) {
      return { data: null, error: appointmentsError };
    }

    // Get reviews
    const { data: reviews, error: reviewsError } = await supabase
      .from('reviews')
      .select('rating')
      .eq('provider_id', actualProviderId);

    if (reviewsError) {
      return { data: null, error: reviewsError };
    }

    // Calculate stats
    const today = new Date().toISOString().split('T')[0];
    const thisMonth = new Date().getMonth();
    const thisYear = new Date().getFullYear();

    const todayRevenue = appointments
      ?.filter(a => a.appointment_date === today && a.status === 'completed')
      ?.reduce((sum, a) => sum + (a.consultation_fee || 0), 0) || 0;

    const thisMonthRevenue = appointments
      ?.filter(a => {
        const date = new Date(a.appointment_date);
        return date.getMonth() === thisMonth && 
               date.getFullYear() === thisYear && 
               a.status === 'completed';
      })
      ?.reduce((sum, a) => sum + (a.consultation_fee || 0), 0) || 0;

    const averageRating = reviews?.length ? 
      reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length : 0;

    const stats = {
      revenue: {
        today: todayRevenue,
        thisMonth: thisMonthRevenue,
      },
      appointments: {
        total: appointments?.length || 0,
        confirmed: appointments?.filter(a => a.status === 'confirmed').length || 0,
        completed: appointments?.filter(a => a.status === 'completed').length || 0,
        cancelled: appointments?.filter(a => a.status === 'cancelled').length || 0,
      },
      rating: {
        average: Math.round(averageRating * 10) / 10,
        totalReviews: reviews?.length || 0,
      },
    };

    return { data: stats, error: null };
  };

  return useSupabaseQuery(queryFn, [actualProviderId]);
}

// Mutation hooks for creating/updating data
// Provider profile hook specifically for authenticated provider
export function useProviderProfile() {
  const { profile } = useAuth();
  
  const queryFn = async () => {
    if (!profile?.id || profile?.role !== 'provider') {
      return { data: null, error: { message: 'Provider not authenticated' } };
    }

    try {
      // First, let's try to get the provider profile without .single() to see if any exist
      const { data, error } = await supabase
        .from('provider_profiles')
        .select(`
          *,
          profiles(
            full_name, 
            email, 
            phone, 
            city, 
            country,
            address
          ),
          reviews(
            rating, 
            review_text, 
            created_at,
            profiles(full_name)
          )
        `)
        .eq('user_id', profile.id);

      if (error) {
        return { data: null, error };
      }

      // Check if we have any results
      if (!data || data.length === 0) {
        return { data: null, error: null }; // No data, but no error either
      }

      // Take the first result (should be only one anyway)
      const providerData = data[0];

      // Calculate review statistics
      let reviewStats = {
        averageRating: 0,
        totalReviews: 0,
      };

      if (providerData && providerData.reviews && Array.isArray(providerData.reviews)) {
        const reviews = providerData.reviews as any[];
        reviewStats.totalReviews = reviews.length;
        
        if (reviews.length > 0) {
          const totalRating = reviews.reduce((sum: number, review: any) => sum + (review.rating || 0), 0);
          reviewStats.averageRating = Math.round((totalRating / reviews.length) * 10) / 10;
        }
      }

      // Transform data to include review stats
      const transformedData = {
        ...providerData,
        reviewStats,
      };

      return { data: transformedData, error: null };
    } catch (err) {
      return { data: null, error: err };
    }
  };

  return useSupabaseQuery(queryFn, [profile?.id, profile?.role]);
}

// Helper function to create a provider profile

export const useCreateProviderProfile = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createProviderProfile = async (providerData: {
    user_id: string;
    license_number: string;
    specialization: string;
    years_of_experience?: number;
    clinic_name?: string;
    clinic_address?: string;
    clinic_phone?: string;
    consultation_fee?: number;
    bio?: string;
  }) => {
    setLoading(true);
    setError(null);

    try {
      // First, ensure the user has a profile in the profiles table
      const { data: existingProfile } = await supabase
        .from('profiles')
        .select('id')
        .eq('id', providerData.user_id)
        .single();

      if (!existingProfile) {
        setError('User profile not found. Please complete your account setup first.');
        return null;
      }

      // Now create the provider profile
      const { data, error: supabaseError } = await supabase
        .from('provider_profiles')
        .insert({
          user_id: providerData.user_id,
          license_number: providerData.license_number,
          specialization: providerData.specialization,
          years_of_experience: providerData.years_of_experience || 0,
          clinic_name: providerData.clinic_name || 'Medical Clinic',
          clinic_address: providerData.clinic_address || 'Nairobi, Kenya',
          clinic_phone: providerData.clinic_phone || null,
          consultation_fee: providerData.consultation_fee || 2000,
          bio: providerData.bio || 'Experienced healthcare provider',
          verified: false,
          accepting_patients: true,
          languages_spoken: ['English'],
        })
        .select()
        .single();

      if (supabaseError) {
        setError(supabaseError.message);
        return null;
      }

      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { createProviderProfile, loading, error };
};

export const useCreateAppointment = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createAppointment = async (appointmentData: {
    patient_id: string;
    provider_id: string;
    appointment_date: string;
    appointment_time: string;
    reason_for_visit: string;
    consultation_fee?: number;
  }) => {
    setLoading(true);
    setError(null);

    try {
      const { data, error: supabaseError } = await supabase
        .from('appointments')
        .insert({
          ...appointmentData,
          status: 'scheduled' as const,
          duration_minutes: 30,
        })
        .select()
        .single();

      if (supabaseError) {
        setError(supabaseError.message);
        return null;
      }

      // Create notification for provider
      if (data) {
        await supabase.from('notifications').insert({
          user_id: appointmentData.provider_id,
          type: 'appointment_confirmed',
          title: 'New Appointment Booked',
          message: `You have a new appointment scheduled for ${appointmentData.appointment_date}.`,
          related_appointment_id: data.id,
        });
      }

      return data;
    } catch (err: any) {
      setError(err.message);
      return null;
    } finally {
      setLoading(false);
    }
  };

  return { createAppointment, loading, error };
};
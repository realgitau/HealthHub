// Supabase Database Types
export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: Profile;
        Insert: ProfileInsert;
        Update: ProfileUpdate;
      };
      provider_profiles: {
        Row: ProviderProfile;
        Insert: ProviderProfileInsert;
        Update: ProviderProfileUpdate;
      };
      appointments: {
        Row: Appointment;
        Insert: AppointmentInsert;
        Update: AppointmentUpdate;
      };
      reviews: {
        Row: Review;
        Insert: ReviewInsert;
        Update: ReviewUpdate;
      };
      notifications: {
        Row: Notification;
        Insert: NotificationInsert;
        Update: NotificationUpdate;
      };
      payments: {
        Row: Payment;
        Insert: PaymentInsert;
        Update: PaymentUpdate;
      };
      clinics: {
        Row: Clinic;
        Insert: ClinicInsert;
        Update: ClinicUpdate;
      };
      // --- NEWLY ADDED TABLES ---
      patient_domains: {
        Row: PatientDomain;
        Insert: PatientDomainInsert;
        Update: PatientDomainUpdate;
      };
      provider_schedules: {
        Row: ProviderSchedule;
        Insert: ProviderScheduleInsert;
        Update: ProviderScheduleUpdate;
      };
      // Add other new tables as needed from your schema
    };
    Enums: {
      user_role: 'patient' | 'provider';
      appointment_status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show' | 'blocked';
      payment_status: 'pending' | 'paid' | 'failed' | 'refunded';
      notification_type: 'appointment_reminder' | 'appointment_confirmed' | 'appointment_cancelled' | 'system_update';
    };
  };
}

// Core Tables
export interface Profile {
  id: string; // References auth.users.id
  email: string | null;
  full_name: string | null;
  role: Database['public']['Enums']['user_role'];
  phone: string | null;
  date_of_birth: string | null;
  gender: string | null;
  address: string | null;
  city: string | null;
  country: string | null;
  emergency_contact_name: string | null;
  emergency_contact_phone: string | null;
  medical_conditions: string[] | null;
  allergies: string[] | null;
  current_medications: string[] | null;
  insurance_provider: string | null;
  insurance_number: string | null;
  preferred_language: string | null;
  communication_preferences: string[] | null;
  onboarding_completed: boolean | null;
  created_at: string;
  updated_at: string;
}
export type ProfileInsert = Omit<Profile, 'id' | 'created_at' | 'updated_at'> & { id?: string };
export type ProfileUpdate = Partial<ProfileInsert>;

export interface ProviderProfile {
  id: string;
  user_id: string;
  license_number: string;
  specialization: string;
  years_of_experience: number | null;
  clinic_name: string | null;
  clinic_address: string | null;
  clinic_phone: string | null;
  clinic_website: string | null;
  consultation_fee: number | null;
  available_days: string[] | null;
  available_hours: string | null;
  bio: string | null;
  verification_documents: string[] | null;
  verified: boolean | null;
  accepting_patients: boolean | null;
  languages_spoken: string[] | null;
  created_at: string;
  updated_at: string;
}
export type ProviderProfileInsert = Omit<ProviderProfile, 'id' | 'created_at' | 'updated_at'> & { id?: string };
export type ProviderProfileUpdate = Partial<ProviderProfileInsert>;

export interface Appointment {
  id: string;
  patient_id: string;
  provider_id: string;
  clinic_id: string | null;
  appointment_date: string;
  appointment_time: string;
  duration_minutes: number | null;
  status: Database['public']['Enums']['appointment_status'];
  reason_for_visit: string | null;
  notes: string | null;
  consultation_fee: number | null;
  created_at: string;
  updated_at: string;
}
export type AppointmentInsert = Omit<Appointment, 'id' | 'created_at' | 'updated_at'> & { id?: string };
export type AppointmentUpdate = Partial<AppointmentInsert>;

export interface Review {
  id: string;
  patient_id: string;
  provider_id: string;
  appointment_id: string | null;
  rating: number;
  review_text: string | null;
  is_verified: boolean | null;
  created_at: string;
  updated_at: string;
}
export type ReviewInsert = Omit<Review, 'id' | 'created_at' | 'updated_at'> & { id?: string };
export type ReviewUpdate = Partial<ReviewInsert>;

export interface Notification {
  id: string;
  user_id: string;
  type: Database['public']['Enums']['notification_type'];
  title: string;
  message: string;
  related_appointment_id: string | null;
  is_read: boolean | null;
  sent_at: string | null;
  created_at: string;
}
export type NotificationInsert = Omit<Notification, 'id' | 'created_at'> & { id?: string };
export type NotificationUpdate = Partial<NotificationInsert>;

export interface Payment {
  id: string;
  appointment_id: string;
  amount: number;
  currency: string | null;
  status: Database['public']['Enums']['payment_status'];
  payment_method: string | null;
  transaction_id: string | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
}
export type PaymentInsert = Omit<Payment, 'id' | 'created_at' | 'updated_at'> & { id?: string };
export type PaymentUpdate = Partial<PaymentInsert>;

export interface Clinic {
  id: string;
  name: string;
  address: string;
  city: string;
  country: string | null;
  phone: string | null;
  email: string | null;
  website: string | null;
  created_at: string;
  updated_at: string;
}
export type ClinicInsert = Omit<Clinic, 'id' | 'created_at' | 'updated_at'> & { id?: string };
export type ClinicUpdate = Partial<ClinicInsert>;


// --- NEWLY ADDED TABLES BASED ON SCHEMA ---

export interface PatientDomain {
  id: string;
  user_id: string;
  domain_name: string;
  is_preferred: boolean | null;
  whois_data: Record<string, any> | null; // jsonb
  suggested_at: string;
  created_at: string;
}
export type PatientDomainInsert = Omit<PatientDomain, 'id' | 'suggested_at' | 'created_at'> & { id?: string };
export type PatientDomainUpdate = Partial<PatientDomainInsert>;

export interface ProviderSchedule {
    id: string;
    provider_id: string;
    clinic_id: string | null;
    day_of_week: 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';
    start_time: string;
    end_time: string;
    is_available: boolean | null;
    created_at: string;
    updated_at: string;
}
export type ProviderScheduleInsert = Omit<ProviderSchedule, 'id' | 'created_at' | 'updated_at'> & { id?: string };
export type ProviderScheduleUpdate = Partial<ProviderScheduleInsert>;


// Combined types for queries with joins
export interface ProviderWithProfile extends ProviderProfile {
  profiles: Profile | null;
  reviews: Review[];
}

export interface AppointmentWithDetails extends Appointment {
  patient: Profile | null;
  provider_profiles: ProviderWithProfile | null;
  clinics: Clinic | null;
  payments: Payment[];
}

export interface ProfileWithProvider extends Profile {
  provider_profiles: ProviderProfile[];
}
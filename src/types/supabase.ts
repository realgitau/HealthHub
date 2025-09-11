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
      medical_conditions: {
        Row: MedicalCondition;
        Insert: MedicalConditionInsert;
        Update: MedicalConditionUpdate;
      };
      medications: {
        Row: Medication;
        Insert: MedicalationInsert;
        Update: MedicationUpdate;
      };
      allergies: {
        Row: Allergy;
        Insert: AllergyInsert;
        Update: AllergyUpdate;
      };
      patient_medical_conditions: {
        Row: PatientMedicalCondition;
        Insert: PatientMedicalConditionInsert;
        Update: PatientMedicalConditionUpdate;
      };
      patient_medications: {
        Row: PatientMedication;
        Insert: PatientMedicationInsert;
        Update: PatientMedicationUpdate;
      };
      patient_allergies: {
        Row: PatientAllergy;
        Insert: PatientAllergyInsert;
        Update: PatientAllergyUpdate;
      };
      clinics: {
        Row: Clinic;
        Insert: ClinicInsert;
        Update: ClinicUpdate;
      };
      reviews: {
        Row: Review;
        Insert: ReviewInsert;
        Update: ReviewUpdate;
      };
      patient_favorites: {
        Row: PatientFavorite;
        Insert: PatientFavoriteInsert;
        Update: PatientFavoriteUpdate;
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
    };
  };
}

// Core Tables
export interface Profile {
  id: string; // References auth.users.id
  email: string | null;
  full_name: string | null;
  role: 'patient' | 'provider';
  phone: string | null;
  date_of_birth: string | null;
  gender: string | null;
  address: string | null;
  city: string | null;
  country: string | null; // Default: 'Kenya'
  emergency_contact_name: string | null;
  emergency_contact_phone: string | null;
  medical_conditions: string[] | null;
  allergies: string[] | null;
  current_medications: string[] | null;
  insurance_provider: string | null;
  insurance_number: string | null;
  preferred_language: string | null; // Default: 'English'
  communication_preferences: string[] | null;
  onboarding_completed: boolean | null; // Default: false
  created_at: string;
  updated_at: string;
}

export interface ProfileInsert extends Omit<Profile, 'id' | 'created_at' | 'updated_at'> {
  id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ProfileUpdate extends Partial<ProfileInsert> {}

export interface ProviderProfile {
  id: string;
  user_id: string; // References profiles.id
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
  verified: boolean | null; // Default: false
  accepting_patients: boolean | null; // Default: true
  languages_spoken: string[] | null; // Default: ['English']
  created_at: string;
  updated_at: string;
}

export interface ProviderProfileInsert extends Omit<ProviderProfile, 'id' | 'created_at' | 'updated_at'> {
  id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ProviderProfileUpdate extends Partial<ProviderProfileInsert> {}

export interface Appointment {
  id: string;
  patient_id: string; // References profiles.id
  provider_id: string; // References provider_profiles.id
  clinic_id: string | null; // References clinics.id
  appointment_date: string; // Date
  appointment_time: string; // Time
  duration_minutes: number | null; // Default: 30
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled' | 'no_show';
  reason_for_visit: string | null;
  notes: string | null;
  consultation_fee: number | null;
  created_at: string;
  updated_at: string;
}

export interface AppointmentInsert extends Omit<Appointment, 'id' | 'created_at' | 'updated_at'> {
  id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface AppointmentUpdate extends Partial<AppointmentInsert> {}

// Medical Data Tables
export interface MedicalCondition {
  id: string;
  name: string;
  description: string | null;
  icd_code: string | null;
  created_at: string;
}

export interface MedicalConditionInsert extends Omit<MedicalCondition, 'id' | 'created_at'> {
  id?: string;
  created_at?: string;
}

export interface MedicalConditionUpdate extends Partial<MedicalConditionInsert> {}

export interface Medication {
  id: string;
  name: string;
  generic_name: string | null;
  dosage_forms: string[] | null;
  created_at: string;
}

export interface MedicalationInsert extends Omit<Medication, 'id' | 'created_at'> {
  id?: string;
  created_at?: string;
}

export interface MedicationUpdate extends Partial<MedicalationInsert> {}

export interface Allergy {
  id: string;
  name: string;
  category: string | null;
  severity_levels: string[] | null;
  created_at: string;
}

export interface AllergyInsert extends Omit<Allergy, 'id' | 'created_at'> {
  id?: string;
  created_at?: string;
}

export interface AllergyUpdate extends Partial<AllergyInsert> {}

export interface PatientMedicalCondition {
  id: string;
  patient_id: string; // References profiles.id
  condition_id: string; // References medical_conditions.id
  diagnosed_date: string | null;
  notes: string | null;
  created_at: string;
}

export interface PatientMedicalConditionInsert extends Omit<PatientMedicalCondition, 'id' | 'created_at'> {
  id?: string;
  created_at?: string;
}

export interface PatientMedicalConditionUpdate extends Partial<PatientMedicalConditionInsert> {}

export interface PatientMedication {
  id: string;
  patient_id: string; // References profiles.id
  medication_id: string; // References medications.id
  dosage: string | null;
  frequency: string | null;
  start_date: string | null;
  end_date: string | null;
  prescribing_provider: string | null; // References profiles.id
  notes: string | null;
  created_at: string;
}

export interface PatientMedicationInsert extends Omit<PatientMedication, 'id' | 'created_at'> {
  id?: string;
  created_at?: string;
}

export interface PatientMedicationUpdate extends Partial<PatientMedicationInsert> {}

export interface PatientAllergy {
  id: string;
  patient_id: string; // References profiles.id
  allergy_id: string; // References allergies.id
  severity: string | null;
  reaction: string | null;
  notes: string | null;
  created_at: string;
}

export interface PatientAllergyInsert extends Omit<PatientAllergy, 'id' | 'created_at'> {
  id?: string;
  created_at?: string;
}

export interface PatientAllergyUpdate extends Partial<PatientAllergyInsert> {}

// Healthcare System Tables
export interface Clinic {
  id: string;
  name: string;
  address: string;
  city: string;
  country: string | null; // Default: 'Kenya'
  phone: string | null;
  email: string | null;
  website: string | null;
  created_at: string;
  updated_at: string;
}

export interface ClinicInsert extends Omit<Clinic, 'id' | 'created_at' | 'updated_at'> {
  id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ClinicUpdate extends Partial<ClinicInsert> {}

export interface Review {
  id: string;
  patient_id: string; // References profiles.id
  provider_id: string; // References provider_profiles.id
  appointment_id: string | null; // References appointments.id
  rating: number; // 1-5 scale
  review_text: string | null;
  is_verified: boolean | null; // Default: false
  created_at: string;
  updated_at: string;
}

export interface ReviewInsert extends Omit<Review, 'id' | 'created_at' | 'updated_at'> {
  id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface ReviewUpdate extends Partial<ReviewInsert> {}

export interface PatientFavorite {
  id: string;
  patient_id: string; // References profiles.id
  provider_id: string; // References provider_profiles.id
  created_at: string;
}

export interface PatientFavoriteInsert extends Omit<PatientFavorite, 'id' | 'created_at'> {
  id?: string;
  created_at?: string;
}

export interface PatientFavoriteUpdate extends Partial<PatientFavoriteInsert> {}

export interface Notification {
  id: string;
  user_id: string; // References profiles.id
  type: 'appointment_reminder' | 'appointment_confirmed' | 'appointment_cancelled' | 'system_update';
  title: string;
  message: string;
  related_appointment_id: string | null; // References appointments.id
  is_read: boolean | null; // Default: false
  sent_at: string | null;
  created_at: string;
}

export interface NotificationInsert extends Omit<Notification, 'id' | 'created_at'> {
  id?: string;
  created_at?: string;
}

export interface NotificationUpdate extends Partial<NotificationInsert> {}

// System Tables
export interface Payment {
  id: string;
  appointment_id: string; // References appointments.id
  amount: number;
  currency: string | null; // Default: 'KES'
  status: 'pending' | 'paid' | 'failed' | 'refunded';
  payment_method: string | null;
  transaction_id: string | null;
  paid_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface PaymentInsert extends Omit<Payment, 'id' | 'created_at' | 'updated_at'> {
  id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface PaymentUpdate extends Partial<PaymentInsert> {}

// Combined types for queries with joins
export interface ProviderWithProfile extends ProviderProfile {
  profiles: Profile | null;
  reviews: Review[];
}

export interface AppointmentWithDetails extends Appointment {
  patient: Profile | null;
  provider_profiles: ProviderProfile | null;
  clinics: Clinic | null;
  payments: Payment[];
}

export interface ProfileWithProvider extends Profile {
  provider_profiles: ProviderProfile[];
}

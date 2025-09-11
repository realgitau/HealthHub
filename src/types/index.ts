// User Types
export type UserType = 'patient' | 'provider';

export interface User {
  id: string;
  email: string;
  phone?: string;
  userType: UserType;
  isVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

// Patient Types
export interface Patient extends User {
  userType: 'patient';
  profile: PatientProfile;
  medicalInfo?: MedicalInfo;
  emergencyContacts: EmergencyContact[];
  insuranceInfo?: InsuranceInfo;
}

export interface PatientProfile {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: 'male' | 'female' | 'other' | 'prefer-not-to-say';
  avatar?: string;
  location: Location;
  preferredLanguage: 'en' | 'sw';
}

export interface MedicalInfo {
  bloodType?: string;
  allergies: string[];
  conditions: string[];
  medications: Medication[];
  height?: number;
  weight?: number;
}

export interface Medication {
  name: string;
  dosage: string;
  frequency: string;
  startDate: string;
  endDate?: string;
}

export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
  email?: string;
}

export interface InsuranceInfo {
  provider: string;
  policyNumber: string;
  groupNumber?: string;
  validUntil: string;
}

// Provider Types
export interface Provider extends User {
  userType: 'provider';
  profile: ProviderProfile;
  practiceInfo: PracticeInfo;
  verification: ProviderVerification;
  domainInfo?: DomainInfo;
}

export interface ProviderProfile {
  firstName: string;
  lastName: string;
  title: string; // Dr., Prof., etc.
  specialties: string[];
  avatar?: string;
  bio: string;
  languages: string[];
  yearsOfExperience: number;
  education: Education[];
  certifications: Certification[];
}

export interface Education {
  institution: string;
  degree: string;
  year: number;
}

export interface Certification {
  name: string;
  issuingOrganization: string;
  issueDate: string;
  expiryDate?: string;
}

export interface PracticeInfo {
  name: string;
  address: Location;
  phone: string;
  email: string;
  website?: string;
  operatingHours: OperatingHours;
  services: Service[];
  insuranceAccepted: string[];
}

export interface OperatingHours {
  monday?: DayHours;
  tuesday?: DayHours;
  wednesday?: DayHours;
  thursday?: DayHours;
  friday?: DayHours;
  saturday?: DayHours;
  sunday?: DayHours;
}

export interface DayHours {
  open: string;
  close: string;
  breaks?: Break[];
}

export interface Break {
  start: string;
  end: string;
}

export interface Service {
  id: string;
  name: string;
  description: string;
  duration: number; // in minutes
  price: number;
  currency: 'KES' | 'USD';
}

export interface ProviderVerification {
  medicalLicense: string;
  licenseStatus: 'verified' | 'pending' | 'expired' | 'revoked';
  documentsUploaded: boolean;
  backgroundCheckStatus: 'completed' | 'pending' | 'failed';
}

export interface DomainInfo {
  domain: string;
  status: 'active' | 'pending' | 'expired' | 'available';
  registeredAt?: string;
  expiresAt?: string;
  websiteBuilt: boolean;
}

// Common Types
export interface Location {
  address: string;
  city: string;
  county: string;
  country: string;
  latitude?: number;
  longitude?: number;
}

// Appointment Types
export interface Appointment {
  id: string;
  patientId: string;
  providerId: string;
  serviceId: string;
  status: AppointmentStatus;
  scheduledAt: string;
  duration: number;
  type: AppointmentType;
  reasonForVisit: string;
  symptoms?: string;
  urgency: 'low' | 'medium' | 'high' | 'emergency';
  notes?: string;
  paymentStatus: PaymentStatus;
  createdAt: string;
  updatedAt: string;
}

export type AppointmentStatus = 
  | 'scheduled'
  | 'confirmed'
  | 'in-progress'
  | 'completed'
  | 'cancelled'
  | 'no-show'
  | 'rescheduled';

export type AppointmentType = 
  | 'consultation'
  | 'follow-up'
  | 'check-up'
  | 'emergency'
  | 'telemedicine';

export type PaymentStatus = 
  | 'pending'
  | 'paid'
  | 'failed'
  | 'refunded'
  | 'insurance-claimed';

// Search and Filter Types
export interface SearchFilters {
  location?: Location;
  radius?: number; // in kilometers
  specialty?: string;
  availability?: 'today' | 'this-week' | 'any';
  rating?: number;
  gender?: 'male' | 'female';
  language?: string;
  insuranceAccepted?: string;
  priceRange?: PriceRange;
}

export interface PriceRange {
  min: number;
  max: number;
}

// Review and Rating Types
export interface Review {
  id: string;
  patientId: string;
  providerId: string;
  appointmentId: string;
  rating: number; // 1-5
  comment?: string;
  isAnonymous: boolean;
  createdAt: string;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, any>;
  read: boolean;
  createdAt: string;
}

export type NotificationType = 
  | 'appointment-reminder'
  | 'appointment-confirmed'
  | 'appointment-cancelled'
  | 'new-appointment'
  | 'review-received'
  | 'system-update'
  | 'emergency-alert';

// Navigation Types
export type RootStackParamList = {
  Auth: undefined;
  App: undefined;
};

export type AuthStackParamList = {
  UserTypeSelection: undefined;
  PatientAuth: undefined;
  ProviderAuth: undefined;
  ForgotPassword: { userType: UserType };
  PatientRegistration: undefined;
  ProviderRegistration: undefined;
};

export type PatientStackParamList = {
  PatientTabs: undefined;
  ProviderDetail: { providerId: string };
  BookAppointment: { providerId: string; serviceId?: string };
  AppointmentDetail: { appointmentId: string };
  Settings: undefined;
};

export type PatientTabsParamList = {
  Dashboard: undefined;
  Search: undefined;
  Appointments: undefined;
  Profile: undefined;
  Emergency: undefined;
};


export type ProviderStackParamList = {
  ProviderTabs: undefined;
  AppointmentDetail: { appointmentId: string };
  PatientDetail: { patientId: string };
  DomainRegistration: undefined;
  Settings: undefined;
  Messages: undefined;
  Chat: { conversationId: string; patientName: string };
};

export type ProviderTabsParamList = {
  Dashboard: undefined;
  Appointments: undefined;
  Patients: undefined;
  Analytics: undefined;
  Profile: undefined;
};

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  message?: string;
  error?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
}

// Form Types
export interface LoginForm {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface RegistrationForm {
  email: string;
  password: string;
  confirmPassword: string;
  phone: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  agreeToTerms: boolean;
}

export interface AppointmentBookingForm {
  serviceId: string;
  date: string;
  time: string;
  reasonForVisit: string;
  symptoms?: string;
  urgency: string;
  paymentMethod: string;
}

// Domain Registration Types
export interface DomainSearchResult {
  domain: string;
  available: boolean;
  price: number;
  premium: boolean;
  suggestions?: string[];
}

export interface DomainRegistrationForm {
  domain: string;
  registrant: {
    firstName: string;
    lastName: string;
    email: string;
    phone: string;
    organization?: string;
    address: Location;
  };
  nameservers?: string[];
  autoRenew: boolean;
}

// Analytics Types
export interface ProviderAnalytics {
  revenue: {
    today: number;
    thisWeek: number;
    thisMonth: number;
    lastMonth: number;
    growth: number;
  };
  appointments: {
    total: number;
    confirmed: number;
    cancelled: number;
    noShows: number;
  };
  patients: {
    total: number;
    new: number;
    returning: number;
  };
  rating: {
    average: number;
    totalReviews: number;
  };
}

// Error Types
export interface AppError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

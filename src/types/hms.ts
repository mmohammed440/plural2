// Hospital Management System Types

export type PatientStatus =
    | 'processing'
    | 'not_arrived'
    | 'awaiting_vitals'
    | 'awaiting_doctor'
    | 'admitted_to_ward'
    | 'transferred_to_ae'
    | 'seen_doctor';

export type AppointmentType = 'walk_in' | 'scheduled' | 'emergency' | 'follow_up';

export type RepeatOption = 'does_not_repeat' | 'daily' | 'weekly' | 'monthly';

export type Gender = 'male' | 'female' | 'other';

export interface Patient {
    id: string;
    patientId: string;
    firstName: string;
    middleName?: string;
    lastName: string;
    dateOfBirth: Date;
    gender: Gender;
    phone: string;
    email?: string;
    avatar?: string;
    isNewPatient?: boolean;
    createdAt: Date;
    updatedAt: Date;
}

export interface PatientRecord {
    id: string;
    patient: Patient;
    clinic: string;
    walletBalance: number;
    appointmentTime: Date;
    status: PatientStatus;
    isHighlighted?: boolean;
}

export interface Appointment {
    id: string;
    patientId: string;
    patient?: Patient;
    clinic: string;
    title: string;
    appointmentType: AppointmentType;
    scheduledTime: Date;
    repeat: RepeatOption;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface InvoiceItem {
    id: string;
    name: string;
    category?: string;
    discountType?: 'category' | 'global';
    discountPercent?: number;
    quantity: number;
    unitPrice: number;
    subtotal: number;
}

export interface Invoice {
    id: string;
    invoiceNumber: string;
    patientId: string;
    patient?: Patient;
    items: InvoiceItem[];
    subtotal: number;
    totalDiscount: number;
    total: number;
    issuedBy: string;
    issuedAt: Date;
    serviceOnCredit: boolean;
    status: 'draft' | 'pending' | 'paid' | 'cancelled';
    paidVia?: 'wallet' | 'cash' | 'card' | 'transfer';
    paidAt?: Date;
}

export interface WalletPayment {
    invoiceId: string;
    walletBalance: number;
    selectedItems: string[];
    totalToPay: number;
}

// Form types for creating/updating
export interface CreatePatientForm {
    firstName: string;
    middleName?: string;
    lastName: string;
    dateOfBirth: Date | undefined;
    gender: Gender | '';
    phone: string;
    title?: string;
    isNewToHospital: boolean;
    avatar?: File;
    fingerprint?: string;
}

export interface CreateAppointmentForm {
    patientId: string;
    clinic: string;
    title: string;
    appointmentType: AppointmentType;
    scheduledTime: Date;
    repeat: RepeatOption;
}

export interface CreateInvoiceForm {
    patientId: string;
    items: Omit<InvoiceItem, 'id'>[];
    serviceOnCredit: boolean;
    issuedBy: string;
}

// Status configuration
export const STATUS_CONFIG: Record<PatientStatus, { label: string; color: string; bgColor: string }> = {
    processing: { label: 'Processing', color: 'text-blue-700', bgColor: 'bg-blue-100' },
    not_arrived: { label: 'Not arrived', color: 'text-red-700', bgColor: 'bg-red-100' },
    awaiting_vitals: { label: 'Awaiting vitals', color: 'text-yellow-700', bgColor: 'bg-yellow-100' },
    awaiting_doctor: { label: 'Awaiting doctor', color: 'text-orange-700', bgColor: 'bg-orange-100' },
    admitted_to_ward: { label: 'Admitted to ward', color: 'text-purple-700', bgColor: 'bg-purple-100' },
    transferred_to_ae: { label: 'Transferred to A&E', color: 'text-indigo-700', bgColor: 'bg-indigo-100' },
    seen_doctor: { label: 'Seen doctor', color: 'text-green-700', bgColor: 'bg-green-100' },
};

export const CLINICS = [
    'Neurology',
    'Ear, Nose & Throat',
    'Accident & Emergency',
    'Cardiology',
    'Pediatrics',
    'Orthopedics',
    'General Medicine',
    'Dermatology',
];

export const APPOINTMENT_TYPES: { value: AppointmentType; label: string }[] = [
    { value: 'walk_in', label: 'Walk-in' },
    { value: 'scheduled', label: 'Scheduled' },
    { value: 'emergency', label: 'Emergency' },
    { value: 'follow_up', label: 'Follow-up' },
];

export const REPEAT_OPTIONS: { value: RepeatOption; label: string }[] = [
    { value: 'does_not_repeat', label: 'Does not repeat' },
    { value: 'daily', label: 'Daily' },
    { value: 'weekly', label: 'Weekly' },
    { value: 'monthly', label: 'Monthly' },
];

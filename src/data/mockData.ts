import { Patient, PatientRecord, Appointment, Invoice, InvoiceItem } from '@/types/hms';

// Generate mock patients
export const mockPatients: Patient[] = [
  {
    id: '1',
    patientId: 'HOSP978365A',
    firstName: 'Akopondon',
    middleName: '',
    lastName: 'Endurance',
    dateOfBirth: new Date('1990-05-15'),
    gender: 'male',
    phone: '+234 801 234 5678',
    isNewPatient: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    patientId: 'HOSP876821',
    firstName: 'Boluwatife',
    lastName: 'Olusola',
    dateOfBirth: new Date('1985-08-22'),
    gender: 'male',
    phone: '+234 802 345 6789',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    patientId: 'HOSP562489S',
    firstName: 'Aria',
    lastName: 'Mertz',
    dateOfBirth: new Date('1992-12-10'),
    gender: 'female',
    phone: '+234 803 456 7890',
    isNewPatient: true,
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    patientId: 'HOSP987654',
    firstName: 'Akuchi',
    lastName: 'Amadi',
    dateOfBirth: new Date('1988-03-25'),
    gender: 'female',
    phone: '+234 804 567 8901',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '5',
    patientId: 'HOSP125349P',
    firstName: 'Omolola',
    lastName: 'Bokare',
    dateOfBirth: new Date('1995-07-18'),
    gender: 'female',
    phone: '+234 805 678 9012',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '6',
    patientId: 'HOSP456789Q',
    firstName: 'Ayobami',
    lastName: 'Musa',
    dateOfBirth: new Date('1982-11-30'),
    gender: 'male',
    phone: '+234 806 789 0123',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '7',
    patientId: 'HOSP321654',
    firstName: 'Ngozi',
    lastName: 'Okeke',
    dateOfBirth: new Date('1990-09-14'),
    gender: 'female',
    phone: '+234 807 890 1234',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '8',
    patientId: 'HOSP789123',
    firstName: 'Chinwe',
    lastName: 'Azikiwe',
    dateOfBirth: new Date('1987-04-05'),
    gender: 'female',
    phone: '+234 808 901 2345',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
];

// Generate mock patient records
export const mockPatientRecords: PatientRecord[] = [
  {
    id: '1',
    patient: mockPatients[0],
    clinic: 'Neurology',
    walletBalance: 120000,
    appointmentTime: new Date('2025-09-22T11:30:00'),
    status: 'processing',
    isHighlighted: true,
  },
  {
    id: '2',
    patient: mockPatients[1],
    clinic: 'Ear, Nose & Throat',
    walletBalance: 230500,
    appointmentTime: new Date('2025-09-22T05:30:00'),
    status: 'not_arrived',
  },
  {
    id: '3',
    patient: mockPatients[2],
    clinic: 'Neurology',
    walletBalance: 90000,
    appointmentTime: new Date('2025-09-22T03:45:00'),
    status: 'awaiting_vitals',
  },
  {
    id: '4',
    patient: mockPatients[3],
    clinic: 'Accident & Emergency',
    walletBalance: 100000,
    appointmentTime: new Date('2025-09-22T02:00:00'),
    status: 'not_arrived',
  },
  {
    id: '5',
    patient: mockPatients[4],
    clinic: 'Accident & Emergency',
    walletBalance: 180000,
    appointmentTime: new Date('2025-09-22T01:15:00'),
    status: 'awaiting_doctor',
  },
  {
    id: '6',
    patient: mockPatients[5],
    clinic: 'Accident & Emergency',
    walletBalance: 90000,
    appointmentTime: new Date('2025-09-22T12:45:00'),
    status: 'admitted_to_ward',
  },
  {
    id: '7',
    patient: mockPatients[6],
    clinic: 'Accident & Emergency',
    walletBalance: 200000,
    appointmentTime: new Date('2025-09-22T10:00:00'),
    status: 'transferred_to_ae',
  },
  {
    id: '8',
    patient: mockPatients[7],
    clinic: 'Accident & Emergency',
    walletBalance: 210000,
    appointmentTime: new Date('2025-09-22T08:00:00'),
    status: 'seen_doctor',
  },
];

// Mock invoice items
export const mockInvoiceItems: InvoiceItem[] = [
  {
    id: '1',
    name: 'HMS fee',
    quantity: 1,
    unitPrice: 250,
    subtotal: 250,
  },
  {
    id: '2',
    name: 'Consultation: Neurology',
    category: 'Category: 5%',
    discountType: 'category',
    discountPercent: 5,
    quantity: 2,
    unitPrice: 500,
    subtotal: 1000,
  },
  {
    id: '3',
    name: 'Procedures: Marsupialization',
    discountType: 'global',
    discountPercent: 10,
    quantity: 2,
    unitPrice: 500,
    subtotal: 1000,
  },
  {
    id: '4',
    name: 'Others: Oxygen via nasal canula',
    discountType: 'global',
    discountPercent: 10,
    quantity: 2,
    unitPrice: 5000,
    subtotal: 10000,
  },
];

// Mock invoice
export const mockInvoice: Invoice = {
  id: '1',
  invoiceNumber: '2509203',
  patientId: '1',
  patient: mockPatients[0],
  items: mockInvoiceItems,
  subtotal: 12250,
  totalDiscount: 1300,
  total: 10950,
  issuedBy: 'Clay D.',
  issuedAt: new Date('2025-09-25T09:34:00'),
  serviceOnCredit: false,
  status: 'pending',
};

// Platelet patients for search
export const mockPlateletPatients = [
  { id: 'plat-1', name: 'Akopondon Endurance', plateId: 'PLAT-5/009089' },
  { id: 'plat-2', name: 'Akopondon Faranmi', plateId: 'PLAT-5/0124/99' },
  { id: 'plat-3', name: 'Akopondon Selena', plateId: 'PLAT-5/0035089' },
  { id: 'plat-4', name: 'Akopondon Tolani', plateId: 'PLAT-5/215436' },
];

// Helper function to format currency
export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-NG', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
};

// Helper function to format date
export const formatDate = (date: Date): string => {
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

// Helper function to format time
export const formatTime = (date: Date): string => {
  return new Intl.DateTimeFormat('en-GB', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
};

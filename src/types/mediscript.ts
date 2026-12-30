export type Gender = 'Female' | 'Male' | 'Other';

export type DosageForm =
  | 'Tablet'
  | 'Capsule'
  | 'Syrup'
  | 'Inhaler'
  | 'Injection'
  | 'Drops'
  | 'Cream'
  | 'Sachet';

export type FoodTiming =
  | 'After food'
  | 'Before food'
  | 'With food'
  | 'Empty stomach'
  | 'Not meal-dependent';

export interface DoctorProfile {
  id: string;
  name: string;
  qualifications: string;
  specialty: string;
  registrationNumber: string;
  email: string;
  phone: string;
  clinicHours: string;
}

export interface HospitalProfile {
  id: string;
  name: string;
  subtitle: string;
  address: string;
  phone: string;
  email: string;
  website: string;
  licenseLabel: string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  contactNumber: string;
  allergies: string[];
  registeredAt: string;
  lastVisit?: string;
}

export interface Medicine {
  id: string;
  name: string;
  genericName: string;
  strength: string;
  dosageForm: DosageForm;
  category: string;
  defaultUnit: string;
  isDemoData: boolean;
}

export interface PrescribedMedicine {
  lineId: string;
  medicineId: string;
  medicineName: string;
  genericName: string;
  strength: string;
  dosageForm: string;
  dosage: string;
  frequency: string;
  duration: string;
  quantity: string;
  foodTiming: FoodTiming;
  instructions: string;
}

export interface Prescription {
  id: string;
  createdAt: string;
  patientId: string;
  patientName: string;
  patientAge: number;
  patientGender: Gender;
  patientContact: string;
  patientAllergies: string[];
  doctorId: string;
  doctorName: string;
  doctorQualifications: string;
  doctorSpecialty: string;
  doctorRegNo: string;
  hospitalName: string;
  diagnosis: string;
  symptoms: string;
  clinicalNotes: string;
  medicines: PrescribedMedicine[];
  approvedByDoctor: boolean;
  approvedAt: string;
  appointmentId?: string;
}

export type AppointmentStatus = 'Waiting' | 'In Consultation' | 'Completed';

export interface Appointment {
  id: string;
  patientId: string;
  time: string;
  reason: string;
  visitType: 'Outpatient' | 'Follow-up' | 'Walk-in';
  status: AppointmentStatus;
  prescriptionId?: string;
}

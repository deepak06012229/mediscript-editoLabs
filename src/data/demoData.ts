import clinicData from './clinic.demo.json';
import patientsData from './patients.demo.json';
import medicinesData from './medicines.demo.json';
import prescriptionsData from './prescriptions.demo.json';
import type {
  Appointment,
  DoctorProfile,
  HospitalProfile,
  Medicine,
  Patient,
  Prescription,
} from '@/types/mediscript';

export const DEMO_HOSPITAL: HospitalProfile = clinicData.hospital;
export const DEMO_DOCTOR: DoctorProfile = clinicData.doctor;
export const DEMO_CREDENTIALS = clinicData.demoCredentials;

export const INITIAL_PATIENTS: Patient[] = patientsData as Patient[];
export const DEMO_MEDICINES: Medicine[] = medicinesData as Medicine[];
export const INITIAL_PRESCRIPTIONS: Prescription[] =
  prescriptionsData as Prescription[];

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'APT-101',
    patientId: 'MS-PT-1002',
    time: '09:15 AM',
    reason: 'Persistent cough & throat irritation',
    visitType: 'Outpatient',
    status: 'Completed',
    prescriptionId: 'RX-2026-0840',
  },
  {
    id: 'APT-102',
    patientId: 'MS-PT-1003',
    time: '10:30 AM',
    reason: 'Routine hypertension & lipid review',
    visitType: 'Follow-up',
    status: 'In Consultation',
  },
  {
    id: 'APT-103',
    patientId: 'MS-PT-1010',
    time: '11:15 AM',
    reason: 'Right ankle sprain follow-up',
    visitType: 'Follow-up',
    status: 'Waiting',
  },
  {
    id: 'APT-104',
    patientId: 'MS-PT-1006',
    time: '12:00 PM',
    reason: 'Glycemic check & medication refill',
    visitType: 'Outpatient',
    status: 'Waiting',
  },
  {
    id: 'APT-105',
    patientId: 'MS-PT-1008',
    time: '02:30 PM',
    reason: 'Seasonal allergic rhinitis & wheeze',
    visitType: 'Walk-in',
    status: 'Waiting',
  },
];

export const COMMON_ALLERGY_OPTIONS = [
  'Penicillin',
  'Sulfa Drugs',
  'NSAIDs',
  'Aspirin',
  'Ibuprofen',
  'Cephalosporins',
  'Latex',
  'Peanuts',
];

export const FREQUENCY_PRESETS = [
  'Once daily (OD)',
  'Twice daily (BD)',
  'Three times daily (TID)',
  'Four times daily (QID)',
  'At bedtime (HS)',
  'Every 8 hours',
  'As needed (SOS)',
];

export const DURATION_PRESETS = [
  '3 days',
  '5 days',
  '7 days',
  '10 days',
  '14 days',
  '30 days',
];

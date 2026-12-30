'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from 'react';
import {
  DEMO_CREDENTIALS,
  DEMO_DOCTOR,
  DEMO_HOSPITAL,
  DEMO_MEDICINES,
  INITIAL_APPOINTMENTS,
  INITIAL_PATIENTS,
  INITIAL_PRESCRIPTIONS,
} from '@/data/demoData';
import type {
  Appointment,
  AppointmentStatus,
  DoctorProfile,
  HospitalProfile,
  Medicine,
  Patient,
  PrescribedMedicine,
  Prescription,
} from '@/types/mediscript';

const STORAGE_KEY = 'mediscript_editolabs_demo_state_v1';

interface PersistedState {
  isAuthenticated: boolean;
  patients: Patient[];
  prescriptions: Prescription[];
  appointments: Appointment[];
}

export interface RegisterPatientInput {
  name: string;
  age: number;
  gender: Patient['gender'];
  contactNumber: string;
  allergies: string[];
}

export interface CreatePrescriptionInput {
  patientId: string;
  diagnosis: string;
  symptoms: string;
  clinicalNotes: string;
  medicines: PrescribedMedicine[];
  approvedByDoctor: boolean;
  appointmentId?: string;
}

interface MediScriptContextValue {
  isHydrated: boolean;
  isAuthenticated: boolean;
  doctor: DoctorProfile;
  hospital: HospitalProfile;
  patients: Patient[];
  medicines: Medicine[];
  prescriptions: Prescription[];
  appointments: Appointment[];
  nextPatientId: string;
  loginDemo: (email: string, password: string) => { ok: boolean; error?: string };
  loginDemoInstant: () => void;
  logout: () => void;
  registerPatient: (input: RegisterPatientInput) => Patient;
  createPrescription: (input: CreatePrescriptionInput) => Prescription;
  updateAppointmentStatus: (appointmentId: string, status: AppointmentStatus) => void;
  getPatientById: (id: string) => Patient | undefined;
  getPrescriptionById: (id: string) => Prescription | undefined;
  resetDemoData: () => void;
}

const MediScriptContext = createContext<MediScriptContextValue | null>(null);

const DEFAULT_PERSISTED_STATE: PersistedState = {
  isAuthenticated: false,
  patients: INITIAL_PATIENTS,
  prescriptions: INITIAL_PRESCRIPTIONS,
  appointments: INITIAL_APPOINTMENTS,
};

let cachedRaw: string | null = null;
let cachedSnapshot: PersistedState = DEFAULT_PERSISTED_STATE;
const listeners = new Set<() => void>();

function notifyListeners() {
  listeners.forEach((listener) => listener());
}

function readPersistedSnapshot(): PersistedState {
  if (typeof window === 'undefined') return DEFAULT_PERSISTED_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cachedRaw = null;
      cachedSnapshot = DEFAULT_PERSISTED_STATE;
      return cachedSnapshot;
    }
    if (raw === cachedRaw) {
      return cachedSnapshot;
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    cachedRaw = raw;
    cachedSnapshot = {
      isAuthenticated: Boolean(parsed.isAuthenticated),
      patients:
        Array.isArray(parsed.patients) && parsed.patients.length > 0
          ? parsed.patients
          : INITIAL_PATIENTS,
      prescriptions:
        Array.isArray(parsed.prescriptions) && parsed.prescriptions.length > 0
          ? parsed.prescriptions
          : INITIAL_PRESCRIPTIONS,
      appointments:
        Array.isArray(parsed.appointments) && parsed.appointments.length > 0
          ? parsed.appointments
          : INITIAL_APPOINTMENTS,
    };
    return cachedSnapshot;
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

function writePersistedSnapshot(updater: (prev: PersistedState) => PersistedState) {
  const prev = readPersistedSnapshot();
  const next = updater(prev);
  const serialized = JSON.stringify(next);
  cachedRaw = serialized;
  cachedSnapshot = next;
  if (typeof window !== 'undefined') {
    try {
      window.localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore storage quota errors in restricted browsing modes
    }
  }
  notifyListeners();
  return next;
}

function subscribeStore(callback: () => void): () => void {
  listeners.add(callback);
  if (typeof window === 'undefined') {
    return () => {
      listeners.delete(callback);
    };
  }
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      callback();
    }
  };
  window.addEventListener('storage', handleStorage);
  return () => {
    listeners.delete(callback);
    window.removeEventListener('storage', handleStorage);
  };
}

function subscribeNoop() {
  return () => {};
}

function computeNextPatientId(patients: Patient[]): string {
  const maxNum = patients.reduce((max, patient) => {
    const match = patient.id.match(/(\d+)$/);
    const num = match ? parseInt(match[1], 10) : 1000;
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 1000);
  return `MS-PT-${maxNum + 1}`;
}

function computeNextPrescriptionId(prescriptions: Prescription[]): string {
  const maxNum = prescriptions.reduce((max, rx) => {
    const match = rx.id.match(/(\d+)$/);
    const num = match ? parseInt(match[1], 10) : 840;
    return Number.isNaN(num) ? max : Math.max(max, num);
  }, 840);
  const nextNumber = String(maxNum + 1).padStart(4, '0');
  return `RX-2026-${nextNumber}`;
}

export function MediScriptProvider({ children }: { children: React.ReactNode }) {
  const isHydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const state = useSyncExternalStore(
    subscribeStore,
    readPersistedSnapshot,
    () => DEFAULT_PERSISTED_STATE
  );

  const loginDemo = useCallback((email: string, password: string) => {
    const cleanEmail = email.trim().toLowerCase();
    const cleanPassword = password.trim();
    if (!cleanEmail || !cleanPassword) {
      return { ok: false, error: 'Please enter the demo email and password.' };
    }
    if (
      cleanEmail !== DEMO_CREDENTIALS.email.toLowerCase() ||
      cleanPassword !== DEMO_CREDENTIALS.password
    ) {
      return {
        ok: false,
        error:
          'Credentials do not match the prefilled demo doctor account. Click "Reset Fields" below.',
      };
    }
    writePersistedSnapshot((prev) => ({ ...prev, isAuthenticated: true }));
    return { ok: true };
  }, []);

  const loginDemoInstant = useCallback(() => {
    writePersistedSnapshot((prev) => ({ ...prev, isAuthenticated: true }));
  }, []);

  const logout = useCallback(() => {
    writePersistedSnapshot((prev) => ({ ...prev, isAuthenticated: false }));
  }, []);

  const nextPatientId = useMemo(
    () => computeNextPatientId(state.patients),
    [state.patients]
  );

  const registerPatient = useCallback((input: RegisterPatientInput): Patient => {
    const nowIso = new Date().toISOString();
    let createdPatient!: Patient;

    writePersistedSnapshot((prev) => {
      const id = computeNextPatientId(prev.patients);
      createdPatient = {
        id,
        name: input.name.trim(),
        age: Number(input.age),
        gender: input.gender,
        contactNumber: input.contactNumber.trim(),
        allergies: input.allergies.map((a) => a.trim()).filter(Boolean),
        registeredAt: nowIso,
        lastVisit: nowIso.slice(0, 10),
      };
      return {
        ...prev,
        patients: [createdPatient, ...prev.patients],
      };
    });

    return createdPatient;
  }, []);

  const createPrescription = useCallback(
    (input: CreatePrescriptionInput): Prescription => {
      const current = readPersistedSnapshot();
      const patient = current.patients.find((p) => p.id === input.patientId);
      if (!patient) {
        throw new Error('Selected patient could not be found.');
      }
      if (!input.approvedByDoctor) {
        throw new Error('Doctor manual review and approval is required.');
      }

      const nowIso = new Date().toISOString();
      const newRxId = computeNextPrescriptionId(current.prescriptions);

      const newPrescription: Prescription = {
        id: newRxId,
        createdAt: nowIso,
        patientId: patient.id,
        patientName: patient.name,
        patientAge: patient.age,
        patientGender: patient.gender,
        patientContact: patient.contactNumber,
        patientAllergies: [...patient.allergies],
        doctorId: DEMO_DOCTOR.id,
        doctorName: DEMO_DOCTOR.name,
        doctorQualifications: DEMO_DOCTOR.qualifications,
        doctorSpecialty: DEMO_DOCTOR.specialty,
        doctorRegNo: DEMO_DOCTOR.registrationNumber,
        hospitalName: DEMO_HOSPITAL.name,
        diagnosis: input.diagnosis.trim(),
        symptoms: input.symptoms.trim(),
        clinicalNotes: input.clinicalNotes.trim(),
        medicines: input.medicines.map((med) => ({ ...med })),
        approvedByDoctor: true,
        approvedAt: nowIso,
        appointmentId: input.appointmentId,
      };

      writePersistedSnapshot((prev) => {
        const updatedPatients = prev.patients.map((p) =>
          p.id === patient.id ? { ...p, lastVisit: nowIso.slice(0, 10) } : p
        );

        const updatedAppointments = prev.appointments.map((apt) => {
          if (
            (input.appointmentId && apt.id === input.appointmentId) ||
            (!input.appointmentId &&
              apt.patientId === patient.id &&
              apt.status !== 'Completed')
          ) {
            return {
              ...apt,
              status: 'Completed' as const,
              prescriptionId: newRxId,
            };
          }
          return apt;
        });

        return {
          ...prev,
          patients: updatedPatients,
          appointments: updatedAppointments,
          prescriptions: [newPrescription, ...prev.prescriptions],
        };
      });

      return newPrescription;
    },
    []
  );

  const updateAppointmentStatus = useCallback(
    (appointmentId: string, status: AppointmentStatus) => {
      writePersistedSnapshot((prev) => ({
        ...prev,
        appointments: prev.appointments.map((apt) =>
          apt.id === appointmentId ? { ...apt, status } : apt
        ),
      }));
    },
    []
  );

  const getPatientById = useCallback(
    (id: string) => state.patients.find((p) => p.id === id),
    [state.patients]
  );

  const getPrescriptionById = useCallback(
    (id: string) => state.prescriptions.find((rx) => rx.id === id),
    [state.prescriptions]
  );

  const resetDemoData = useCallback(() => {
    writePersistedSnapshot((prev) => ({
      isAuthenticated: prev.isAuthenticated,
      patients: INITIAL_PATIENTS,
      prescriptions: INITIAL_PRESCRIPTIONS,
      appointments: INITIAL_APPOINTMENTS,
    }));
  }, []);

  const value = useMemo<MediScriptContextValue>(
    () => ({
      isHydrated,
      isAuthenticated: state.isAuthenticated,
      doctor: DEMO_DOCTOR,
      hospital: DEMO_HOSPITAL,
      patients: state.patients,
      medicines: DEMO_MEDICINES,
      prescriptions: state.prescriptions,
      appointments: state.appointments,
      nextPatientId,
      loginDemo,
      loginDemoInstant,
      logout,
      registerPatient,
      createPrescription,
      updateAppointmentStatus,
      getPatientById,
      getPrescriptionById,
      resetDemoData,
    }),
    [
      isHydrated,
      state.isAuthenticated,
      state.patients,
      state.prescriptions,
      state.appointments,
      nextPatientId,
      loginDemo,
      loginDemoInstant,
      logout,
      registerPatient,
      createPrescription,
      updateAppointmentStatus,
      getPatientById,
      getPrescriptionById,
      resetDemoData,
    ]
  );

  return (
    <MediScriptContext.Provider value={value}>
      {children}
    </MediScriptContext.Provider>
  );
}

export function useMediScript(): MediScriptContextValue {
  const ctx = useContext(MediScriptContext);
  if (!ctx) {
    throw new Error('useMediScript must be used within a MediScriptProvider');
  }
  return ctx;
}

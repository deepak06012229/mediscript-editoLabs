import type { Prescription } from '@/types/mediscript';

export function formatClinicalDate(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function formatClinicalDateTime(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return isoString;
  return date.toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

export function buildPrescriptionQrPayload(rx: Prescription): string {
  const medsSummary = rx.medicines
    .map((m) => `${m.medicineName} (${m.strength}) - ${m.dosage} ${m.frequency} x ${m.duration}`)
    .join('; ');

  return JSON.stringify({
    product: 'MediScript Demo by EditoLabs',
    prototypeOnly: true,
    rxId: rx.id,
    date: rx.createdAt.slice(0, 10),
    hospital: rx.hospitalName,
    doctor: rx.doctorName,
    regNo: rx.doctorRegNo,
    patientId: rx.patientId,
    patientName: rx.patientName,
    diagnosis: rx.diagnosis,
    medicineCount: rx.medicines.length,
    medicines: medsSummary,
    approvedByDoctor: rx.approvedByDoctor,
  });
}

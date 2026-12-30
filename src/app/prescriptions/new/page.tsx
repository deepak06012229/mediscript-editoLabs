'use client';

import React, { Suspense, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  CheckCircle2,
  ClipboardCheck,
  Edit3,
  Eye,
  FileCheck2,
  FlaskConical,
  Pill,
  Plus,
  Search,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  UserPlus,
  X,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { PatientRegistrationForm } from '@/components/PatientRegistrationForm';
import { PrescriptionDocument } from '@/components/PrescriptionDocument';
import { useMediScript } from '@/context/MediScriptContext';
import { DURATION_PRESETS, FREQUENCY_PRESETS } from '@/data/demoData';
import type {
  FoodTiming,
  Medicine,
  Patient,
  PrescribedMedicine,
  Prescription,
} from '@/types/mediscript';

const FOOD_TIMING_OPTIONS: FoodTiming[] = [
  'After food',
  'Before food',
  'With food',
  'Empty stomach',
  'Not meal-dependent',
];

function PrescriptionBuilderInner({
  initialPatientParam,
  initialAppointmentParam,
  initialMedicineParam,
  copyFromParam,
}: {
  initialPatientParam: string;
  initialAppointmentParam: string;
  initialMedicineParam: string;
  copyFromParam: string;
}) {
  const router = useRouter();

  const {
    doctor,
    hospital,
    patients,
    medicines,
    getPatientById,
    getPrescriptionById,
    createPrescription,
  } = useMediScript();

  const copySource = useMemo(
    () => (copyFromParam ? getPrescriptionById(copyFromParam) : undefined),
    [copyFromParam, getPrescriptionById]
  );

  const initialPatient = useMemo(
    () => (initialPatientParam ? getPatientById(initialPatientParam) : undefined),
    [initialPatientParam, getPatientById]
  );

  const initialMedicine = useMemo(
    () => (initialMedicineParam ? medicines.find((m) => m.id === initialMedicineParam) : undefined),
    [initialMedicineParam, medicines]
  );

  const [mobileTab, setMobileTab] = useState<'editor' | 'preview'>('editor');

  // Step 1: Patient selection
  const [selectedPatientId, setSelectedPatientId] = useState(
    () => copySource?.patientId || initialPatient?.id || ''
  );
  const [patientSearch, setPatientSearch] = useState('');
  const [showQuickRegister, setShowQuickRegister] = useState(false);

  // Step 2: Clinical information
  const [diagnosis, setDiagnosis] = useState(() => copySource?.diagnosis || '');
  const [symptoms, setSymptoms] = useState(() => copySource?.symptoms || '');
  const [clinicalNotes, setClinicalNotes] = useState(
    () => copySource?.clinicalNotes || ''
  );

  // Step 3: Medicine selection & line editor
  const [medicineSearch, setMedicineSearch] = useState('');
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(
    () => initialMedicine || null
  );
  const [dosage, setDosage] = useState(() => initialMedicine?.defaultUnit || '');
  const [frequency, setFrequency] = useState('Twice daily (BD)');
  const [duration, setDuration] = useState('5 days');
  const [quantity, setQuantity] = useState(() =>
    initialMedicine
      ? initialMedicine.dosageForm === 'Syrup'
        ? '1 bottle'
        : initialMedicine.dosageForm === 'Inhaler'
          ? '1 inhaler'
          : initialMedicine.dosageForm === 'Cream'
            ? '1 tube'
            : initialMedicine.dosageForm === 'Drops'
              ? '1 bottle'
              : '10 units'
      : ''
  );
  const [foodTiming, setFoodTiming] = useState<FoodTiming>('After food');
  const [instructions, setInstructions] = useState('');
  const [editingLineId, setEditingLineId] = useState<string | null>(null);
  const [prescribedMedicines, setPrescribedMedicines] = useState<PrescribedMedicine[]>(
    () =>
      copySource
        ? copySource.medicines.map((item, idx) => ({
            ...item,
            lineId: `copied-${idx}-${item.lineId}`,
          }))
        : []
  );
  const [medicineError, setMedicineError] = useState('');

  // Step 4: Final doctor review & approval
  const [allergyConfirmed, setAllergyConfirmed] = useState(false);
  const [doctorApproved, setDoctorApproved] = useState(false);
  const [submitError, setSubmitError] = useState('');

  const selectedPatient = useMemo(
    () => (selectedPatientId ? getPatientById(selectedPatientId) : undefined),
    [selectedPatientId, getPatientById]
  );

  const selectPatient = (patientId: string) => {
    setSelectedPatientId(patientId);
    setAllergyConfirmed(false);
  };

  const filteredPatients = useMemo(() => {
    const q = patientSearch.trim().toLowerCase();
    if (!q) return patients;
    return patients.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q) ||
        p.contactNumber.toLowerCase().includes(q)
    );
  }, [patients, patientSearch]);

  const filteredMedicines = useMemo(() => {
    const q = medicineSearch.trim().toLowerCase();
    if (!q) return medicines;
    return medicines.filter(
      (m) =>
        m.name.toLowerCase().includes(q) ||
        m.genericName.toLowerCase().includes(q) ||
        m.strength.toLowerCase().includes(q) ||
        m.dosageForm.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q)
    );
  }, [medicines, medicineSearch]);

  const handleSelectMedicine = (med: Medicine) => {
    setSelectedMedicine(med);
    setMedicineError('');
    if (!editingLineId) {
      setDosage(med.defaultUnit);
      setQuantity(
        med.dosageForm === 'Syrup'
          ? '1 bottle'
          : med.dosageForm === 'Inhaler'
            ? '1 inhaler'
            : med.dosageForm === 'Cream'
              ? '1 tube'
              : med.dosageForm === 'Drops'
                ? '1 bottle'
                : '10 units'
      );
    }
  };

  const resetMedicineEditor = () => {
    setSelectedMedicine(null);
    setDosage('');
    setFrequency('Twice daily (BD)');
    setDuration('5 days');
    setQuantity('');
    setFoodTiming('After food');
    setInstructions('');
    setEditingLineId(null);
    setMedicineError('');
  };

  const handleAddOrUpdateMedicine = () => {
    setMedicineError('');
    if (!selectedMedicine) {
      setMedicineError('Select a medicine from the demonstration catalog first.');
      return;
    }
    if (!dosage.trim()) {
      setMedicineError('Enter the dosage amount (e.g., 1 tablet, 5 ml).');
      return;
    }
    if (!frequency.trim()) {
      setMedicineError('Specify frequency (e.g., Twice daily (BD)).');
      return;
    }
    if (!duration.trim()) {
      setMedicineError('Specify duration (e.g., 5 days).');
      return;
    }
    if (!quantity.trim()) {
      setMedicineError('Enter total dispense quantity (e.g., 10 tablets).');
      return;
    }

    const entry: PrescribedMedicine = {
      lineId: editingLineId || `line-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      medicineId: selectedMedicine.id,
      medicineName: selectedMedicine.name,
      genericName: selectedMedicine.genericName,
      strength: selectedMedicine.strength,
      dosageForm: selectedMedicine.dosageForm,
      dosage: dosage.trim(),
      frequency: frequency.trim(),
      duration: duration.trim(),
      quantity: quantity.trim(),
      foodTiming,
      instructions: instructions.trim(),
    };

    if (editingLineId) {
      setPrescribedMedicines((prev) =>
        prev.map((item) => (item.lineId === editingLineId ? entry : item))
      );
    } else {
      setPrescribedMedicines((prev) => [...prev, entry]);
    }

    resetMedicineEditor();
  };

  const handleEditLine = (item: PrescribedMedicine) => {
    const catalogMatch = medicines.find((m) => m.id === item.medicineId) || {
      id: item.medicineId,
      name: item.medicineName,
      genericName: item.genericName,
      strength: item.strength,
      dosageForm: item.dosageForm as Medicine['dosageForm'],
      category: 'Demo Formulary',
      defaultUnit: item.dosage,
      isDemoData: true,
    };
    setSelectedMedicine(catalogMatch);
    setDosage(item.dosage);
    setFrequency(item.frequency);
    setDuration(item.duration);
    setQuantity(item.quantity);
    setFoodTiming(item.foodTiming);
    setInstructions(item.instructions);
    setEditingLineId(item.lineId);
    setMedicineError('');
  };

  const handleRemoveLine = (lineId: string) => {
    setPrescribedMedicines((prev) => prev.filter((item) => item.lineId !== lineId));
    if (editingLineId === lineId) {
      resetMedicineEditor();
    }
  };

  const handleMoveLine = (index: number, direction: -1 | 1) => {
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= prescribedMedicines.length) return;
    setPrescribedMedicines((prev) => {
      const next = [...prev];
      const [moved] = next.splice(index, 1);
      next.splice(targetIndex, 0, moved);
      return next;
    });
  };

  const hasKnownAllergies = Boolean(
    selectedPatient && selectedPatient.allergies.length > 0
  );

  const isReadyToApprove =
    Boolean(selectedPatient) &&
    diagnosis.trim().length > 0 &&
    prescribedMedicines.length > 0 &&
    (!hasKnownAllergies || allergyConfirmed) &&
    doctorApproved;

  const handleGeneratePrescription = () => {
    setSubmitError('');
    if (!selectedPatient) {
      setSubmitError('Please select or register a patient before approving.');
      return;
    }
    if (!diagnosis.trim()) {
      setSubmitError('Please enter a clinical diagnosis.');
      return;
    }
    if (prescribedMedicines.length === 0) {
      setSubmitError('Please add at least one medicine to the prescription.');
      return;
    }
    if (hasKnownAllergies && !allergyConfirmed) {
      setSubmitError(
        'Please confirm you have reviewed the patient’s documented allergies.'
      );
      return;
    }
    if (!doctorApproved) {
      setSubmitError(
        'Manual doctor review and approval confirmation is required before generating.'
      );
      return;
    }

    const created = createPrescription({
      patientId: selectedPatient.id,
      diagnosis,
      symptoms,
      clinicalNotes,
      medicines: prescribedMedicines,
      approvedByDoctor: true,
      appointmentId: initialAppointmentParam || undefined,
    });

    router.push(`/prescriptions/preview?id=${encodeURIComponent(created.id)}`);
  };

  // Live preview object synthesized from current builder state
  const livePreviewPrescription: Prescription = useMemo(
    () => ({
      id: 'PREVIEW-DRAFT',
      createdAt: new Date().toISOString(),
      patientId: selectedPatient?.id || 'MS-PT-XXXX',
      patientName: selectedPatient?.name || 'Select a Patient',
      patientAge: selectedPatient?.age ?? 0,
      patientGender: selectedPatient?.gender || 'Female',
      patientContact: selectedPatient?.contactNumber || '—',
      patientAllergies: selectedPatient?.allergies || [],
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorQualifications: doctor.qualifications,
      doctorSpecialty: doctor.specialty,
      doctorRegNo: doctor.registrationNumber,
      hospitalName: hospital.name,
      diagnosis: diagnosis.trim(),
      symptoms: symptoms.trim(),
      clinicalNotes: clinicalNotes.trim(),
      medicines: prescribedMedicines,
      approvedByDoctor: doctorApproved,
      approvedAt: new Date().toISOString(),
    }),
    [
      selectedPatient,
      doctor,
      hospital,
      diagnosis,
      symptoms,
      clinicalNotes,
      prescribedMedicines,
      doctorApproved,
    ]
  );

  return (
    <AppShell
      title="Digital Prescription Builder"
      subtitle="Manual clinical composition with real-time structured sheet preview"
      actions={
        <div className="flex items-center gap-2 xl:hidden">
          <div className="inline-flex rounded-xl border border-[#D7E4F2] bg-[#F4F8FC] p-1">
            <button
              type="button"
              onClick={() => setMobileTab('editor')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                mobileTab === 'editor'
                  ? 'bg-[#0F2744] text-white'
                  : 'text-[#445B78]'
              }`}
            >
              Builder Form
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('preview')}
              className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                mobileTab === 'preview'
                  ? 'bg-[#0D9488] text-white'
                  : 'text-[#445B78]'
              }`}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Live Sheet</span>
            </button>
          </div>
        </div>
      }
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid items-start gap-6 xl:grid-cols-12">
          {/* LEFT WORKBENCH: 4-Stage Editor */}
          <div
            className={`space-y-6 xl:col-span-7 ${
              mobileTab === 'preview' ? 'hidden xl:block' : 'block'
            }`}
          >
            {/* STAGE 1: PATIENT SELECTION */}
            <section className="rounded-2xl border border-[#D7E4F2] bg-white p-5 shadow-xs sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D7E4F2] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F2744] font-mono text-xs font-bold text-[#5EEAD4]">
                    1
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-[#0F2744]">
                      Patient Selection
                    </h2>
                    <p className="text-xs text-[#445B78]">
                      Search existing demonstration patients or register a new patient
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowQuickRegister((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBE0F5] bg-[#F4F8FC] px-3 py-2 text-xs font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
                >
                  <UserPlus className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>{showQuickRegister ? 'Close Registration' : 'New Patient'}</span>
                </button>
              </div>

              {showQuickRegister && (
                <div className="mt-4 rounded-xl border border-[#CBE0F5] bg-[#F8FBFF] p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="text-sm font-bold text-[#0F2744]">
                      Quick Patient Registration
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowQuickRegister(false)}
                      className="rounded-lg p-1 text-[#445B78] hover:bg-[#EAF2FA]"
                      aria-label="Close registration drawer"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                  <PatientRegistrationForm
                    compact
                    onCancel={() => setShowQuickRegister(false)}
                    onSuccess={(newPatient: Patient) => {
                      selectPatient(newPatient.id);
                      setShowQuickRegister(false);
                    }}
                  />
                </div>
              )}

              {/* Search Patient Input */}
              <div className="mt-4">
                <div className="relative">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#567190]" />
                  <input
                    type="search"
                    value={patientSearch}
                    onChange={(e) => setPatientSearch(e.target.value)}
                    placeholder="Search patient by name, Patient ID (MS-PT-...), or phone..."
                    className="w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] py-2.5 pl-10 pr-4 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white"
                  />
                </div>

                {/* Patient Pills / Selector List */}
                <div className="mt-3 max-h-48 overflow-y-auto rounded-xl border border-[#D7E4F2] divide-y divide-[#D7E4F2]">
                  {filteredPatients.length === 0 ? (
                    <div className="px-4 py-5 text-center text-xs text-[#445B78]">
                      No patients match &ldquo;{patientSearch}&rdquo;.
                    </div>
                  ) : (
                    filteredPatients.map((patient) => {
                      const isSelected = patient.id === selectedPatientId;
                      return (
                        <button
                          key={patient.id}
                          type="button"
                          onClick={() => selectPatient(patient.id)}
                          className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition ${
                            isSelected
                              ? 'bg-[#EAF7F5]'
                              : 'bg-white hover:bg-[#F8FBFF]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="font-mono text-xs font-bold text-[#0F766E]">
                                {patient.id}
                              </span>
                              <span className="text-sm font-bold text-[#0F2744]">
                                {patient.name}
                              </span>
                              <span className="text-xs text-[#445B78]">
                                {patient.age}y / {patient.gender}
                              </span>
                            </div>
                            <p className="text-[11px] text-[#567190]">
                              {patient.contactNumber}
                              {patient.allergies.length > 0 && (
                                <span className="ml-2 font-semibold text-rose-700">
                                  • Allergies: {patient.allergies.join(', ')}
                                </span>
                              )}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                              isSelected
                                ? 'bg-[#0D9488] text-white'
                                : 'border border-[#D7E4F2] bg-[#F4F8FC] text-[#0F2744]'
                            }`}
                          >
                            {isSelected ? 'Selected' : 'Select'}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Selected Patient Banner */}
              {selectedPatient && (
                <div className="mt-4 rounded-xl border border-[#CBE0F5] bg-[#F4F8FC] p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="text-[11px] font-semibold text-[#0F766E]">
                        ACTIVE PATIENT RECORD
                      </p>
                      <h3 className="text-base font-bold text-[#0F2744]">
                        {selectedPatient.name}{' '}
                        <span className="font-mono text-xs font-semibold text-[#445B78]">
                          ({selectedPatient.id})
                        </span>
                      </h3>
                      <p className="mt-0.5 text-xs text-[#445B78]">
                        Age: <strong className="text-[#0F2744]">{selectedPatient.age} yrs</strong> •{' '}
                        Gender: <strong className="text-[#0F2744]">{selectedPatient.gender}</strong> •{' '}
                        Contact: <strong className="text-[#0F2744]">{selectedPatient.contactNumber}</strong>
                      </p>
                    </div>
                  </div>

                  <div
                    className={`mt-3 flex flex-wrap items-center gap-2 rounded-lg px-3 py-2 text-xs ${
                      selectedPatient.allergies.length > 0
                        ? 'border border-rose-200 bg-rose-50 text-rose-800'
                        : 'border border-teal-200 bg-white text-[#0F766E]'
                    }`}
                  >
                    {selectedPatient.allergies.length > 0 ? (
                      <>
                        <AlertTriangle className="h-4 w-4 shrink-0 text-rose-600" />
                        <span className="font-bold">Known Allergies Alert:</span>
                        <span className="font-semibold">
                          {selectedPatient.allergies.join(', ')}
                        </span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="h-4 w-4 shrink-0 text-[#0D9488]" />
                        <span className="font-medium">
                          No known allergies documented in patient profile.
                        </span>
                      </>
                    )}
                  </div>
                </div>
              )}
            </section>

            {/* STAGE 2: CLINICAL INFORMATION */}
            <section className="rounded-2xl border border-[#D7E4F2] bg-white p-5 shadow-xs sm:p-6">
              <div className="flex items-center gap-2.5 border-b border-[#D7E4F2] pb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F2744] font-mono text-xs font-bold text-[#5EEAD4]">
                  2
                </span>
                <div>
                  <h2 className="text-base font-bold text-[#0F2744]">
                    Clinical Information
                  </h2>
                  <p className="text-xs text-[#445B78]">
                    Document diagnosis, presenting symptoms, and clinical instructions
                  </p>
                </div>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="rx-diagnosis"
                    className="block text-xs font-semibold text-[#0F2744]"
                  >
                    Diagnosis <span className="text-rose-600">*</span>
                  </label>
                  <input
                    id="rx-diagnosis"
                    type="text"
                    value={diagnosis}
                    onChange={(e) => setDiagnosis(e.target.value)}
                    placeholder="e.g., Acute Upper Respiratory Tract Infection"
                    className="mt-1.5 w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rx-symptoms"
                    className="block text-xs font-semibold text-[#0F2744]"
                  >
                    Symptoms
                  </label>
                  <input
                    id="rx-symptoms"
                    type="text"
                    value={symptoms}
                    onChange={(e) => setSymptoms(e.target.value)}
                    placeholder="e.g., Dry cough, sore throat, mild fever for 2 days"
                    className="mt-1.5 w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white"
                  />
                </div>

                <div>
                  <label
                    htmlFor="rx-notes"
                    className="block text-xs font-semibold text-[#0F2744]"
                  >
                    Clinical Notes &amp; Follow-up Advice
                  </label>
                  <textarea
                    id="rx-notes"
                    rows={3}
                    value={clinicalNotes}
                    onChange={(e) => setClinicalNotes(e.target.value)}
                    placeholder="e.g., Adequate oral hydration, rest, and return for review if symptoms persist beyond 4 days."
                    className="mt-1.5 w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white"
                  />
                </div>
              </div>
            </section>

            {/* STAGE 3: MEDICINE SELECTION & REGIMEN */}
            <section className="rounded-2xl border border-[#D7E4F2] bg-white p-5 shadow-xs sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D7E4F2] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0F2744] font-mono text-xs font-bold text-[#5EEAD4]">
                    3
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-[#0F2744]">
                      Medicine Selection &amp; Structured Dosage
                    </h2>
                    <p className="text-xs text-[#445B78]">
                      Search sample medicines and define explicit dosage, frequency, duration &amp; food timing
                    </p>
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-1 text-[11px] font-semibold text-amber-800">
                  <FlaskConical className="h-3 w-3" />
                  Demo Medicine Data
                </span>
              </div>

              {/* Search Medicine Catalog */}
              <div className="mt-4">
                <label
                  htmlFor="medicine-search"
                  className="block text-xs font-semibold text-[#0F2744]"
                >
                  Search Sample Medicine Database ({medicines.length} demo items)
                </label>
                <div className="relative mt-1.5">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#567190]" />
                  <input
                    id="medicine-search"
                    type="search"
                    value={medicineSearch}
                    onChange={(e) => setMedicineSearch(e.target.value)}
                    placeholder="Search by medicine name, generic name, strength, or dosage form..."
                    className="w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] py-2.5 pl-10 pr-4 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white"
                  />
                </div>

                <div className="mt-2.5 max-h-52 overflow-y-auto rounded-xl border border-[#D7E4F2] divide-y divide-[#D7E4F2]">
                  {filteredMedicines.length === 0 ? (
                    <div className="px-4 py-5 text-center text-xs text-[#445B78]">
                      No sample medicines found for &ldquo;{medicineSearch}&rdquo;.
                    </div>
                  ) : (
                    filteredMedicines.map((med) => {
                      const active = selectedMedicine?.id === med.id;
                      return (
                        <button
                          key={med.id}
                          type="button"
                          onClick={() => handleSelectMedicine(med)}
                          className={`flex w-full items-center justify-between gap-3 px-4 py-2.5 text-left transition ${
                            active ? 'bg-[#EAF7F5]' : 'bg-white hover:bg-[#F8FBFF]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-bold text-[#0F2744]">
                                {med.name}
                              </span>
                              <span className="rounded bg-[#EAF2FA] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#0F2744]">
                                {med.strength}
                              </span>
                              <span className="rounded border border-[#D7E4F2] bg-white px-2 py-0.5 text-[11px] font-medium text-[#445B78]">
                                {med.dosageForm}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-[#445B78]">
                              Generic: <span className="font-medium text-[#0F2744]">{med.genericName}</span> • {med.category}
                            </p>
                          </div>
                          <span
                            className={`shrink-0 rounded-lg px-2.5 py-1 text-xs font-semibold ${
                              active
                                ? 'bg-[#0D9488] text-white'
                                : 'border border-[#D7E4F2] bg-[#F4F8FC] text-[#0F2744]'
                            }`}
                          >
                            {active ? 'Selected' : 'Choose'}
                          </span>
                        </button>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Selected Medicine Structured Fields */}
              <div className="mt-5 rounded-xl border border-[#CBE0F5] bg-[#F8FBFF] p-4">
                {selectedMedicine ? (
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-200 bg-[#EAF7F5] px-4 py-3">
                    <div>
                      <p className="text-[11px] font-semibold text-[#0F766E]">
                        {editingLineId ? 'EDITING PRESCRIBED MEDICINE' : 'SELECTED MEDICINE (DEMO DATA)'}
                      </p>
                      <p className="text-sm font-bold text-[#0F2744]">
                        {selectedMedicine.name} • {selectedMedicine.strength} ({selectedMedicine.dosageForm})
                      </p>
                      <p className="text-xs text-[#334B68]">
                        Generic: {selectedMedicine.genericName}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={resetMedicineEditor}
                      className="rounded-lg border border-teal-300 bg-white px-2.5 py-1 text-xs font-semibold text-[#0F2744] hover:bg-teal-50"
                    >
                      Clear
                    </button>
                  </div>
                ) : (
                  <div className="mb-4 flex items-center gap-2 rounded-xl border border-dashed border-[#CBE0F5] bg-white px-4 py-3 text-xs text-[#445B78]">
                    <Pill className="h-4 w-4 text-[#0D9488]" />
                    <span>
                      Select any medicine above to populate its name, generic composition, strength, and dosage form.
                    </span>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="med-dosage"
                      className="block text-xs font-semibold text-[#0F2744]"
                    >
                      Dosage <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="med-dosage"
                      type="text"
                      value={dosage}
                      onChange={(e) => setDosage(e.target.value)}
                      placeholder="e.g., 1 tablet, 5 ml, 2 puffs"
                      className="mt-1.5 w-full rounded-xl border border-[#D7E4F2] bg-white px-3 py-2 text-sm text-[#0F2744] outline-none focus:border-[#0D9488]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="med-quantity"
                      className="block text-xs font-semibold text-[#0F2744]"
                    >
                      Quantity <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="med-quantity"
                      type="text"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="e.g., 10 tablets, 1 bottle (100 ml)"
                      className="mt-1.5 w-full rounded-xl border border-[#D7E4F2] bg-white px-3 py-2 text-sm text-[#0F2744] outline-none focus:border-[#0D9488]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="med-frequency"
                      className="block text-xs font-semibold text-[#0F2744]"
                    >
                      Frequency <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="med-frequency"
                      type="text"
                      value={frequency}
                      onChange={(e) => setFrequency(e.target.value)}
                      placeholder="e.g., Twice daily (BD)"
                      className="mt-1.5 w-full rounded-xl border border-[#D7E4F2] bg-white px-3 py-2 text-sm text-[#0F2744] outline-none focus:border-[#0D9488]"
                    />
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {FREQUENCY_PRESETS.slice(0, 5).map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setFrequency(preset)}
                          className={`rounded-md border px-2 py-0.5 text-[10px] font-medium transition ${
                            frequency === preset
                              ? 'border-[#0D9488] bg-[#EAF7F5] text-[#0F766E]'
                              : 'border-[#D7E4F2] bg-white text-[#445B78] hover:text-[#0F2744]'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="med-duration"
                      className="block text-xs font-semibold text-[#0F2744]"
                    >
                      Duration <span className="text-rose-600">*</span>
                    </label>
                    <input
                      id="med-duration"
                      type="text"
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      placeholder="e.g., 5 days"
                      className="mt-1.5 w-full rounded-xl border border-[#D7E4F2] bg-white px-3 py-2 text-sm text-[#0F2744] outline-none focus:border-[#0D9488]"
                    />
                    <div className="mt-1.5 flex flex-wrap gap-1">
                      {DURATION_PRESETS.map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => setDuration(preset)}
                          className={`rounded-md border px-2 py-0.5 text-[10px] font-medium transition ${
                            duration === preset
                              ? 'border-[#0D9488] bg-[#EAF7F5] text-[#0F766E]'
                              : 'border-[#D7E4F2] bg-white text-[#445B78] hover:text-[#0F2744]'
                          }`}
                        >
                          {preset}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <span className="block text-xs font-semibold text-[#0F2744]">
                      Before / After Food Timing
                    </span>
                    <div className="mt-1.5 flex flex-wrap gap-2">
                      {FOOD_TIMING_OPTIONS.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setFoodTiming(option)}
                          className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition ${
                            foodTiming === option
                              ? 'border-[#0F2744] bg-[#0F2744] text-white'
                              : 'border-[#D7E4F2] bg-white text-[#445B78] hover:border-[#0D9488] hover:text-[#0F2744]'
                          }`}
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="sm:col-span-2">
                    <label
                      htmlFor="med-instructions"
                      className="block text-xs font-semibold text-[#0F2744]"
                    >
                      Additional Instructions
                    </label>
                    <input
                      id="med-instructions"
                      type="text"
                      value={instructions}
                      onChange={(e) => setInstructions(e.target.value)}
                      placeholder="e.g., Swallow whole with a full glass of water; complete prescribed course"
                      className="mt-1.5 w-full rounded-xl border border-[#D7E4F2] bg-white px-3 py-2 text-sm text-[#0F2744] outline-none focus:border-[#0D9488]"
                    />
                  </div>
                </div>

                {medicineError && (
                  <p className="mt-3 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-700">
                    {medicineError}
                  </p>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-end gap-2">
                  {editingLineId && (
                    <button
                      type="button"
                      onClick={resetMedicineEditor}
                      className="rounded-xl border border-[#D7E4F2] bg-white px-4 py-2 text-xs font-semibold text-[#445B78]"
                    >
                      Cancel Edit
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={handleAddOrUpdateMedicine}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2744] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#193A62]"
                  >
                    <Plus className="h-4 w-4 text-[#5EEAD4]" />
                    <span>
                      {editingLineId ? 'Update Medicine Line' : 'Add Medicine to Prescription'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Added Medicines List */}
              <div className="mt-5">
                <div className="mb-2.5 flex items-center justify-between">
                  <h3 className="text-sm font-bold text-[#0F2744]">
                    Medicines Added to Rx ({prescribedMedicines.length})
                  </h3>
                  {prescribedMedicines.length > 0 && (
                    <span className="text-xs text-[#445B78]">
                      Edit, reorder, or remove any entry
                    </span>
                  )}
                </div>

                {prescribedMedicines.length === 0 ? (
                  <div className="rounded-xl border border-dashed border-[#CBE0F5] bg-[#F8FBFF] px-4 py-6 text-center text-xs text-[#445B78]">
                    No medicines added yet. Select a sample medicine above and click &ldquo;Add Medicine to Prescription&rdquo;.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {prescribedMedicines.map((item, idx) => (
                      <div
                        key={item.lineId}
                        className="flex flex-col justify-between gap-3 rounded-xl border border-[#CBE0F5] bg-white p-3.5 sm:flex-row sm:items-center"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="inline-flex h-5 w-5 items-center justify-center rounded bg-[#EAF2FA] font-mono text-[11px] font-bold text-[#0F2744]">
                              {idx + 1}
                            </span>
                            <span className="text-sm font-bold text-[#0F2744]">
                              {item.medicineName}
                            </span>
                            <span className="font-mono text-xs text-[#0F766E]">
                              {item.strength}
                            </span>
                            <span className="text-xs text-[#445B78]">
                              ({item.dosageForm})
                            </span>
                          </div>
                          <p className="mt-1 text-xs text-[#334B68]">
                            {item.genericName} —{' '}
                            <strong>{item.dosage}</strong> • {item.frequency} •{' '}
                            {item.duration} •{' '}
                            <span className="font-semibold text-[#0F766E]">
                              {item.foodTiming}
                            </span>{' '}
                            • Qty: {item.quantity}
                          </p>
                          {item.instructions && (
                            <p className="mt-1 text-[11px] text-[#567190]">
                              Note: {item.instructions}
                            </p>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleMoveLine(idx, -1)}
                            disabled={idx === 0}
                            className="rounded-lg border border-[#D7E4F2] p-1.5 text-[#445B78] hover:bg-[#EAF2FA] disabled:opacity-35"
                            aria-label="Move medicine up"
                          >
                            <ArrowUp className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleMoveLine(idx, 1)}
                            disabled={idx === prescribedMedicines.length - 1}
                            className="rounded-lg border border-[#D7E4F2] p-1.5 text-[#445B78] hover:bg-[#EAF2FA] disabled:opacity-35"
                            aria-label="Move medicine down"
                          >
                            <ArrowDown className="h-3.5 w-3.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleEditLine(item)}
                            className="inline-flex items-center gap-1 rounded-lg border border-[#CBE0F5] bg-[#F4F8FC] px-2.5 py-1.5 text-xs font-semibold text-[#0F2744] hover:bg-[#EAF2FA]"
                          >
                            <Edit3 className="h-3 w-3" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => handleRemoveLine(item.lineId)}
                            className="rounded-lg border border-rose-200 bg-rose-50 p-1.5 text-rose-700 hover:bg-rose-100"
                            aria-label={`Remove ${item.medicineName}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </section>

            {/* STAGE 4: FINAL DOCTOR REVIEW & MANUAL APPROVAL */}
            <section className="rounded-2xl border-2 border-[#0F2744]/20 bg-white p-5 shadow-xs sm:p-6">
              <div className="flex items-center gap-2.5 border-b border-[#D7E4F2] pb-4">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#0D9488] font-mono text-xs font-bold text-white">
                  4
                </span>
                <div>
                  <h2 className="text-base font-bold text-[#0F2744]">
                    Final Doctor Review &amp; Manual Approval
                  </h2>
                  <p className="text-xs text-[#445B78]">
                    Doctors manually review and approve every prescription prior to output
                  </p>
                </div>
              </div>

              {/* Readiness Checklist */}
              <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
                <div
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${
                    selectedPatient
                      ? 'border-teal-200 bg-[#EAF7F5] text-[#0F766E]'
                      : 'border-[#D7E4F2] bg-[#F8FBFF] text-[#445B78]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    {selectedPatient ? `Patient: ${selectedPatient.name}` : 'Select a patient'}
                  </span>
                </div>
                <div
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${
                    diagnosis.trim()
                      ? 'border-teal-200 bg-[#EAF7F5] text-[#0F766E]'
                      : 'border-[#D7E4F2] bg-[#F8FBFF] text-[#445B78]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{diagnosis.trim() ? 'Diagnosis entered' : 'Enter diagnosis'}</span>
                </div>
                <div
                  className={`flex items-center gap-2 rounded-xl border px-3 py-2 text-xs font-medium ${
                    prescribedMedicines.length > 0
                      ? 'border-teal-200 bg-[#EAF7F5] text-[#0F766E]'
                      : 'border-[#D7E4F2] bg-[#F8FBFF] text-[#445B78]'
                  }`}
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    {prescribedMedicines.length}{' '}
                    {prescribedMedicines.length === 1 ? 'medicine' : 'medicines'} added
                  </span>
                </div>
              </div>

              {/* Allergy Confirmation if Patient Has Documented Allergies */}
              {hasKnownAllergies && selectedPatient && (
                <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-rose-200 bg-rose-50 p-3.5 text-xs text-rose-900">
                  <input
                    type="checkbox"
                    checked={allergyConfirmed}
                    onChange={(e) => setAllergyConfirmed(e.target.checked)}
                    className="mt-0.5 h-4 w-4 rounded border-rose-400 text-rose-700 focus:ring-rose-600"
                  />
                  <span>
                    <strong className="block text-rose-800">
                      Allergy Verification Required ({selectedPatient.allergies.join(', ')})
                    </strong>
                    I confirm I have manually reviewed the documented allergies above against all
                    selected medicines.
                  </span>
                </label>
              )}

              {/* Mandatory Doctor Sign-Off Checkbox */}
              <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-[#CBE0F5] bg-[#F4F8FC] p-4 text-xs leading-relaxed text-[#0F2744]">
                <input
                  type="checkbox"
                  checked={doctorApproved}
                  onChange={(e) => setDoctorApproved(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-[#0F2744] text-[#0D9488] focus:ring-[#0D9488]"
                />
                <span>
                  <strong className="block text-sm text-[#0F2744]">
                    Manual Doctor Sign-Off ({doctor.name})
                  </strong>
                  I have manually reviewed the patient profile, diagnosis, clinical notes, dosages,
                  frequencies, durations, and meal timing instructions, and I approve this
                  prescription for generation. (Demonstration prototype only; no autonomous
                  clinical recommendations were used.)
                </span>
              </label>

              {submitError && (
                <div className="mt-3 flex items-center gap-2 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
                  <ShieldAlert className="h-4 w-4 shrink-0" />
                  <span>{submitError}</span>
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
                <Link
                  href="/dashboard"
                  className="rounded-xl border border-[#D7E4F2] bg-white px-4 py-2.5 text-xs font-semibold text-[#445B78] transition hover:bg-[#F4F8FC]"
                >
                  Cancel to Dashboard
                </Link>
                <button
                  type="button"
                  onClick={handleGeneratePrescription}
                  className={`inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-sm transition focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50 ${
                    isReadyToApprove
                      ? 'bg-[#0D9488] hover:bg-[#0F766E]'
                      : 'bg-[#0F2744]/75 hover:bg-[#0F2744]'
                  }`}
                >
                  <FileCheck2 className="h-4 w-4" />
                  <span>Approve &amp; Generate Prescription</span>
                </button>
              </div>
            </section>
          </div>

          {/* RIGHT WORKBENCH: LIVE PRESCRIPTION SHEET PREVIEW */}
          <div
            className={`xl:col-span-5 xl:sticky xl:top-24 ${
              mobileTab === 'editor' ? 'hidden xl:block' : 'block'
            }`}
          >
            <div className="mb-3 flex items-center justify-between rounded-xl border border-[#CBE0F5] bg-white px-4 py-2.5 shadow-xs">
              <div className="flex items-center gap-2">
                <ClipboardCheck className="h-4 w-4 text-[#0D9488]" />
                <span className="text-xs font-bold text-[#0F2744]">
                  Live Digital Rx Preview
                </span>
              </div>
              <span className="text-[11px] font-medium text-[#445B78]">
                Updates automatically as you type
              </span>
            </div>

            <PrescriptionDocument
              prescription={livePreviewPrescription}
              hospital={hospital}
              compact
            />
          </div>
        </div>
      </div>
    </AppShell>
  );
}

function PrescriptionBuilderLoader() {
  const searchParams = useSearchParams();
  const { isHydrated } = useMediScript();
  const initialPatientParam = searchParams.get('patientId') || '';
  const initialAppointmentParam = searchParams.get('appointmentId') || '';
  const initialMedicineParam = searchParams.get('medicineId') || '';
  const copyFromParam = searchParams.get('copyFrom') || '';

  if (!isHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F8FC] text-sm font-medium text-[#0F2744]">
        Loading Digital Prescription Builder...
      </div>
    );
  }

  return (
    <PrescriptionBuilderInner
      key={`${initialPatientParam}-${initialAppointmentParam}-${initialMedicineParam}-${copyFromParam}`}
      initialPatientParam={initialPatientParam}
      initialAppointmentParam={initialAppointmentParam}
      initialMedicineParam={initialMedicineParam}
      copyFromParam={copyFromParam}
    />
  );
}

export default function NewPrescriptionPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F4F8FC] text-sm font-medium text-[#0F2744]">
          Loading Digital Prescription Builder...
        </div>
      }
    >
      <PrescriptionBuilderLoader />
    </Suspense>
  );
}

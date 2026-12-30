'use client';

import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, Plus, ShieldCheck, UserPlus, X } from 'lucide-react';
import { COMMON_ALLERGY_OPTIONS } from '@/data/demoData';
import { useMediScript } from '@/context/MediScriptContext';
import type { Gender, Patient } from '@/types/mediscript';

interface PatientRegistrationFormProps {
  onSuccess?: (patient: Patient) => void;
  onCancel?: () => void;
  compact?: boolean;
}

export function PatientRegistrationForm({
  onSuccess,
  onCancel,
  compact = false,
}: PatientRegistrationFormProps) {
  const { nextPatientId, registerPatient } = useMediScript();

  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState<Gender>('Female');
  const [contactNumber, setContactNumber] = useState('');
  const [allergies, setAllergies] = useState<string[]>([]);
  const [allergyInput, setAllergyInput] = useState('');
  const [noKnownAllergies, setNoKnownAllergies] = useState(false);
  const [error, setError] = useState('');

  const addAllergy = (value: string) => {
    const clean = value.trim();
    if (!clean) return;
    setNoKnownAllergies(false);
    setAllergies((prev) =>
      prev.some((item) => item.toLowerCase() === clean.toLowerCase())
        ? prev
        : [...prev, clean]
    );
    setAllergyInput('');
  };

  const removeAllergy = (target: string) => {
    setAllergies((prev) => prev.filter((item) => item !== target));
  };

  const togglePresetAllergy = (preset: string) => {
    setNoKnownAllergies(false);
    setAllergies((prev) =>
      prev.includes(preset)
        ? prev.filter((item) => item !== preset)
        : [...prev, preset]
    );
  };

  const handleToggleNone = () => {
    const next = !noKnownAllergies;
    setNoKnownAllergies(next);
    if (next) {
      setAllergies([]);
      setAllergyInput('');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const parsedAge = Number(age);
    if (!name.trim()) {
      setError('Please enter the patient full name.');
      return;
    }
    if (!age || Number.isNaN(parsedAge) || parsedAge < 0 || parsedAge > 120) {
      setError('Please enter a valid age between 0 and 120.');
      return;
    }
    if (!contactNumber.trim() || contactNumber.trim().length < 6) {
      setError('Please enter a valid demonstration contact number.');
      return;
    }

    const created = registerPatient({
      name: name.trim(),
      age: parsedAge,
      gender,
      contactNumber: contactNumber.trim(),
      allergies: noKnownAllergies ? [] : allergies,
    });

    setName('');
    setAge('');
    setGender('Female');
    setContactNumber('');
    setAllergies([]);
    setAllergyInput('');
    setNoKnownAllergies(false);

    onSuccess?.(created);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Automatic Patient ID Preview */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#CBE0F5] bg-[#EAF2FA]/70 px-4 py-3">
        <div>
          <p className="text-[11px] font-semibold text-[#445B78]">
            AUTO-GENERATED PATIENT ID
          </p>
          <p className="font-mono text-base font-bold text-[#0F2744]">
            {nextPatientId}
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-medium text-[#0F766E] border border-[#CBE0F5]">
          <CheckCircle2 className="h-3.5 w-3.5" />
          Assigned automatically on save
        </span>
      </div>

      <div className={`grid gap-4 ${compact ? 'sm:grid-cols-2' : 'sm:grid-cols-12'}`}>
        <div className={compact ? 'sm:col-span-2' : 'sm:col-span-6'}>
          <label
            htmlFor="patient-name"
            className="block text-xs font-semibold text-[#0F2744]"
          >
            Patient Full Name <span className="text-rose-600">*</span>
          </label>
          <input
            id="patient-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g., Siddharth Menon (Fictional)"
            className="mt-1.5 w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white focus:ring-2 focus:ring-[#0D9488]/20"
            required
          />
        </div>

        <div className={compact ? '' : 'sm:col-span-2'}>
          <label
            htmlFor="patient-age"
            className="block text-xs font-semibold text-[#0F2744]"
          >
            Age (Years) <span className="text-rose-600">*</span>
          </label>
          <input
            id="patient-age"
            type="number"
            min={0}
            max={120}
            value={age}
            onChange={(e) => setAge(e.target.value)}
            placeholder="36"
            className="mt-1.5 w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white focus:ring-2 focus:ring-[#0D9488]/20"
            required
          />
        </div>

        <div className={compact ? '' : 'sm:col-span-4'}>
          <span className="block text-xs font-semibold text-[#0F2744]">
            Gender <span className="text-rose-600">*</span>
          </span>
          <div className="mt-1.5 grid grid-cols-3 gap-1.5 rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] p-1">
            {(['Female', 'Male', 'Other'] as Gender[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setGender(option)}
                className={`rounded-lg py-2 text-xs font-semibold transition ${
                  gender === option
                    ? 'bg-[#0F2744] text-white shadow-xs'
                    : 'text-[#445B78] hover:text-[#0F2744]'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className={compact ? 'sm:col-span-2' : 'sm:col-span-12'}>
          <label
            htmlFor="patient-contact"
            className="block text-xs font-semibold text-[#0F2744]"
          >
            Contact Number <span className="text-rose-600">*</span>
          </label>
          <input
            id="patient-contact"
            type="tel"
            value={contactNumber}
            onChange={(e) => setContactNumber(e.target.value)}
            placeholder="+91 98000 10199"
            className="mt-1.5 w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] px-3.5 py-2.5 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white focus:ring-2 focus:ring-[#0D9488]/20"
            required
          />
        </div>
      </div>

      {/* Known Allergies Section */}
      <div className="rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-bold text-[#0F2744]">Known Allergies</p>
            <p className="text-[11px] text-[#445B78]">
              Select common allergy tags or add custom allergens for prescribing visibility
            </p>
          </div>
          <button
            type="button"
            onClick={handleToggleNone}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              noKnownAllergies
                ? 'border-[#0D9488] bg-[#EAF7F5] text-[#0F766E]'
                : 'border-[#D7E4F2] bg-white text-[#445B78] hover:text-[#0F2744]'
            }`}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>No Known Allergies</span>
          </button>
        </div>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {COMMON_ALLERGY_OPTIONS.map((preset) => {
            const active = allergies.includes(preset);
            return (
              <button
                key={preset}
                type="button"
                onClick={() => togglePresetAllergy(preset)}
                className={`rounded-lg border px-2.5 py-1 text-xs font-medium transition ${
                  active
                    ? 'border-rose-300 bg-rose-50 text-rose-700 font-semibold'
                    : 'border-[#D7E4F2] bg-white text-[#445B78] hover:border-[#0D9488] hover:text-[#0F2744]'
                }`}
              >
                {active ? `✓ ${preset}` : `+ ${preset}`}
              </button>
            );
          })}
        </div>

        <div className="mt-3 flex gap-2">
          <input
            type="text"
            value={allergyInput}
            onChange={(e) => setAllergyInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                addAllergy(allergyInput);
              }
            }}
            placeholder="Add custom allergy (e.g., Codeine, Shellfish) and press Add"
            className="flex-1 rounded-xl border border-[#D7E4F2] bg-white px-3 py-2 text-xs text-[#0F2744] outline-none focus:border-[#0D9488]"
          />
          <button
            type="button"
            onClick={() => addAllergy(allergyInput)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#CBE0F5] bg-white px-3 py-2 text-xs font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add</span>
          </button>
        </div>

        {allergies.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {allergies.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1.5 rounded-full border border-rose-200 bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-700"
              >
                <AlertTriangle className="h-3 w-3" />
                <span>{item}</span>
                <button
                  type="button"
                  onClick={() => removeAllergy(item)}
                  className="rounded-full p-0.5 hover:bg-rose-200/60"
                  aria-label={`Remove allergy ${item}`}
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            ))}
          </div>
        )}
      </div>

      {error && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-2.5 text-xs font-medium text-rose-700">
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-[#D7E4F2] bg-white px-4 py-2.5 text-sm font-semibold text-[#445B78] transition hover:bg-[#F4F8FC]"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50"
        >
          <UserPlus className="h-4 w-4" />
          <span>Save Patient Record</span>
        </button>
      </div>
    </form>
  );
}

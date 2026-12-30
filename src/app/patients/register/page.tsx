'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  FilePlus2,
  ShieldAlert,
  Users,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { PatientRegistrationForm } from '@/components/PatientRegistrationForm';
import type { Patient } from '@/types/mediscript';

export default function RegisterPatientPage() {
  const [createdPatient, setCreatedPatient] = useState<Patient | null>(null);

  return (
    <AppShell
      title="Patient Registration"
      subtitle="Register a fictional demonstration patient with automatic ID generation"
      actions={
        <Link
          href="/patients"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBE0F5] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Patient Directory</span>
        </Link>
      }
    >
      <div className="mx-auto max-w-4xl space-y-6">
        <div className="flex items-start gap-3 rounded-xl border border-[#CBE0F5] bg-[#EAF2FA]/70 px-4 py-3 text-xs text-[#0F2744]">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
          <p>
            <strong>Demonstration Privacy Rule:</strong> Do not enter real patient names,
            real medical records, or real phone numbers. Registered records are stored only in
            local browser application state.
          </p>
        </div>

        {createdPatient && (
          <div className="rounded-2xl border border-teal-200 bg-[#EAF7F5] p-5">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#0F766E]" />
                <div>
                  <h2 className="text-sm font-bold text-[#0F2744]">
                    Patient Registered Successfully ({createdPatient.id})
                  </h2>
                  <p className="mt-0.5 text-xs text-[#334B68]">
                    {createdPatient.name} • {createdPatient.age} yrs / {createdPatient.gender} •{' '}
                    {createdPatient.contactNumber}
                  </p>
                  {createdPatient.allergies.length > 0 && (
                    <p className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-rose-700">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      Allergies: {createdPatient.allergies.join(', ')}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <Link
                  href={`/prescriptions/new?patientId=${encodeURIComponent(createdPatient.id)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white transition hover:bg-[#0F766E]"
                >
                  <FilePlus2 className="h-3.5 w-3.5" />
                  <span>Create Prescription</span>
                </Link>
                <Link
                  href="/patients"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBE0F5] bg-white px-4 py-2 text-xs font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
                >
                  <Users className="h-3.5 w-3.5" />
                  <span>View All Patients</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-[#D7E4F2] bg-white p-6 shadow-xs sm:p-8">
          <div className="mb-6 border-b border-[#D7E4F2] pb-4">
            <h2 className="text-lg font-bold text-[#0F2744]">
              New Patient Intake Form
            </h2>
            <p className="mt-1 text-sm text-[#445B78]">
              Complete demographic details and known allergies to make the patient immediately
              available in the prescription builder.
            </p>
          </div>

          <PatientRegistrationForm
            onSuccess={(patient) => setCreatedPatient(patient)}
          />
        </div>
      </div>
    </AppShell>
  );
}

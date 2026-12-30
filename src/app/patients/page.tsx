'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  FilePlus2,
  Phone,
  Search,
  ShieldCheck,
  UserPlus,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { useMediScript } from '@/context/MediScriptContext';

export default function PatientsDirectoryPage() {
  const { patients, prescriptions } = useMediScript();
  const [query, setQuery] = useState('');
  const [allergyFilter, setAllergyFilter] = useState<'all' | 'with-allergies'>('all');

  const filteredPatients = useMemo(() => {
    const q = query.trim().toLowerCase();
    return patients.filter((patient) => {
      if (allergyFilter === 'with-allergies' && patient.allergies.length === 0) {
        return false;
      }
      if (!q) return true;
      return (
        patient.name.toLowerCase().includes(q) ||
        patient.id.toLowerCase().includes(q) ||
        patient.contactNumber.toLowerCase().includes(q) ||
        patient.allergies.some((a) => a.toLowerCase().includes(q))
      );
    });
  }, [patients, query, allergyFilter]);

  return (
    <AppShell
      title="Patients Directory"
      subtitle={`${patients.length} registered demonstration patient profiles`}
      actions={
        <Link
          href="/patients/register"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0F766E]"
        >
          <UserPlus className="h-4 w-4" />
          <span>Register Patient</span>
        </Link>
      }
    >
      <div className="mx-auto max-w-7xl space-y-5">
        {/* Search & Filter Controls */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#D7E4F2] bg-white p-4 shadow-xs sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#567190]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by patient name, Patient ID (MS-PT-...), phone, or allergy..."
              className="w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] py-2.5 pl-10 pr-4 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white"
            />
          </div>

          <div className="inline-flex rounded-xl border border-[#D7E4F2] bg-[#F4F8FC] p-1">
            <button
              type="button"
              onClick={() => setAllergyFilter('all')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                allergyFilter === 'all'
                  ? 'bg-[#0F2744] text-white'
                  : 'text-[#445B78] hover:text-[#0F2744]'
              }`}
            >
              All ({patients.length})
            </button>
            <button
              type="button"
              onClick={() => setAllergyFilter('with-allergies')}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                allergyFilter === 'with-allergies'
                  ? 'bg-rose-700 text-white'
                  : 'text-[#445B78] hover:text-[#0F2744]'
              }`}
            >
              With Allergies ({patients.filter((p) => p.allergies.length > 0).length})
            </button>
          </div>
        </div>

        {/* Patients Table */}
        <div className="overflow-hidden rounded-2xl border border-[#D7E4F2] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#D7E4F2] bg-[#EAF2FA] text-xs font-bold text-[#0F2744]">
                  <th className="px-5 py-3.5">Patient ID</th>
                  <th className="px-5 py-3.5">Patient Name</th>
                  <th className="px-5 py-3.5">Age / Gender</th>
                  <th className="px-5 py-3.5">Contact</th>
                  <th className="px-5 py-3.5">Known Allergies</th>
                  <th className="px-5 py-3.5">Rx History</th>
                  <th className="px-5 py-3.5 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D7E4F2]">
                {filteredPatients.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-10 text-center text-sm text-[#445B78]"
                    >
                      No patient matches &ldquo;{query}&rdquo;. Try clearing your search or{' '}
                      <Link
                        href="/patients/register"
                        className="font-semibold text-[#0F766E] hover:underline"
                      >
                        register a new patient
                      </Link>
                      .
                    </td>
                  </tr>
                ) : (
                  filteredPatients.map((patient) => {
                    const rxCount = prescriptions.filter(
                      (rx) => rx.patientId === patient.id
                    ).length;
                    const hasAllergies = patient.allergies.length > 0;

                    return (
                      <tr
                        key={patient.id}
                        className="transition hover:bg-[#F8FBFF]"
                      >
                        <td className="px-5 py-3.5 font-mono text-xs font-bold text-[#0F766E]">
                          {patient.id}
                        </td>
                        <td className="px-5 py-3.5 font-bold text-[#0F2744]">
                          {patient.name}
                        </td>
                        <td className="px-5 py-3.5 text-xs text-[#445B78]">
                          {patient.age} yrs / {patient.gender}
                        </td>
                        <td className="px-5 py-3.5 text-xs text-[#445B78]">
                          <span className="inline-flex items-center gap-1.5">
                            <Phone className="h-3.5 w-3.5 text-[#567190]" />
                            {patient.contactNumber}
                          </span>
                        </td>
                        <td className="px-5 py-3.5">
                          {hasAllergies ? (
                            <div className="flex flex-wrap gap-1.5">
                              {patient.allergies.map((allergy) => (
                                <span
                                  key={allergy}
                                  className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700"
                                >
                                  <AlertTriangle className="h-3 w-3" />
                                  {allergy}
                                </span>
                              ))}
                            </div>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs text-[#567190]">
                              <ShieldCheck className="h-3.5 w-3.5 text-[#0D9488]" />
                              None documented
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3.5 text-xs font-medium text-[#445B78]">
                          {rxCount} {rxCount === 1 ? 'Rx' : 'Rx'}
                        </td>
                        <td className="px-5 py-3.5 text-right">
                          <Link
                            href={`/prescriptions/new?patientId=${encodeURIComponent(patient.id)}`}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2744] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#193A62]"
                          >
                            <FilePlus2 className="h-3.5 w-3.5 text-[#5EEAD4]" />
                            <span>Create Rx</span>
                          </Link>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

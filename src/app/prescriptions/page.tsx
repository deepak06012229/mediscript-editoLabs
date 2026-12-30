'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Copy,
  FilePlus2,
  Printer,
  Search,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { useMediScript } from '@/context/MediScriptContext';
import { formatClinicalDateTime } from '@/lib/formatters';

export default function PrescriptionsArchivePage() {
  const { prescriptions } = useMediScript();
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return prescriptions;
    return prescriptions.filter(
      (rx) =>
        rx.id.toLowerCase().includes(q) ||
        rx.patientName.toLowerCase().includes(q) ||
        rx.patientId.toLowerCase().includes(q) ||
        rx.diagnosis.toLowerCase().includes(q) ||
        rx.medicines.some(
          (m) =>
            m.medicineName.toLowerCase().includes(q) ||
            m.genericName.toLowerCase().includes(q)
        )
    );
  }, [prescriptions, query]);

  return (
    <AppShell
      title="Prescriptions Archive"
      subtitle={`${prescriptions.length} generated and sample prescriptions`}
      actions={
        <Link
          href="/prescriptions/new"
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-4 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0F766E]"
        >
          <FilePlus2 className="h-4 w-4" />
          <span>New Prescription</span>
        </Link>
      }
    >
      <div className="mx-auto max-w-7xl space-y-5">
        <div className="rounded-2xl border border-[#D7E4F2] bg-white p-4 shadow-xs">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#567190]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search by Prescription ID (RX-2026-...), patient name, diagnosis, or medicine..."
              className="w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] py-2.5 pl-10 pr-4 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white"
            />
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#D7E4F2] bg-white shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#D7E4F2] bg-[#EAF2FA] text-xs font-bold text-[#0F2744]">
                  <th className="px-5 py-3.5">Prescription ID</th>
                  <th className="px-5 py-3.5">Date &amp; Time</th>
                  <th className="px-5 py-3.5">Patient</th>
                  <th className="px-5 py-3.5">Diagnosis</th>
                  <th className="px-5 py-3.5">Medicines</th>
                  <th className="px-5 py-3.5">Approval</th>
                  <th className="px-5 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D7E4F2]">
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="px-6 py-10 text-center text-sm text-[#445B78]"
                    >
                      No prescriptions match &ldquo;{query}&rdquo;.
                    </td>
                  </tr>
                ) : (
                  filtered.map((rx) => (
                    <tr key={rx.id} className="transition hover:bg-[#F8FBFF]">
                      <td className="px-5 py-4 font-mono text-xs font-bold text-[#0F766E]">
                        {rx.id}
                      </td>
                      <td className="px-5 py-4 text-xs text-[#445B78] whitespace-nowrap">
                        {formatClinicalDateTime(rx.createdAt)}
                      </td>
                      <td className="px-5 py-4">
                        <p className="font-bold text-[#0F2744]">{rx.patientName}</p>
                        <p className="font-mono text-[11px] text-[#567190]">
                          {rx.patientId} • {rx.patientAge}y / {rx.patientGender}
                        </p>
                      </td>
                      <td className="px-5 py-4 text-xs font-medium text-[#0F2744]">
                        {rx.diagnosis}
                      </td>
                      <td className="px-5 py-4 text-xs text-[#445B78]">
                        {rx.medicines.map((m) => m.medicineName).join(', ')}
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF7F5] px-2.5 py-1 text-[11px] font-semibold text-[#0F766E]">
                          <CheckCircle2 className="h-3 w-3" />
                          Approved
                        </span>
                      </td>
                      <td className="px-5 py-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <Link
                            href={`/prescriptions/new?copyFrom=${encodeURIComponent(rx.id)}`}
                            className="inline-flex items-center gap-1 rounded-xl border border-[#D7E4F2] bg-white px-3 py-1.5 text-xs font-semibold text-[#445B78] transition hover:bg-[#F4F8FC] hover:text-[#0F2744]"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            <span>Duplicate</span>
                          </Link>
                          <Link
                            href={`/prescriptions/preview?id=${encodeURIComponent(rx.id)}`}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2744] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#193A62]"
                          >
                            <Printer className="h-3.5 w-3.5 text-[#5EEAD4]" />
                            <span>Preview / Print</span>
                          </Link>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

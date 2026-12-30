'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { FilePlus2, FlaskConical, Search, ShieldAlert } from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { useMediScript } from '@/context/MediScriptContext';

export default function MedicineCatalogPage() {
  const { medicines } = useMediScript();
  const [query, setQuery] = useState('');
  const [formFilter, setFormFilter] = useState('All');

  const dosageForms = useMemo(() => {
    const forms = Array.from(new Set(medicines.map((m) => m.dosageForm)));
    return ['All', ...forms];
  }, [medicines]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return medicines.filter((med) => {
      if (formFilter !== 'All' && med.dosageForm !== formFilter) return false;
      if (!q) return true;
      return (
        med.name.toLowerCase().includes(q) ||
        med.genericName.toLowerCase().includes(q) ||
        med.strength.toLowerCase().includes(q) ||
        med.category.toLowerCase().includes(q)
      );
    });
  }, [medicines, query, formFilter]);

  return (
    <AppShell
      title="Sample Medicine Catalog"
      subtitle="15 demonstration formulary entries for prescription builder testing"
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
        <div className="flex items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/90 px-4 py-3 text-xs text-amber-900">
          <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-700" />
          <div>
            <strong className="font-bold">Demonstration Medicine Data Only:</strong> All{' '}
            {medicines.length} medicine records below are labeled sample data created solely
            for demonstrating MediScript&apos;s prescribing table and search workflow. No
            autonomous clinical dosing or treatment advice is provided.
          </div>
        </div>

        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-[#D7E4F2] bg-white p-4 shadow-xs lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#567190]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search medicine name, generic compound, strength, or category..."
              className="w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] py-2.5 pl-10 pr-4 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white"
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {dosageForms.map((form) => (
              <button
                key={form}
                type="button"
                onClick={() => setFormFilter(form)}
                className={`rounded-lg border px-3 py-1.5 text-xs font-semibold transition ${
                  formFilter === form
                    ? 'border-[#0F2744] bg-[#0F2744] text-white'
                    : 'border-[#D7E4F2] bg-[#F8FBFF] text-[#445B78] hover:text-[#0F2744]'
                }`}
              >
                {form}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((med) => (
            <div
              key={med.id}
              className="flex flex-col justify-between rounded-2xl border border-[#D7E4F2] bg-white p-5 shadow-xs transition hover:border-[#B8D0EA]"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-md border border-amber-200 bg-amber-50 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                    <FlaskConical className="h-3 w-3" />
                    DEMO DATA
                  </span>
                  <span className="rounded-md bg-[#EAF2FA] px-2 py-0.5 text-[11px] font-semibold text-[#0F2744]">
                    {med.dosageForm}
                  </span>
                </div>

                <h3 className="mt-3 text-base font-bold text-[#0F2744]">{med.name}</h3>
                <p className="mt-0.5 text-xs font-medium text-[#445B78]">
                  Generic: <span className="text-[#0F2744]">{med.genericName}</span>
                </p>

                <div className="mt-3 flex flex-wrap gap-2 text-xs">
                  <span className="rounded-lg border border-[#D7E4F2] bg-[#F8FBFF] px-2.5 py-1 font-mono font-semibold text-[#0F2744]">
                    {med.strength}
                  </span>
                  <span className="rounded-lg border border-[#D7E4F2] bg-[#F8FBFF] px-2.5 py-1 text-[#445B78]">
                    {med.category}
                  </span>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-[#D7E4F2] pt-3.5">
                <span className="font-mono text-[11px] text-[#567190]">{med.id}</span>
                <Link
                  href={`/prescriptions/new?medicineId=${encodeURIComponent(med.id)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2744] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#193A62]"
                >
                  <FilePlus2 className="h-3.5 w-3.5 text-[#5EEAD4]" />
                  <span>Use in Rx</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}

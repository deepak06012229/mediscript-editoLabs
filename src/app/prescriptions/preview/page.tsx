'use client';

import React, { Suspense, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Download,
  FilePlus2,
  Info,
  Printer,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { PrescriptionDocument } from '@/components/PrescriptionDocument';
import { useMediScript } from '@/context/MediScriptContext';

function PrescriptionPreviewInner() {
  const searchParams = useSearchParams();
  const idParam = searchParams.get('id') || '';
  const { hospital, prescriptions, getPrescriptionById } = useMediScript();
  const [pdfHintVisible, setPdfHintVisible] = useState(false);

  const prescription =
    (idParam ? getPrescriptionById(idParam) : undefined) || prescriptions[0];

  const handlePrint = () => {
    setPdfHintVisible(false);
    window.print();
  };

  const handleDownloadPdf = () => {
    setPdfHintVisible(true);
    window.setTimeout(() => {
      window.print();
    }, 150);
  };

  return (
    <AppShell
      title="Prescription Preview & Print"
      subtitle={
        prescription
          ? `${prescription.id} • ${prescription.patientName} • Approved Digital Sheet`
          : 'Select a prescription to preview or print'
      }
      actions={
        <Link
          href="/dashboard"
          className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBE0F5] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[#0D9488]" />
          <span>Dashboard</span>
        </Link>
      }
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Non-Printable Action Toolbar */}
        <div className="rounded-2xl border border-[#CBE0F5] bg-white p-4 shadow-xs print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <Link
                href="/prescriptions"
                className="inline-flex items-center gap-1.5 rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] px-3 py-2 text-xs font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>All Prescriptions</span>
              </Link>
              {prescription && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EAF7F5] px-3 py-1 text-xs font-semibold text-[#0F766E]">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Doctor Approved
                </span>
              )}
            </div>

            {prescription && (
              <div className="flex flex-wrap items-center gap-2">
                <Link
                  href={`/prescriptions/new?copyFrom=${encodeURIComponent(prescription.id)}`}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#D7E4F2] bg-white px-3 py-2 text-xs font-semibold text-[#0F2744] transition hover:bg-[#F4F8FC] whitespace-nowrap"
                >
                  <Copy className="h-3.5 w-3.5 text-[#445B78]" />
                  <span>Duplicate</span>
                </Link>
                <button
                  type="button"
                  onClick={handleDownloadPdf}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#0F2744] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA] whitespace-nowrap"
                >
                  <Download className="h-3.5 w-3.5 text-[#0D9488]" />
                  <span>Download as PDF</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2744] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#193A62] whitespace-nowrap"
                >
                  <Printer className="h-3.5 w-3.5 text-[#5EEAD4]" />
                  <span>Print Prescription</span>
                </button>
                <Link
                  href="/prescriptions/new"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0F766E] whitespace-nowrap"
                >
                  <FilePlus2 className="h-3.5 w-3.5" />
                  <span>Create Another</span>
                </Link>
              </div>
            )}
          </div>

          {pdfHintVisible && (
            <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#CBE0F5] bg-[#EAF2FA] px-3.5 py-2.5 text-xs text-[#0F2744]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0D9488]" />
              <p>
                <strong>PDF Export via Print Dialog:</strong> In the browser print window, select{' '}
                <strong>&ldquo;Save as PDF&rdquo;</strong> as the destination printer to save a
                clean A4 digital copy without sidebars or toolbars.
              </p>
            </div>
          )}
        </div>

        {/* Printable Document */}
        {prescription ? (
          <PrescriptionDocument prescription={prescription} hospital={hospital} />
        ) : (
          <div className="rounded-2xl border border-[#D7E4F2] bg-white p-10 text-center">
            <h2 className="text-base font-bold text-[#0F2744]">
              No Prescription Found
            </h2>
            <p className="mt-1 text-sm text-[#445B78]">
              Create a new digital prescription or select an existing one from your archive.
            </p>
            <Link
              href="/prescriptions/new"
              className="mt-4 inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-5 py-2.5 text-sm font-semibold text-white"
            >
              <FilePlus2 className="h-4 w-4" />
              <span>Create Prescription</span>
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}

export default function PrescriptionPreviewPage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-[#F4F8FC] text-sm font-medium text-[#0F2744]">
          Loading Prescription Preview...
        </div>
      }
    >
      <PrescriptionPreviewInner />
    </Suspense>
  );
}

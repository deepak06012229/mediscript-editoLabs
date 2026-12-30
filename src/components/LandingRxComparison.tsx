'use client';

import React, { useState } from 'react';
import { AlertCircle, CheckCircle2, FileText, PenLine, QrCode } from 'lucide-react';

export function LandingRxComparison() {
  const [mode, setMode] = useState<'digital' | 'handwritten'>('digital');

  return (
    <div className="rounded-2xl border border-[#CBE0F5] bg-white p-4 shadow-md sm:p-5">
      {/* Switcher Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D7E4F2] pb-3.5">
        <div>
          <p className="text-xs font-bold text-[#0F2744]">
            Interactive Prescription Comparison
          </p>
          <p className="text-[11px] text-[#445B78]">
            Toggle between a typical handwritten pad and MediScript output
          </p>
        </div>

        <div
          className="inline-flex rounded-xl border border-[#D7E4F2] bg-[#F4F8FC] p-1"
          role="tablist"
          aria-label="Prescription format comparison"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'handwritten'}
            onClick={() => setMode('handwritten')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'handwritten'
                ? 'bg-amber-600 text-white shadow-xs'
                : 'text-[#445B78] hover:text-[#0F2744]'
            }`}
          >
            <PenLine className="h-3.5 w-3.5" />
            <span>Handwritten Slip</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'digital'}
            onClick={() => setMode('digital')}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
              mode === 'digital'
                ? 'bg-[#0F2744] text-white shadow-xs'
                : 'text-[#445B78] hover:text-[#0F2744]'
            }`}
          >
            <FileText className="h-3.5 w-3.5 text-[#5EEAD4]" />
            <span>MediScript Digital</span>
          </button>
        </div>
      </div>

      {/* Comparison Surface */}
      {mode === 'handwritten' ? (
        <div className="mt-4 rounded-xl border border-amber-200 bg-[#FFFDF7] p-5">
          <div className="flex items-center justify-between border-b border-dashed border-amber-300 pb-3">
            <div>
              <p className="font-serif text-sm font-bold text-slate-700">
                City Outpatient Clinic Pad
              </p>
              <p className="text-[11px] text-slate-500">Patient: Aarav K. • Date: 30/12</p>
            </div>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800">
              <AlertCircle className="h-3 w-3" />
              Hard to interpret
            </span>
          </div>

          {/* Authentic-looking SVG handwritten scrawl demonstration */}
          <div className="my-4 rounded-lg border border-amber-200/70 bg-white/80 p-4">
            <svg
              viewBox="0 0 420 175"
              className="w-full h-auto"
              role="img"
              aria-label="Illustration of ambiguous handwritten prescription text"
            >
              {/* Faint ruled lines */}
              <line x1="10" y1="45" x2="410" y2="45" stroke="#E2E8F0" strokeWidth="1" />
              <line x1="10" y1="90" x2="410" y2="90" stroke="#E2E8F0" strokeWidth="1" />
              <line x1="10" y1="135" x2="410" y2="135" stroke="#E2E8F0" strokeWidth="1" />

              {/* Rx glyph */}
              <text x="16" y="34" fill="#334155" fontSize="20" fontFamily="serif" fontStyle="italic" fontWeight="bold">
                Rx
              </text>

              {/* Ambiguous scrawled medicine 1 */}
              <path
                d="M52 38 C64 20, 74 42, 86 28 C96 18, 108 40, 120 30 C130 22, 142 36, 158 29 C168 25, 178 39, 192 27"
                fill="none"
                stroke="#1E293B"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
              <text x="206" y="35" fill="#334155" fontSize="14" fontFamily="cursive" transform="rotate(-2 206 35)">
                500?  1-0-1  x5d
              </text>
              {/* Crossed out scratch */}
              <path d="M55 76 L152 68" stroke="#64748B" strokeWidth="2" />
              <path
                d="M54 78 C68 62, 82 82, 96 69 C110 58, 122 80, 138 71"
                fill="none"
                stroke="#475569"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <text x="165" y="79" fill="#334155" fontSize="14" fontFamily="cursive" transform="rotate(1.5 165 79)">
                Cap Ompr 20  OD (bf/af?)
              </text>

              {/* Scrawled medicine 3 */}
              <path
                d="M52 122 C65 106, 78 130, 92 114 C105 104, 120 126, 136 116 C148 109, 162 124, 176 115"
                fill="none"
                stroke="#1E293B"
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              <text x="192" y="124" fill="#334155" fontSize="13.5" fontFamily="cursive" transform="rotate(-1.5 192 124)">
                Syp Tuss  2 tsp sos
              </text>

              {/* Quick doctor initials */}
              <path
                d="M315 158 C330 142, 344 166, 360 148 C372 138, 386 162, 400 150"
                fill="none"
                stroke="#334155"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="grid gap-2 sm:grid-cols-3">
            <div className="rounded-lg border border-amber-200 bg-amber-50/90 px-3 py-2 text-[11px] text-amber-900">
              <span className="font-bold block">Unclear Drug &amp; Dose</span>
              Cursive brand shorthand &amp; scratched edits slow pharmacy dispensing.
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50/90 px-3 py-2 text-[11px] text-amber-900">
              <span className="font-bold block">Missing Food Timing</span>
              Abbreviation &ldquo;bf/af?&rdquo; leaves meal timing ambiguous for patients.
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50/90 px-3 py-2 text-[11px] text-amber-900">
              <span className="font-bold block">No Allergy Visibility</span>
              Allergy history stays buried in separate paper notes.
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-4 rounded-xl border border-[#CBE0F5] bg-[#F8FBFF] p-4 sm:p-5">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#D7E4F2] pb-3">
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-[#0F2744]">
                  St. Jude Memorial Outpatient Clinic
                </span>
                <span className="rounded bg-[#EAF7F5] px-1.5 py-0.5 text-[10px] font-bold text-[#0F766E]">
                  APPROVED
                </span>
              </div>
              <p className="text-[11px] text-[#445B78]">
                Dr. Ananya Sharma, MD • Reg: DEMO-NMC-48291
              </p>
            </div>
            <div className="text-right font-mono text-[11px] text-[#0F2744]">
              <div className="font-bold">RX-2026-0841</div>
              <div className="text-[#445B78]">30 Dec 2026</div>
            </div>
          </div>

          {/* Patient & Allergy */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#D7E4F2] bg-white px-3 py-2 text-xs">
            <div>
              <span className="font-bold text-[#0F2744]">Aarav Kulkarni</span>{' '}
              <span className="text-[#445B78]">(34 yrs / Male)</span>{' '}
              <span className="font-mono text-[11px] text-[#0F766E]">MS-PT-1001</span>
            </div>
            <span className="rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
              Allergy: Penicillin
            </span>
          </div>

          {/* Standardized Table */}
          <div className="mt-3 overflow-hidden rounded-lg border border-[#CBE0F5] bg-white">
            <table className="w-full text-left text-[11px]">
              <thead className="bg-[#EAF2FA] text-[#0F2744]">
                <tr>
                  <th className="px-2.5 py-2 font-bold">Medicine &amp; Generic</th>
                  <th className="px-2.5 py-2 font-bold">Dosage</th>
                  <th className="px-2.5 py-2 font-bold">Frequency</th>
                  <th className="px-2.5 py-2 font-bold">Timing</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D7E4F2]">
                <tr>
                  <td className="px-2.5 py-2">
                    <div className="font-bold text-[#0F2744]">Paracet Demo 500</div>
                    <div className="text-[10px] text-[#445B78]">
                      Acetaminophen • 500 mg • Tablet
                    </div>
                  </td>
                  <td className="px-2.5 py-2 font-medium text-[#0F2744]">1 tablet</td>
                  <td className="px-2.5 py-2 text-[#0F2744]">Twice daily • 5 days</td>
                  <td className="px-2.5 py-2">
                    <span className="rounded bg-[#EAF7F5] px-1.5 py-0.5 font-semibold text-[#0F766E]">
                      After food
                    </span>
                  </td>
                </tr>
                <tr>
                  <td className="px-2.5 py-2">
                    <div className="font-bold text-[#0F2744]">Omepra Demo 20</div>
                    <div className="text-[10px] text-[#445B78]">
                      Omeprazole • 20 mg • Capsule
                    </div>
                  </td>
                  <td className="px-2.5 py-2 font-medium text-[#0F2744]">1 capsule</td>
                  <td className="px-2.5 py-2 text-[#0F2744]">Once daily • 14 days</td>
                  <td className="px-2.5 py-2">
                    <span className="rounded bg-[#EAF7F5] px-1.5 py-0.5 font-semibold text-[#0F766E]">
                      Before food
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="mt-3 flex items-center justify-between text-[11px] text-[#445B78]">
            <span className="inline-flex items-center gap-1.5 font-medium text-[#0F766E]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Manually approved by doctor • Print &amp; PDF ready
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-[#0F2744]">
              <QrCode className="h-3.5 w-3.5 text-[#0D9488]" />
              QR Verified
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

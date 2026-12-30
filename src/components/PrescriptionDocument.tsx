'use client';

import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { AlertTriangle, CheckCircle2, ShieldCheck } from 'lucide-react';
import type { HospitalProfile, Prescription } from '@/types/mediscript';
import { buildPrescriptionQrPayload, formatClinicalDateTime } from '@/lib/formatters';
import { DoctorSignatureSvg, HospitalLogoMark } from './BrandMark';

interface PrescriptionDocumentProps {
  prescription: Prescription;
  hospital: HospitalProfile;
  compact?: boolean;
}

export function PrescriptionDocument({
  prescription,
  hospital,
  compact = false,
}: PrescriptionDocumentProps) {
  const qrValue = buildPrescriptionQrPayload(prescription);
  const hasAllergies = prescription.patientAllergies.length > 0;

  return (
    <article
      className={`print-sheet mx-auto w-full rounded-2xl border border-[#CBE0F5] bg-white text-[#0F2744] shadow-sm ${
        compact ? 'p-5 text-xs' : 'max-w-[880px] p-6 sm:p-8 text-sm'
      }`}
    >
      {/* Top Clinical Letterhead */}
      <header className="flex flex-col justify-between gap-4 border-b-2 border-[#0F2744] pb-5 sm:flex-row sm:items-start">
        <div className="flex items-start gap-3.5">
          <HospitalLogoMark className={compact ? 'h-10 w-10 shrink-0' : 'h-14 w-14 shrink-0'} />
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2
                className={`font-bold tracking-tight text-[#0F2744] ${
                  compact ? 'text-base' : 'text-xl'
                }`}
              >
                {hospital.name}
              </h2>
              <span className="rounded bg-[#EAF2FA] px-2 py-0.5 text-[10px] font-semibold text-[#0F766E] border border-[#CBE0F5]">
                DEMO CLINIC
              </span>
            </div>
            <p className="mt-0.5 text-xs font-medium text-[#445B78]">{hospital.subtitle}</p>
            <p className="mt-1 text-[11px] text-[#567190]">{hospital.address}</p>
            <p className="text-[11px] text-[#567190]">
              Tel: {hospital.phone} • {hospital.licenseLabel}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] px-3.5 py-2.5 sm:text-right">
          <p className="text-[11px] font-semibold text-[#445B78]">PRESCRIPTION ID</p>
          <p className="font-mono text-sm font-bold text-[#0F2744]">{prescription.id}</p>
          <p className="mt-1 text-[11px] text-[#445B78]">
            Date: <span className="font-medium text-[#0F2744]">{formatClinicalDateTime(prescription.createdAt)}</span>
          </p>
        </div>
      </header>

      {/* Prescribing Doctor & Approval Row */}
      <div className="mt-4 flex flex-col justify-between gap-3 rounded-xl border border-[#D7E4F2] bg-[#F4F8FC] px-4 py-3 sm:flex-row sm:items-center">
        <div>
          <p className="text-[11px] font-semibold text-[#445B78]">PRESCRIBING PHYSICIAN</p>
          <p className="text-sm font-bold text-[#0F2744]">
            {prescription.doctorName}{' '}
            <span className="font-normal text-[#445B78]">({prescription.doctorQualifications})</span>
          </p>
          <p className="text-xs text-[#445B78]">
            {prescription.doctorSpecialty} •{' '}
            <span className="font-mono font-medium text-[#0F2744]">
              Reg. No: {prescription.doctorRegNo}
            </span>
          </p>
        </div>

        <div>
          {prescription.approvedByDoctor ? (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-teal-200 bg-[#EAF7F5] px-3 py-1 text-xs font-semibold text-[#0F766E]">
              <CheckCircle2 className="h-3.5 w-3.5" />
              Manually Approved by Doctor
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
              Pending Doctor Review
            </span>
          )}
        </div>
      </div>

      {/* Patient Details Grid */}
      <section className="mt-4 rounded-xl border border-[#D7E4F2] p-4">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div>
            <p className="text-[11px] font-semibold text-[#445B78]">PATIENT NAME</p>
            <p className="mt-0.5 font-bold text-[#0F2744]">{prescription.patientName}</p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#445B78]">PATIENT ID</p>
            <p className="mt-0.5 font-mono font-semibold text-[#0F2744]">
              {prescription.patientId}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#445B78]">AGE / GENDER</p>
            <p className="mt-0.5 font-medium text-[#0F2744]">
              {prescription.patientAge} yrs / {prescription.patientGender}
            </p>
          </div>
          <div>
            <p className="text-[11px] font-semibold text-[#445B78]">CONTACT</p>
            <p className="mt-0.5 font-medium text-[#0F2744]">{prescription.patientContact}</p>
          </div>
        </div>

        <div
          className={`mt-3 flex flex-wrap items-center gap-2 rounded-lg px-3 py-2 text-xs ${
            hasAllergies
              ? 'border border-rose-200 bg-rose-50 text-rose-900'
              : 'border border-[#D7E4F2] bg-[#F8FBFF] text-[#445B78]'
          }`}
        >
          {hasAllergies ? (
            <>
              <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-rose-600" />
              <span className="font-semibold">Known Allergies:</span>
              <span className="font-bold">{prescription.patientAllergies.join(', ')}</span>
            </>
          ) : (
            <>
              <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#0D9488]" />
              <span>Known Allergies: None documented in patient record</span>
            </>
          )}
        </div>
      </section>

      {/* Clinical Diagnosis & Symptoms */}
      <section className="mt-4 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] p-3.5">
          <p className="text-[11px] font-semibold text-[#445B78]">CLINICAL DIAGNOSIS</p>
          <p className="mt-1 font-bold text-[#0F2744]">
            {prescription.diagnosis || 'Pending diagnosis entry'}
          </p>
        </div>
        <div className="rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] p-3.5">
          <p className="text-[11px] font-semibold text-[#445B78]">PRESENTING SYMPTOMS</p>
          <p className="mt-1 text-[#0F2744]">
            {prescription.symptoms || 'Not recorded'}
          </p>
        </div>
      </section>

      {/* Structured Medications Table */}
      <section className="mt-5">
        <div className="mb-2 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#0F2744] font-serif text-sm font-bold text-[#5EEAD4]">
              ℞
            </span>
            <h3 className="text-sm font-bold text-[#0F2744]">
              Prescribed Medications ({prescription.medicines.length})
            </h3>
          </div>
          <span className="text-[11px] font-medium text-[#445B78]">
            Demo Formulary • Standardized Schedule
          </span>
        </div>

        {prescription.medicines.length === 0 ? (
          <div className="rounded-xl border border-dashed border-[#CBE0F5] bg-[#F8FBFF] px-4 py-8 text-center text-xs text-[#445B78]">
            Medicines added in the builder will appear here in structured format.
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#CBE0F5]">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[#CBE0F5] bg-[#EAF2FA] text-[11px] font-bold text-[#0F2744]">
                  <th className="px-2.5 py-2.5 w-7">#</th>
                  <th className="px-2.5 py-2.5">Medicine &amp; Generic Name</th>
                  <th className="px-2.5 py-2.5">Dosage</th>
                  <th className="px-2.5 py-2.5">Frequency</th>
                  <th className="px-2.5 py-2.5">Duration</th>
                  <th className="px-2.5 py-2.5">Food Timing</th>
                  <th className="px-2.5 py-2.5">Qty</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D7E4F2]">
                {prescription.medicines.map((item, idx) => (
                  <React.Fragment key={item.lineId}>
                    <tr className="avoid-break bg-white align-top">
                      <td className="px-2.5 py-2.5 font-mono text-xs font-semibold text-[#445B78]">
                        {idx + 1}
                      </td>
                      <td className="px-2.5 py-2.5 min-w-[160px]">
                        <p className="font-bold text-[#0F2744]">{item.medicineName}</p>
                        <p className="text-[11px] text-[#445B78]">
                          {item.genericName} • <span className="font-mono">{item.strength}</span> •{' '}
                          {item.dosageForm}
                        </p>
                        {item.instructions && (
                          <p className="mt-1 rounded bg-[#F4F8FC] px-2 py-1 text-[11px] text-[#334B68]">
                            <span className="font-semibold text-[#0F2744]">Instructions:</span>{' '}
                            {item.instructions}
                          </p>
                        )}
                      </td>
                      <td className="px-2.5 py-2.5 font-semibold text-[#0F2744]">
                        {item.dosage}
                      </td>
                      <td className="px-2.5 py-2.5 font-medium text-[#0F2744]">
                        {item.frequency}
                      </td>
                      <td className="px-2.5 py-2.5 font-medium text-[#0F2744]">
                        {item.duration}
                      </td>
                      <td className="px-2.5 py-2.5">
                        <span className="inline-block rounded-md border border-[#CBE0F5] bg-[#EAF7F5] px-2 py-0.5 text-[11px] font-semibold text-[#0F766E]">
                          {item.foodTiming}
                        </span>
                      </td>
                      <td className="px-2.5 py-2.5 font-mono text-[11px] font-semibold text-[#0F2744]">
                        {item.quantity}
                      </td>
                    </tr>
                  </React.Fragment>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Clinical Advice & Notes */}
      {prescription.clinicalNotes && (
        <section className="avoid-break mt-4 rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] p-3.5">
          <p className="text-[11px] font-semibold text-[#445B78]">
            CLINICAL NOTES &amp; GENERAL INSTRUCTIONS
          </p>
          <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-[#0F2744]">
            {prescription.clinicalNotes}
          </p>
        </section>
      )}

      {/* Signature & Verification QR Footer */}
      <footer className="avoid-break mt-6 flex flex-col justify-between gap-6 border-t border-[#D7E4F2] pt-5 sm:flex-row sm:items-end">
        <div className="flex items-center gap-3.5">
          <div className="rounded-xl border border-[#CBE0F5] bg-white p-2">
            <QRCodeSVG
              value={qrValue}
              size={compact ? 68 : 88}
              bgColor="#FFFFFF"
              fgColor="#0F2744"
              level="M"
            />
          </div>
          <div className="max-w-[260px] text-[11px] leading-relaxed text-[#445B78]">
            <p className="font-bold text-[#0F2744]">Digital Rx Verification QR</p>
            <p>
              Encodes structured prescription ID, patient ID, doctor registration placeholder, and medication summary.
            </p>
            <p className="mt-1 font-mono text-[10px] text-[#0F766E]">
              {prescription.id}
            </p>
          </div>
        </div>

        <div className="sm:text-right">
          <div className="inline-block border-b border-[#0F2744]/40 pb-1">
            <DoctorSignatureSvg className={compact ? 'h-8 w-32 sm:ml-auto' : 'h-10 w-40 sm:ml-auto'} />
          </div>
          <p className="mt-1.5 text-xs font-bold text-[#0F2744]">
            {prescription.doctorName}
          </p>
          <p className="text-[11px] text-[#445B78]">
            {prescription.doctorQualifications} • Reg. {prescription.doctorRegNo}
          </p>
          <p className="mt-0.5 text-[10px] font-medium text-[#0F766E]">
            Doctor Signature Placeholder (Demo)
          </p>
        </div>
      </footer>

      {/* Prototype Attribution Footer */}
      <div className="mt-5 border-t border-dashed border-[#D7E4F2] pt-3 text-center text-[10px] text-[#567190]">
        MediScript by EditoLabs — Clear Prescriptions. Safer Healthcare. • Demonstration Prototype Output Only • Sample medicine &amp; patient data; not valid for real clinical dispensing.
      </div>
    </article>
  );
}

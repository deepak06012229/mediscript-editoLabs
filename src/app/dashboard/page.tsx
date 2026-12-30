'use client';

import React from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  ClipboardList,
  Clock,
  FilePlus2,
  Printer,
  Stethoscope,
  UserPlus,
  Users,
} from 'lucide-react';
import { AppShell } from '@/components/AppShell';
import { useMediScript } from '@/context/MediScriptContext';
import { formatClinicalDate } from '@/lib/formatters';

export default function DoctorDashboardPage() {
  const {
    doctor,
    hospital,
    patients,
    prescriptions,
    appointments,
    getPatientById,
    updateAppointmentStatus,
  } = useMediScript();

  const completedAppointments = appointments.filter(
    (a) => a.status === 'Completed'
  ).length;
  const recentPrescriptions = prescriptions.slice(0, 5);

  return (
    <AppShell
      title="Doctor Dashboard"
      subtitle={`${hospital.name} • Outpatient Consultation Desk`}
      actions={
        <div className="flex items-center gap-2">
          <Link
            href="/patients/register"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBE0F5] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
          >
            <UserPlus className="h-3.5 w-3.5 text-[#0D9488]" />
            <span>Register Patient</span>
          </Link>
          <Link
            href="/prescriptions/new"
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0D9488] px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition hover:bg-[#0F766E]"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            <span>Create Prescription</span>
          </Link>
        </div>
      }
    >
      <div className="mx-auto max-w-7xl space-y-6">
        {/* Doctor Profile & Quick Actions Hero Card */}
        <section className="grid gap-5 lg:grid-cols-12">
          <div className="rounded-2xl border border-[#D7E4F2] bg-white p-6 shadow-xs lg:col-span-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-start">
              <div className="flex items-start gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-[#0F2744] text-lg font-bold text-[#5EEAD4]">
                  AS
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h2 className="text-xl font-bold text-[#0F2744]">
                      {doctor.name}
                    </h2>
                    <span className="rounded-full bg-[#EAF7F5] px-2.5 py-0.5 text-[11px] font-semibold text-[#0F766E]">
                      On Duty (Demo)
                    </span>
                  </div>
                  <p className="mt-0.5 text-sm font-medium text-[#445B78]">
                    {doctor.qualifications} • {doctor.specialty}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#445B78]">
                    <span className="font-mono font-medium text-[#0F2744]">
                      Reg: {doctor.registrationNumber}
                    </span>
                    <span>Hours: {doctor.clinicHours}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-3 border-t border-[#D7E4F2] pt-5">
              <Link
                href="/prescriptions/new"
                className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0F766E]"
              >
                <FilePlus2 className="h-4 w-4" />
                <span>Create Prescription</span>
              </Link>
              <Link
                href="/patients/register"
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBE0F5] bg-[#F4F8FC] px-4 py-2.5 text-sm font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
              >
                <UserPlus className="h-4 w-4 text-[#0D9488]" />
                <span>Register Patient</span>
              </Link>
              <Link
                href="/medicines"
                className="inline-flex items-center gap-2 rounded-xl border border-[#D7E4F2] bg-white px-4 py-2.5 text-sm font-medium text-[#445B78] transition hover:bg-[#F4F8FC] hover:text-[#0F2744]"
              >
                <Stethoscope className="h-4 w-4" />
                <span>Browse Demo Medicines</span>
              </Link>
            </div>
          </div>

          {/* 3 Live KPI Cards */}
          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-5 lg:grid-cols-1 xl:grid-cols-3">
            <div className="flex flex-col justify-between rounded-2xl border border-[#D7E4F2] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#445B78]">
                  Total Patients
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF2FA] text-[#0F2744]">
                  <Users className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-3xl font-extrabold tracking-tight text-[#0F2744]">
                  {patients.length}
                </p>
                <Link
                  href="/patients"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline"
                >
                  <span>View directory</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#D7E4F2] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#445B78]">
                  Prescriptions Generated
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF7F5] text-[#0D9488]">
                  <ClipboardList className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-3xl font-extrabold tracking-tight text-[#0F2744]">
                  {prescriptions.length}
                </p>
                <Link
                  href="/prescriptions"
                  className="mt-1 inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline"
                >
                  <span>Open archive</span>
                  <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-2xl border border-[#D7E4F2] bg-white p-5 shadow-xs">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#445B78]">
                  Today&apos;s Appointments
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EAF2FA] text-[#0F2744]">
                  <CalendarClock className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-3xl font-extrabold tracking-tight text-[#0F2744]">
                  {appointments.length}
                </p>
                <p className="mt-1 text-xs text-[#445B78]">
                  {completedAppointments} completed •{' '}
                  {appointments.length - completedAppointments} active
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Main Split: Today's Appointments + Recent Prescriptions */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Today's Appointments Queue */}
          <div className="rounded-2xl border border-[#D7E4F2] bg-white shadow-xs lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#D7E4F2] px-6 py-4">
              <div>
                <h2 className="text-base font-bold text-[#0F2744]">
                  Today&apos;s Appointments
                </h2>
                <p className="text-xs text-[#445B78]">
                  Select any patient to open the Digital Prescription Builder directly
                </p>
              </div>
              <span className="rounded-full bg-[#EAF2FA] px-3 py-1 text-xs font-semibold text-[#0F2744]">
                {appointments.length} Scheduled
              </span>
            </div>

            <div className="divide-y divide-[#D7E4F2]">
              {appointments.map((apt) => {
                const patient = getPatientById(apt.patientId);
                if (!patient) return null;
                const hasAllergy = patient.allergies.length > 0;

                return (
                  <div
                    key={apt.id}
                    className="flex flex-col justify-between gap-4 px-6 py-4 transition hover:bg-[#F8FBFF] sm:flex-row sm:items-center"
                  >
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-[#0F2744]">
                          <Clock className="h-3.5 w-3.5 text-[#0D9488]" />
                          {apt.time}
                        </span>
                        <span className="text-sm font-bold text-[#0F2744]">
                          {patient.name}
                        </span>
                        <span className="font-mono text-[11px] text-[#445B78]">
                          {patient.id}
                        </span>
                        <span className="rounded bg-[#F4F8FC] px-2 py-0.5 text-[11px] font-medium text-[#445B78] border border-[#D7E4F2]">
                          {patient.age}y / {patient.gender}
                        </span>
                      </div>

                      <p className="text-xs text-[#445B78]">
                        <span className="font-medium text-[#0F2744]">{apt.visitType}:</span>{' '}
                        {apt.reason}
                      </p>

                      {hasAllergy && (
                        <div className="inline-flex items-center gap-1 rounded-md border border-rose-200 bg-rose-50 px-2 py-0.5 text-[11px] font-semibold text-rose-700">
                          <AlertTriangle className="h-3 w-3" />
                          <span>Allergy: {patient.allergies.join(', ')}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {apt.status === 'Completed' ? (
                        <>
                          <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF7F5] px-2.5 py-1 text-[11px] font-semibold text-[#0F766E]">
                            <CheckCircle2 className="h-3 w-3" />
                            Completed
                          </span>
                          {apt.prescriptionId && (
                            <Link
                              href={`/prescriptions/preview?id=${encodeURIComponent(apt.prescriptionId)}`}
                              className="inline-flex items-center gap-1.5 rounded-xl border border-[#CBE0F5] bg-white px-3 py-1.5 text-xs font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
                            >
                              <Printer className="h-3.5 w-3.5 text-[#0D9488]" />
                              <span>View Rx</span>
                            </Link>
                          )}
                        </>
                      ) : (
                        <>
                          <select
                            aria-label={`Appointment status for ${patient.name}`}
                            value={apt.status}
                            onChange={(e) =>
                              updateAppointmentStatus(
                                apt.id,
                                e.target.value as 'Waiting' | 'In Consultation' | 'Completed'
                              )
                            }
                            className="rounded-lg border border-[#D7E4F2] bg-[#F8FBFF] px-2.5 py-1.5 text-xs font-medium text-[#0F2744] outline-none focus:border-[#0D9488]"
                          >
                            <option value="Waiting">Waiting</option>
                            <option value="In Consultation">In Consultation</option>
                            <option value="Completed">Completed</option>
                          </select>
                          <Link
                            href={`/prescriptions/new?patientId=${encodeURIComponent(patient.id)}&appointmentId=${encodeURIComponent(apt.id)}`}
                            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2744] px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-[#193A62]"
                          >
                            <FilePlus2 className="h-3.5 w-3.5 text-[#5EEAD4]" />
                            <span>Write Rx</span>
                          </Link>
                        </>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recent Prescriptions */}
          <div className="rounded-2xl border border-[#D7E4F2] bg-white shadow-xs lg:col-span-5">
            <div className="flex items-center justify-between border-b border-[#D7E4F2] px-6 py-4">
              <div>
                <h2 className="text-base font-bold text-[#0F2744]">
                  Recent Prescriptions
                </h2>
                <p className="text-xs text-[#445B78]">
                  Doctor-approved digital sheets ready to print
                </p>
              </div>
              <Link
                href="/prescriptions"
                className="text-xs font-semibold text-[#0F766E] hover:underline"
              >
                See all
              </Link>
            </div>

            <div className="divide-y divide-[#D7E4F2]">
              {recentPrescriptions.map((rx) => (
                <div
                  key={rx.id}
                  className="flex items-start justify-between gap-3 px-6 py-4 transition hover:bg-[#F8FBFF]"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#0F766E]">
                        {rx.id}
                      </span>
                      <span className="text-xs text-[#567190]">•</span>
                      <span className="text-xs text-[#445B78]">
                        {formatClinicalDate(rx.createdAt)}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-sm font-bold text-[#0F2744]">
                      {rx.patientName}
                    </p>
                    <p className="mt-0.5 truncate text-xs text-[#445B78]">
                      Dx: {rx.diagnosis}
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-[#567190]">
                      {rx.medicines.length}{' '}
                      {rx.medicines.length === 1 ? 'medicine' : 'medicines'} prescribed
                    </p>
                  </div>

                  <Link
                    href={`/prescriptions/preview?id=${encodeURIComponent(rx.id)}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#CBE0F5] bg-white px-3 py-2 text-xs font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
                  >
                    <Printer className="h-3.5 w-3.5 text-[#0D9488]" />
                    <span>Preview</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </AppShell>
  );
}

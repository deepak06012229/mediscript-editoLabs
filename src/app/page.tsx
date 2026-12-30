import React from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  FileCheck2,
  FileText,
  Printer,
  QrCode,
  ShieldCheck,
  Stethoscope,
  UserPlus,
} from 'lucide-react';
import { MediScriptLogo } from '@/components/BrandMark';
import { LandingRxComparison } from '@/components/LandingRxComparison';

const HANDWRITING_PROBLEMS = [
  {
    title: 'Illegible Medicine Names & Strengths',
    detail:
      'Rushed cursive handwriting and look-alike abbreviations often require pharmacists to phone clinics for clarification, delaying patient care.',
  },
  {
    title: 'Incomplete Dosage & Meal Instructions',
    detail:
      'Busy outpatient visits make it easy to omit whether a tablet should be taken before or after meals, or the exact number of days to continue.',
  },
  {
    title: 'Inconsistent Paper Formats Across Clinics',
    detail:
      'Unstandardized paper pads lack uniform columns for generic names, quantity totals, and follow-up guidance.',
  },
  {
    title: 'Allergy Context Separated from Prescribing',
    detail:
      'When known allergies live only in separate paper files, clinicians lack persistent visual reminders right where medications are chosen.',
  },
];

const FEATURE_CARDS = [
  {
    icon: FileText,
    title: 'Structured Prescription Builder',
    description:
      'Select from a sample medicine catalog with brand name, generic name, strength, and dosage form, then specify dosage, frequency, duration, quantity, and food timing.',
  },
  {
    icon: AlertTriangle,
    title: 'Persistent Allergy Visibility',
    description:
      'Patient-reported allergies appear directly inside the prescribing workspace and on the final printed prescription sheet for clear clinical awareness.',
  },
  {
    icon: ClipboardCheck,
    title: 'Mandatory Manual Doctor Approval',
    description:
      'Doctors retain full clinical control—every prescription requires explicit manual review and sign-off before generation, with zero autonomous medical recommendations.',
  },
  {
    icon: Printer,
    title: 'A4 Print & Browser PDF Export',
    description:
      'Clean print stylesheets remove sidebar navigation so hospitals can print crisp prescriptions on clinic stationery or save clean PDFs via the browser print dialog.',
  },
  {
    icon: QrCode,
    title: 'Embedded Verification QR Code',
    description:
      'Each generated prescription includes a scannable QR code encoding the Prescription ID, Patient ID, clinic details, date, and medication summary.',
  },
  {
    icon: ShieldCheck,
    title: 'Self-Contained Prototype Demo',
    description:
      'Runs completely in the browser with fictional patients, sample formulary data, and local state—no external database or authentication server required.',
  },
];

const WORKFLOW_STEPS = [
  {
    step: '01',
    title: 'Select or Register Patient',
    description:
      'Search existing patient profiles or register a walk-in patient in seconds with automatic Patient ID generation and documented allergies.',
  },
  {
    step: '02',
    title: 'Compose Structured Medications',
    description:
      'Record diagnosis, symptoms, and notes, then add one or more medicines with explicit dosage, frequency, duration, quantity, and before/after food timing.',
  },
  {
    step: '03',
    title: 'Manually Review, Approve & Print',
    description:
      'Verify every line item, confirm manual doctor sign-off, and generate a standardized A4 prescription with QR verification ready to print or save as PDF.',
  },
];

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F4F8FC] text-[#0F2744]">
      {/* Top Navigation */}
      <header className="sticky top-0 z-30 border-b border-[#D7E4F2] bg-white/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <Link href="/" className="focus:outline-none">
            <MediScriptLogo />
          </Link>

          <nav className="hidden items-center gap-7 text-sm font-medium text-[#445B78] md:flex">
            <a href="#problem" className="transition hover:text-[#0F2744]">
              Handwritten Challenges
            </a>
            <a href="#solution" className="transition hover:text-[#0F2744]">
              Digital Solution
            </a>
            <a href="#how-it-works" className="transition hover:text-[#0F2744]">
              How It Works
            </a>
            <a href="#safety" className="transition hover:text-[#0F2744]">
              Demo Notice
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50"
            >
              <span>Try Live Demo</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="border-b border-[#D7E4F2] bg-gradient-to-b from-white via-[#F7FAFE] to-[#F4F8FC]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
          <div className="grid items-center gap-10 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#CBE0F5] bg-[#EAF2FA] px-3.5 py-1.5 text-xs font-semibold text-[#0F2744]">
                <Stethoscope className="h-3.5 w-3.5 text-[#0D9488]" />
                <span>MediScript by EditoLabs • Clear Prescriptions. Safer Healthcare.</span>
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-[#0F2744] sm:text-5xl sm:leading-[1.12]">
                Prescriptions Made Clear. Healthcare Made Smarter.
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#445B78] sm:text-lg">
                Replace ambiguous handwritten clinic slips with structured, readable, and
                print-ready digital prescriptions. Built as an interactive clinical workflow
                demonstration for hospital directors and outpatient physicians.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50"
                >
                  <span>Try Live Demo</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="#solution"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CBE0F5] bg-white px-5 py-3.5 text-sm font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
                >
                  Explore Digital Solution
                </a>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-4 border-t border-[#D7E4F2] pt-6">
                <div>
                  <p className="text-lg font-bold text-[#0F2744]">100% Manual</p>
                  <p className="text-xs text-[#445B78]">Doctor review &amp; approval</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-[#0F2744]">A4 Print Ready</p>
                  <p className="text-xs text-[#445B78]">Clean paper &amp; PDF export</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-[#0F2744]">Zero Setup</p>
                  <p className="text-xs text-[#445B78]">Runs locally in browser</p>
                </div>
              </div>
            </div>

            <div className="md:col-span-6">
              <LandingRxComparison />
            </div>
          </div>
        </div>
      </section>

      {/* Handwritten Prescription Problems Section */}
      <section id="problem" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-[#0F766E]">Why clinics modernize</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2744] sm:text-3xl">
            The everyday friction of handwritten prescriptions
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#445B78]">
            Paper prescription pads were built for speed during consultation, yet they frequently
            create legibility bottlenecks for pharmacists, nursing teams, and patients once the
            visit ends.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {HANDWRITING_PROBLEMS.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-[#D7E4F2] bg-white p-6 transition hover:border-[#B8D0EA]"
            >
              <div className="flex items-start gap-3.5">
                <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-amber-50 text-amber-700 border border-amber-200">
                  <AlertTriangle className="h-4 w-4" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#0F2744]">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#445B78]">
                    {item.detail}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Digital Prescription Solution & Feature Grid */}
      <section
        id="solution"
        className="border-y border-[#D7E4F2] bg-white py-16"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#0F766E]">
                The MediScript Workspace
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2744] sm:text-3xl">
                Standardized digital prescribing built for real outpatient pace
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#445B78]">
                Every field—from generic composition to meal timing—is formatted cleanly so
                clinicians write faster and pharmacies read every instruction unambiguously.
              </p>
            </div>
            <Link
              href="/login"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-[#0F2744] bg-[#0F2744] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#193A62]"
            >
              <UserPlus className="h-4 w-4 text-[#5EEAD4]" />
              <span>Launch Doctor Demo</span>
            </Link>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_CARDS.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex flex-col justify-between rounded-2xl border border-[#D7E4F2] bg-[#F8FBFF] p-6"
                >
                  <div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EAF7F5] text-[#0D9488] border border-teal-200/80">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 text-base font-bold text-[#0F2744]">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#445B78]">
                      {feature.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-sm font-semibold text-[#0F766E]">Three-step clinical flow</p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#0F2744] sm:text-3xl">
            From patient arrival to printed prescription in under a minute
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {WORKFLOW_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-2xl border border-[#D7E4F2] bg-white p-6"
            >
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#0F2744] font-mono text-sm font-bold text-[#5EEAD4]">
                {item.step}
              </span>
              <h3 className="mt-4 text-lg font-bold text-[#0F2744]">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#445B78]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Clinical Responsibility & Prototype Disclaimer */}
      <section id="safety" className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#CBE0F5] bg-[#0F2744] p-7 text-white sm:p-10">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#5EEAD4]">
                <ShieldCheck className="h-4 w-4" />
                <span>Prototype Transparency &amp; Clinical Boundaries</span>
              </div>
              <h2 className="mt-4 text-2xl font-bold tracking-tight sm:text-3xl">
                Designed to support legibility—with clinicians always in control
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-200">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
                  <span>
                    MediScript is a <strong className="text-white">demonstration prototype</strong>{' '}
                    by EditoLabs and is not intended for real clinical diagnosis or dispensing.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
                  <span>
                    The interface does <strong className="text-white">not</strong> generate
                    autonomous medical recommendations; licensed clinicians manually select and
                    approve every prescription.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5EEAD4]" />
                  <span>
                    All patients, doctors, clinic details, and medicine entries are clearly labeled
                    fictional demonstration data stored locally in your browser.
                  </span>
                </li>
              </ul>
            </div>

            <div className="flex flex-col items-start gap-3 lg:col-span-4 lg:items-end">
              <Link
                href="/login"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-6 py-4 text-sm font-semibold text-white shadow-sm transition hover:bg-[#14B8A6] lg:w-auto"
              >
                <FileCheck2 className="h-4 w-4" />
                <span>Try Live Demo</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <p className="text-xs text-slate-300 lg:text-right">
                Prefilled credentials included on the demo sign-in screen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#D7E4F2] bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 py-8 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <MediScriptLogo />
            <span className="hidden text-xs text-[#445B78] sm:inline">
              • Clear Prescriptions. Safer Healthcare.
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-5 text-xs text-[#445B78]">
            <span>Developed by <strong className="text-[#0F2744]">EditoLabs</strong></span>
            <span>•</span>
            <span>Demonstration Prototype (Fictional Data Only)</span>
            <Link href="/login" className="font-semibold text-[#0F766E] hover:underline">
              Open Demo Login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

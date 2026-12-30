'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  Lock,
  Mail,
  RotateCcw,
  ShieldAlert,
  Stethoscope,
} from 'lucide-react';
import { DEMO_CREDENTIALS } from '@/data/demoData';
import { useMediScript } from '@/context/MediScriptContext';
import { MediScriptLogo } from '@/components/BrandMark';

export default function DemoLoginPage() {
  const router = useRouter();
  const { doctor, hospital, isAuthenticated, loginDemo, loginDemoInstant } =
    useMediScript();

  const [email, setEmail] = useState(DEMO_CREDENTIALS.email);
  const [password, setPassword] = useState(DEMO_CREDENTIALS.password);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const result = loginDemo(email, password);
    if (!result.ok) {
      setError(result.error || 'Unable to sign in.');
      return;
    }
    router.push('/dashboard');
  };

  const handleOneClickDemo = () => {
    loginDemoInstant();
    router.push('/dashboard');
  };

  const handleRestoreCredentials = () => {
    setEmail(DEMO_CREDENTIALS.email);
    setPassword(DEMO_CREDENTIALS.password);
    setError('');
  };

  return (
    <div className="min-h-screen bg-[#F4F8FC] text-[#0F2744]">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col justify-between px-4 py-8 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <div className="flex items-center justify-between">
          <Link href="/" className="focus:outline-none">
            <MediScriptLogo />
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-xl border border-[#D7E4F2] bg-white px-3.5 py-2 text-xs font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Overview</span>
          </Link>
        </div>

        {/* Main Split Login Layout */}
        <div className="my-8 grid items-stretch gap-8 md:grid-cols-12">
          {/* Clinic Info Column */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#CBE0F5] bg-[#0F2744] p-7 text-white sm:p-9 md:col-span-6">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-[#5EEAD4]">
                <Stethoscope className="h-3.5 w-3.5" />
                <span>Interactive Doctor Demo Session</span>
              </span>

              <h1 className="mt-5 text-2xl font-bold tracking-tight sm:text-3xl">
                Welcome to MediScript
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-slate-200">
                Clear Prescriptions. Safer Healthcare. Experience the complete outpatient
                prescribing workflow developed by <strong className="text-white">EditoLabs</strong>.
              </p>

              <div className="mt-6 rounded-xl border border-white/15 bg-white/5 p-4">
                <div className="flex items-start gap-3">
                  <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5EEAD4]" />
                  <div>
                    <p className="text-xs font-semibold text-[#5EEAD4]">
                      DEMONSTRATION FACILITY
                    </p>
                    <p className="mt-0.5 text-sm font-bold text-white">{hospital.name}</p>
                    <p className="text-xs text-slate-300">{hospital.subtitle}</p>
                  </div>
                </div>
                <div className="mt-4 border-t border-white/10 pt-3 text-xs text-slate-200">
                  <p>
                    Signed-in clinician profile:{' '}
                    <strong className="text-white">{doctor.name}</strong> ({doctor.qualifications})
                  </p>
                  <p className="mt-0.5 font-mono text-[11px] text-slate-300">
                    Reg. Placeholder: {doctor.registrationNumber}
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-2.5 text-xs text-slate-200 sm:text-sm">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5EEAD4]" />
                  <span>Register new fictional patients with auto-generated Patient IDs</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5EEAD4]" />
                  <span>Build multi-medicine prescriptions with food &amp; dosage timing</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5EEAD4]" />
                  <span>Preview, manually approve, print A4 sheets, or save as PDF</span>
                </li>
              </ul>
            </div>

            <div className="mt-8 rounded-xl border border-amber-300/30 bg-amber-500/10 p-3.5 text-xs text-amber-100">
              <div className="flex items-center gap-1.5 font-semibold text-amber-200">
                <ShieldAlert className="h-4 w-4 shrink-0" />
                <span>Local Prototype Notice</span>
              </div>
              <p className="mt-1 leading-relaxed text-amber-100/90">
                No backend, external API, or authentication server is connected. All credentials
                and patient records exist solely for demonstration in your browser.
              </p>
            </div>
          </div>

          {/* Login Form Column */}
          <div className="flex flex-col justify-center rounded-2xl border border-[#D7E4F2] bg-white p-7 shadow-sm sm:p-10 md:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-xl font-bold text-[#0F2744]">
                  Demo Doctor Sign In
                </h2>
                <p className="mt-1 text-sm text-[#445B78]">
                  Demo credentials are prefilled for immediate presentation.
                </p>
              </div>
              {isAuthenticated && (
                <span className="rounded-full bg-[#EAF7F5] px-3 py-1 text-xs font-semibold text-[#0F766E]">
                  Session Active
                </span>
              )}
            </div>

            <div className="mt-5 rounded-xl border border-[#CBE0F5] bg-[#F4F8FC] p-3.5 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-[#0F2744]">
                  Prefilled Demo Credentials
                </span>
                <button
                  type="button"
                  onClick={handleRestoreCredentials}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#0F766E] hover:underline"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>Reset Fields</span>
                </button>
              </div>
              <p className="mt-1.5 font-mono text-[11px] text-[#334B68]">
                Email: {DEMO_CREDENTIALS.email}
              </p>
              <p className="font-mono text-[11px] text-[#334B68]">
                Pass: {DEMO_CREDENTIALS.password}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="demo-email"
                  className="block text-xs font-semibold text-[#0F2744]"
                >
                  Doctor Email
                </label>
                <div className="relative mt-1.5">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#567190]" />
                  <input
                    id="demo-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] py-2.5 pl-10 pr-4 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white focus:ring-2 focus:ring-[#0D9488]/20"
                    placeholder="doctor@clinic-demo.org"
                    required
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="demo-password"
                  className="block text-xs font-semibold text-[#0F2744]"
                >
                  Demo Password
                </label>
                <div className="relative mt-1.5">
                  <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#567190]" />
                  <input
                    id="demo-password"
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] py-2.5 pl-10 pr-11 text-sm text-[#0F2744] outline-none transition focus:border-[#0D9488] focus:bg-white focus:ring-2 focus:ring-[#0D9488]/20"
                    placeholder="Enter demo password"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#567190] hover:text-[#0F2744]"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
                  {error}
                </div>
              )}

              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50"
              >
                <span>Sign In to Doctor Dashboard</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={handleOneClickDemo}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#CBE0F5] bg-[#F4F8FC] px-5 py-2.5 text-xs font-semibold text-[#0F2744] transition hover:bg-[#EAF2FA]"
              >
                <span>Instant One-Click Demo Entry</span>
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-[#445B78]">
          MediScript by EditoLabs • Demonstration Prototype • No real patient records or backend authentication
        </p>
      </div>
    </div>
  );
}

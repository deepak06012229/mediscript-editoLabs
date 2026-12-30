'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  Activity,
  ClipboardList,
  FilePlus2,
  FlaskConical,
  LayoutDashboard,
  LogOut,
  Menu,
  RotateCcw,
  ShieldAlert,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { useMediScript } from '@/context/MediScriptContext';
import { MediScriptLogo } from './BrandMark';

interface NavItem {
  href: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  matchExact?: boolean;
  accent?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { href: '/dashboard', label: 'Doctor Dashboard', icon: LayoutDashboard, matchExact: true },
  { href: '/prescriptions/new', label: 'New Prescription', icon: FilePlus2, accent: true },
  { href: '/patients', label: 'Patients', icon: Users, matchExact: true },
  { href: '/patients/register', label: 'Register Patient', icon: UserPlus },
  { href: '/prescriptions', label: 'Prescriptions', icon: ClipboardList, matchExact: true },
  { href: '/medicines', label: 'Medicine Catalog', icon: FlaskConical },
];

export function AppShell({
  title,
  subtitle,
  actions,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const {
    isHydrated,
    isAuthenticated,
    doctor,
    hospital,
    logout,
    resetDemoData,
    loginDemoInstant,
  } = useMediScript();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [resetNotice, setResetNotice] = useState(false);

  const handleSignOut = () => {
    logout();
    router.push('/');
  };

  const handleResetDemo = () => {
    resetDemoData();
    setResetNotice(true);
    window.setTimeout(() => setResetNotice(false), 2600);
  };

  if (!isHydrated) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F4F8FC]">
        <div className="flex items-center gap-3 rounded-2xl border border-[#D7E4F2] bg-white px-6 py-4 shadow-xs">
          <Activity className="h-5 w-5 animate-pulse text-[#0D9488]" />
          <span className="text-sm font-medium text-[#0F2744]">
            Loading MediScript clinical workspace...
          </span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#F4F8FC] px-4 py-12">
        <div className="w-full max-w-md rounded-2xl border border-[#D7E4F2] bg-white p-8 shadow-sm">
          <MediScriptLogo />
          <h1 className="mt-6 text-xl font-bold text-[#0F2744]">
            Demo Doctor Session Required
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#445B78]">
            Enter the prefilled demonstration workspace as{' '}
            <span className="font-semibold text-[#0F2744]">{doctor.name}</span> to
            explore patient registration, prescription creation, and A4 printing.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <button
              type="button"
              onClick={loginDemoInstant}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0D9488] px-4 py-3 text-sm font-semibold text-white transition hover:bg-[#0F766E] focus:outline-none focus:ring-2 focus:ring-[#0D9488]/50"
            >
              Continue as {doctor.name} (Demo)
            </button>
            <Link
              href="/login"
              className="inline-flex w-full items-center justify-center rounded-xl border border-[#D7E4F2] bg-[#F4F8FC] px-4 py-2.5 text-sm font-medium text-[#0F2744] transition hover:bg-[#EAF2FA]"
            >
              Open Demo Login Screen
            </Link>
            <Link
              href="/"
              className="text-center text-xs font-medium text-[#445B78] hover:text-[#0F2744]"
            >
              Back to MediScript Landing Page
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const sidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white">
      <div>
        <div className="flex items-center justify-between border-b border-[#D7E4F2] px-5 py-4">
          <Link href="/" className="focus:outline-none">
            <MediScriptLogo />
          </Link>
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="rounded-lg p-1.5 text-[#445B78] hover:bg-[#EAF2FA] md:hidden"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="mx-4 mt-4 rounded-xl border border-[#D7E4F2] bg-[#F4F8FC] p-3">
          <p className="text-[11px] font-semibold tracking-wide text-[#0F766E]">
            ACTIVE DEMO CLINIC
          </p>
          <p className="mt-0.5 text-xs font-bold text-[#0F2744] leading-snug">
            {hospital.name}
          </p>
          <p className="mt-0.5 font-mono text-[11px] text-[#445B78]">
            {hospital.licenseLabel}
          </p>
        </div>

        <nav className="mt-5 space-y-1 px-3" aria-label="Primary Sidebar">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = item.matchExact
              ? pathname === item.href
              : pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`group flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition ${
                  isActive
                    ? 'bg-[#0F2744] text-white shadow-xs'
                    : item.accent
                      ? 'bg-[#EAF7F5] text-[#0F766E] hover:bg-[#D7F0EC]'
                      : 'text-[#334B68] hover:bg-[#EAF2FA] hover:text-[#0F2744]'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 ${
                    isActive
                      ? 'text-[#5EEAD4]'
                      : item.accent
                        ? 'text-[#0D9488]'
                        : 'text-[#567190] group-hover:text-[#0F2744]'
                  }`}
                />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="space-y-3 border-t border-[#D7E4F2] p-4">
        <div className="rounded-xl border border-amber-200 bg-amber-50/80 px-3 py-2.5 text-[11px] leading-relaxed text-amber-900">
          <div className="flex items-center gap-1.5 font-semibold">
            <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-amber-700" />
            <span>Demo Prototype Only</span>
          </div>
          <p className="mt-1 text-amber-800">
            Fictional data stored locally in browser. Doctors manually approve every prescription.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-xl border border-[#D7E4F2] bg-[#F8FBFF] p-2.5">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#0D9488] text-xs font-bold text-white">
            AS
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-bold text-[#0F2744]">{doctor.name}</p>
            <p className="truncate text-[11px] text-[#445B78]">{doctor.specialty}</p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D7E4F2] bg-white px-2.5 py-2 text-xs font-medium text-[#445B78] transition hover:bg-[#EAF2FA] hover:text-[#0F2744]"
            title="Restore initial fictional patients and prescriptions"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Reset Data</span>
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#D7E4F2] bg-white px-2.5 py-2 text-xs font-medium text-[#445B78] transition hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>

        {resetNotice && (
          <p className="text-center text-[11px] font-medium text-[#0F766E]">
            Demo dataset restored.
          </p>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F4F8FC] text-[#0F2744]">
      {/* Desktop Fixed Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-[#D7E4F2] bg-white md:block print:hidden">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 flex md:hidden print:hidden">
          <div
            className="fixed inset-0 bg-[#0F2744]/40 backdrop-blur-[1px]"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="relative z-50 w-72 max-w-[85vw] border-r border-[#D7E4F2] bg-white shadow-xl">
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex min-h-screen flex-col md:pl-64 print:pl-0">
        {/* Top Prototype & Header Bar */}
        <header className="sticky top-0 z-20 border-b border-[#D7E4F2] bg-white print:hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                className="inline-flex items-center justify-center rounded-xl border border-[#D7E4F2] bg-white p-2 text-[#0F2744] hover:bg-[#EAF2FA] md:hidden"
                aria-label="Open navigation menu"
              >
                <Menu className="h-5 w-5" />
              </button>
              <div>
                <h1 className="text-lg font-bold tracking-tight text-[#0F2744] sm:text-xl">
                  {title}
                </h1>
                {subtitle && (
                  <p className="text-xs text-[#445B78] sm:text-sm">{subtitle}</p>
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span className="hidden items-center gap-1.5 rounded-full border border-[#CBE0F5] bg-[#EAF2FA] px-3 py-1 text-xs font-medium text-[#0F2744] sm:inline-flex">
                <span className="h-1.5 w-1.5 rounded-full bg-[#0D9488]" />
                Prototype Demo • Local Browser State
              </span>
              {actions}
            </div>
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 print:p-0">
          {children}
        </main>
      </div>
    </div>
  );
}

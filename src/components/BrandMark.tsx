import React from 'react';

export function MediScriptLogo({
  compact = false,
  dark = false,
}: {
  compact?: boolean;
  dark?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-2.5 select-none">
      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#0F2744] text-white shadow-xs ring-1 ring-[#0D9488]/30">
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M7 4h6.5a4.5 4.5 0 0 1 0 9H7V4Z"
            stroke="#5EEAD4"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 4v16"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M11.5 13 18.5 20"
            stroke="#FFFFFF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
          <path
            d="M18.5 13 11.5 20"
            stroke="#2DD4BF"
            strokeWidth="2.1"
            strokeLinecap="round"
          />
        </svg>
      </div>
      {!compact && (
        <div className="leading-tight">
          <div className="flex items-center gap-1.5">
            <span
              className={`text-[17px] font-bold tracking-tight ${
                dark ? 'text-white' : 'text-[#0F2744]'
              }`}
            >
              MediScript
            </span>
            <span className="rounded-md bg-[#0D9488]/12 px-1.5 py-0.5 text-[10px] font-semibold tracking-wide text-[#0F766E]">
              DEMO
            </span>
          </div>
          <p
            className={`text-[11px] font-medium ${
              dark ? 'text-slate-300' : 'text-[#445B78]'
            }`}
          >
            by EditoLabs
          </p>
        </div>
      )}
    </div>
  );
}

export function HospitalLogoMark({ className = 'h-12 w-12' }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center rounded-xl border border-[#CBE0F5] bg-[#EAF2FA] text-[#0F2744] ${className}`}
      aria-label="Hospital Emblem Placeholder"
    >
      <svg
        width="28"
        height="28"
        viewBox="0 0 32 32"
        fill="none"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="3"
          width="26"
          height="26"
          rx="6"
          stroke="#0F2744"
          strokeWidth="1.75"
          fill="#FFFFFF"
        />
        <path
          d="M16 9v14M9 16h14"
          stroke="#0D9488"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="16" cy="16" r="2.2" fill="#0F2744" />
      </svg>
    </div>
  );
}

export function DoctorSignatureSvg({ className = 'h-10 w-40' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 48"
      fill="none"
      className={className}
      aria-label="Doctor Signature Placeholder"
    >
      <path
        d="M10 34 C 18 14, 29 10, 32 31 C 34 22, 43 18, 46 28 C 50 18, 59 17, 62 29 C 69 27, 74 14, 79 26 C 84 35, 92 15, 102 24 C 110 31, 118 20, 128 24 C 138 27, 152 21, 168 23"
        stroke="#0F2744"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 39 C 56 36, 110 34, 162 36"
        stroke="#0D9488"
        strokeWidth="1.25"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

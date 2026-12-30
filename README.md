# MediScript — Clear Prescriptions. Safer Healthcare.

Interactive healthcare SaaS frontend demonstration developed by **EditoLabs**, showing how outpatient clinics can replace handwritten prescription pads with structured, readable, manually approved, and print-ready digital prescriptions.

[**View the live demo**](https://deepak06012229.github.io/mediscript-editoLabs/) · [**View the source**](https://github.com/deepak06012229/mediscript-editoLabs)

![MediScript landing page and interactive prescription comparison preview](assets/mediscript-preview.png)

> **Demonstration Prototype Notice:** MediScript is a frontend prototype using fictional doctor, hospital, patient, and sample medicine data stored locally in your browser. It does not provide autonomous medical recommendations, does not guarantee prevention of medical errors, and requires manual clinician review and sign-off for every generated prescription.

## What it does

- **Landing Page & Handwritten vs. Digital Comparison:** Interactive switcher contrasting ambiguous handwritten prescription slips with structured MediScript digital prescription output.
- **Prefilled Demo Login:** Simulated client-side clinician sign-in (`dr.ananya.sharma@stjude-demo.org` / `MediScriptDemo2026`) with one-click demo entry and zero backend dependency.
- **Doctor Dashboard:** Live clinical workspace tracking Dr. Ananya Sharma's profile, reactive totals for registered patients and generated prescriptions, today's outpatient appointment queue, and recent prescriptions.
- **Patient Registration & Directory:** Working patient intake form with automatic `MS-PT-XXXX` ID generation, interactive allergy tags, and search/filtering across 10+ fictional demonstration patients.
- **Digital Prescription Builder:** Two-column prescribing workbench with patient lookup, inline quick registration, allergy banners, diagnosis/symptoms/clinical notes, a searchable 15-item sample medicine formulary, structured dosage/frequency/duration/quantity/food-timing fields, multi-medicine editing & reordering, live sheet preview, and mandatory manual doctor approval.
- **A4 Prescription Preview, Print & PDF Export:** Clean clinical letterhead with hospital emblem placeholder, physician registration placeholder, structured medication table, digital signature placeholder, scannable verification QR code (`qrcode.react`), and `@media print` styling for physical printing or browser "Save as PDF".

## How it is made

MediScript is built with **Next.js (App Router)**, **React 19**, **TypeScript**, and **Tailwind CSS v4**. Client-side application state (session status, patient registry, appointment statuses, and generated prescriptions) is synchronized via React's `useSyncExternalStore` backed by `localStorage`, seeded from local JSON demonstration datasets under `src/data/*.demo.json` with a one-click reset control in the sidebar.

Prescription sheets are rendered through a single shared `PrescriptionDocument` component (`src/components/PrescriptionDocument.tsx`) used in both the live builder preview and the standalone `/prescriptions/preview` view. Scannable verification QR codes are rendered inline as crisp vector SVGs via `qrcode.react`, and custom `@media print` CSS isolates the A4 prescription document from navigation chrome when printing or exporting PDFs via the browser print dialog.

For GitHub Pages deployment, `next.config.ts` supports conditional static export (`GITHUB_PAGES=true` with `output: "export"`, `trailingSlash: true`, and `basePath` configuration) while preserving standard `next build` and `next dev` behavior locally.

## Run locally

Requires **Node.js 20+** and **npm 10+**.

```bash
npm install
npm run dev
```

Then visit `http://localhost:3000`.

To run a production build locally:

```bash
npm run build
npm run start
```

### Runtime & network notes

- Runs 100% client-side in the browser after initial load; requires no database, backend server, or external API keys.
- Fonts (`Plus Jakarta Sans` and `IBM Plex Mono`) are bundled at build time via `next/font/google` (network access to Google Fonts is needed during `npm run build`).

## Project structure

```text
mediscript-editoLabs/
├── .github/workflows/deploy-pages.yml   # GitHub Actions static export & Pages deployment
├── assets/mediscript-preview.png        # Screenshot captured from running application
├── src/
│   ├── app/
│   │   ├── page.tsx                     # MediScript landing page
│   │   ├── login/page.tsx               # Prefilled demo doctor login
│   │   ├── dashboard/page.tsx           # Doctor dashboard & appointment queue
│   │   ├── patients/page.tsx            # Patient directory
│   │   ├── patients/register/page.tsx   # Patient registration with auto ID
│   │   ├── prescriptions/page.tsx       # Prescriptions archive
│   │   ├── prescriptions/new/page.tsx   # Interactive digital prescription builder
│   │   ├── prescriptions/preview/       # A4 print & browser PDF preview
│   │   └── medicines/page.tsx           # 15-item sample medicine catalog (demo data)
│   ├── components/
│   │   ├── AppShell.tsx                 # Responsive clinical sidebar & header shell
│   │   ├── BrandMark.tsx                # MediScript, hospital & signature SVG marks
│   │   ├── LandingRxComparison.tsx      # Handwritten vs. digital Rx comparison
│   │   ├── PatientRegistrationForm.tsx  # Reusable patient intake form
│   │   └── PrescriptionDocument.tsx     # Shared A4 printable Rx & QR document
│   ├── context/MediScriptContext.tsx    # LocalStorage-backed React state store
│   ├── data/                            # Local fictional demo JSON datasets
│   ├── lib/formatters.ts                # Date formatting & QR payload serialization
│   └── types/mediscript.ts              # Shared TypeScript clinical interfaces
├── next.config.ts
└── package.json
```

## Design and attribution

- Developed as an original product concept demonstration for **MediScript by EditoLabs**.
- Icons by [Lucide React](https://lucide.dev/) and vector QR rendering by [`qrcode.react`](https://github.com/zpao/qrcode.react).
- All clinician, clinic, patient, and medication entries in `src/data/*.demo.json` are fictional demonstration records.
- No open-source license file is currently attached; public viewing and demonstration testing are enabled, while explicit reuse terms have not been granted.

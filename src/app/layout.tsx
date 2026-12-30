import type { Metadata } from 'next';
import { IBM_Plex_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { MediScriptProvider } from '@/context/MediScriptContext';

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  weight: ['400', '500', '600'],
  variable: '--font-ibm-plex-mono',
});

export const metadata: Metadata = {
  title: 'MediScript by EditoLabs — Clear Prescriptions. Safer Healthcare.',
  description:
    'Interactive healthcare SaaS prototype demonstrating how doctors replace handwritten prescriptions with structured, readable, printable digital prescriptions.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${ibmPlexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F4F8FC] text-[#0F2744] antialiased">
        <MediScriptProvider>{children}</MediScriptProvider>
      </body>
    </html>
  );
}

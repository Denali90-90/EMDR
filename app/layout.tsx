import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'EMDR BLS Therapy',
  description: 'Bilateral stimulation tool for EMDR therapy',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-slate-950 text-white antialiased">{children}</body>
    </html>
  );
}

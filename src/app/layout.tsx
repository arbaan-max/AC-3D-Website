import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ARBAAN AC — Next-Gen Luxury Air Conditioning',
  description:
    'Experience silence, purity, and precision. The ARBAAN AC climate system redefines air conditioning with titanium-coated cooling fins, HEPA-13 ionization, and whisper-quiet operation.',
  keywords: [
    'luxury air conditioner',
    'premium AC',
    'silent cooling',
    'HEPA ionization',
    'climate control',
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

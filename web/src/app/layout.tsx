import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'SB Tape Group — Interview Prep',
  description: 'Head of IT, AI & Digital Transformation interview preparation.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

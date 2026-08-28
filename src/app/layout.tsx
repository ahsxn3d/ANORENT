import type { Metadata } from 'next';
import { Manrope, Oswald } from 'next/font/google';
import './globals.css';
import { ClientLayout } from '@/components/ClientLayout';

const manrope = Manrope({
  subsets: ['latin'],
  variable: '--font-body',
});

const oswald = Oswald({
  subsets: ['latin'],
  variable: '--font-display',
});

export const metadata: Metadata = {
  title: 'Brave Gym - Home of Champions',
  description: "Lahore's premier combat sports and hybrid performance training facility.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${manrope.variable} ${oswald.variable} font-body bg-[#0a0b0f] text-white selection:bg-amber-400 selection:text-zinc-950 flex flex-col min-h-screen relative`}>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}

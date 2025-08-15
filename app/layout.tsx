import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import '../globals.css';
import Navigation from './components/Navigation';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Rich Text Editor Demo',
  description: 'A comprehensive rich text editor built with Tiptap, React, and Next.js',
  keywords: ['rich text editor', 'tiptap', 'nextjs', 'react', 'blog editor'],
  authors: [{ name: 'Rich Text Editor Team' }],
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 min-h-screen`}>
        <Navigation />
        <main className="pt-16">
          {children}
        </main>
      </body>
    </html>
  );
}

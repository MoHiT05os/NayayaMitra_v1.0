import type { Metadata, Viewport } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NyayaMitra — AI Legal Assistant for Indian Law',
  description: 'Your AI companion for Indian law — grounded in the Constitution, BNS, and Evidence Act. Get expert legal analysis powered by AI.',
  keywords: ['Indian law', 'legal assistant', 'BNS', 'IPC', 'Evidence Act', 'Constitution of India', 'AI lawyer'],
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 1,
  userScalable: false,
  viewportFit: 'cover',
  interactiveWidget: 'resizes-content',
  themeColor: '#0F0D1A',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="font-body antialiased bg-background text-text-primary">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'NyayaMitra — AI Legal Assistant for Indian Law',
  description: 'Your AI companion for Indian law — grounded in the Constitution, BNS, and Evidence Act. Get expert legal analysis powered by AI.',
  keywords: ['Indian law', 'legal assistant', 'BNS', 'IPC', 'Evidence Act', 'Constitution of India', 'AI lawyer'],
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

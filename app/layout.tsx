import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Profile Manager',
  description: 'Quản lý profile người dùng',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}

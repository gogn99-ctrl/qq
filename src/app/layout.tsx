import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "아이디어 보드",
  description: "아이디어를 자유롭게 기록하고 관리하세요",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full">{children}</body>
    </html>
  );
}

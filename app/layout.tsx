import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HọcAI - Khóa học AI 30 ngày",
  description:
    "Khóa học AI từ cơ bản đến nâng cao trong 30 ngày. Mỗi bài 30 phút gồm video, trắc nghiệm và bài tập thực hành.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body className="min-h-screen bg-slate-50 text-slate-900 antialiased">
        {children}
      </body>
    </html>
  );
}

import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HọcAI - Lộ trình học AI từ cơ bản",
  description:
    "Lộ trình học AI từ cơ bản. 30 bài học đầu tiên, mỗi bài 30 phút - học theo nhịp của bạn. Có video, trắc nghiệm và bài tập thực hành.",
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

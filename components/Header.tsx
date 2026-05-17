import Link from "next/link";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <span className="text-xl">🤖</span>
          <span className="font-bold text-slate-900">HọcAI</span>
          <span className="hidden sm:inline text-xs text-slate-500">
            · Lộ trình AI
          </span>
        </Link>
        <nav className="flex items-center gap-4 text-sm">
          <Link
            href="/"
            className="text-slate-600 hover:text-brand-600"
          >
            Khóa học
          </Link>
          <Link
            href="/about"
            className="text-slate-600 hover:text-brand-600"
          >
            Giới thiệu
          </Link>
        </nav>
      </div>
    </header>
  );
}

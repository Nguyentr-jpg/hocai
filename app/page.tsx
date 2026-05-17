import Header from "@/components/Header";
import CurriculumGrid from "@/components/CurriculumGrid";

export default function HomePage() {
  return (
    <>
      <Header />
      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <section className="text-center mb-8">
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 leading-tight">
            Học AI từ cơ bản,{" "}
            <span className="text-brand-600">theo nhịp của bạn</span>
          </h1>
          <p className="mt-3 text-slate-600 max-w-2xl mx-auto text-sm sm:text-base">
            30 bài học đầu tiên đã sẵn sàng. Mỗi bài 30 phút - học khi nào bạn
            thích, không cần ép phải xong trong 30 ngày. Sẽ có thêm bài mới
            được bổ sung dần.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-xs text-slate-500">
            <span className="bg-white border border-slate-200 px-3 py-1 rounded-full">
              🎥 30 video
            </span>
            <span className="bg-white border border-slate-200 px-3 py-1 rounded-full">
              📝 90 câu trắc nghiệm
            </span>
            <span className="bg-white border border-slate-200 px-3 py-1 rounded-full">
              💻 30 bài thực hành
            </span>
            <span className="bg-white border border-slate-200 px-3 py-1 rounded-full">
              🐢 Học tự do, không đặt deadline
            </span>
          </div>
        </section>
        <CurriculumGrid />
      </main>
      <footer className="py-8 text-center text-xs text-slate-400">
        Built with Next.js · Deploy trên Vercel
      </footer>
    </>
  );
}

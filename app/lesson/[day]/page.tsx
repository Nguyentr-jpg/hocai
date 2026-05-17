import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import VideoPlayer from "@/components/VideoPlayer";
import Quiz from "@/components/Quiz";
import Exercise from "@/components/Exercise";
import LessonContent from "@/components/LessonContent";
import { curriculum } from "@/data/curriculum";

export function generateStaticParams() {
  return curriculum.map((l) => ({ day: String(l.day) }));
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ day: string }>;
}) {
  const { day } = await params;
  const dayNum = Number(day);
  const lesson = curriculum.find((l) => l.day === dayNum);
  if (!lesson) notFound();

  const prev = curriculum.find((l) => l.day === dayNum - 1);
  const next = curriculum.find((l) => l.day === dayNum + 1);

  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 sm:px-6 py-6 sm:py-10">
        <Link
          href="/"
          className="text-sm text-brand-600 hover:underline inline-block mb-3"
        >
          ← Tất cả bài học
        </Link>

        <div className="mb-6">
          <div className="text-xs font-bold text-brand-600 mb-1">
            {lesson.module} · Ngày {lesson.day}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 leading-tight">
            {lesson.title}
          </h1>
          <p className="text-sm text-slate-500 mt-2">
            ⏱ {lesson.duration} phút
          </p>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 mb-6">
          <h2 className="text-sm font-bold text-blue-900 mb-2">
            🎯 Mục tiêu bài học
          </h2>
          <ul className="list-disc list-inside text-sm text-blue-900 space-y-1">
            {lesson.objectives.map((o, i) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
        </div>

        <Section number={1} title="Video minh họa">
          <VideoPlayer day={lesson.day} videoId={lesson.videoId} />
        </Section>

        <Section number={2} title="Nội dung lý thuyết">
          <div className="bg-white border border-slate-200 rounded-xl p-4 sm:p-6">
            <LessonContent markdown={lesson.content} />
          </div>
        </Section>

        <Section number={3} title="Trắc nghiệm kiểm tra">
          <Quiz day={lesson.day} questions={lesson.quiz} />
        </Section>

        <Section number={4} title="Bài tập thực hành">
          <Exercise
            day={lesson.day}
            title={lesson.exercise.title}
            description={lesson.exercise.description}
            hint={lesson.exercise.hint}
            solution={lesson.exercise.solution}
          />
        </Section>

        <nav className="mt-10 flex items-center justify-between border-t border-slate-200 pt-6">
          {prev ? (
            <Link
              href={`/lesson/${prev.day}`}
              className="text-sm text-slate-600 hover:text-brand-600"
            >
              ← Ngày {prev.day}: {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link
              href={`/lesson/${next.day}`}
              className="text-sm text-right text-brand-600 font-medium hover:underline"
            >
              Ngày {next.day}: {next.title} →
            </Link>
          ) : (
            <Link
              href="/"
              className="text-sm text-right text-brand-600 font-medium hover:underline"
            >
              🎉 Hoàn thành khóa học!
            </Link>
          )}
        </nav>
      </main>
    </>
  );
}

function Section({
  number,
  title,
  children,
}: {
  number: number;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mt-8">
      <h2 className="text-lg sm:text-xl font-bold text-slate-900 mb-3 flex items-center gap-2">
        <span className="w-7 h-7 rounded-full bg-brand-600 text-white text-sm flex items-center justify-center">
          {number}
        </span>
        {title}
      </h2>
      {children}
    </section>
  );
}

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { curriculum } from "@/data/curriculum";
import {
  loadProgress,
  lessonCompleted,
  resetProgress,
  type Progress,
} from "@/lib/progress";
import ProgressBar from "./ProgressBar";

export default function CurriculumGrid() {
  const [progress, setProgress] = useState<Progress>({});
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    setMounted(true);
  }, []);

  const completed = curriculum.filter((l) =>
    lessonCompleted(progress[l.day])
  ).length;

  const modules = Array.from(new Set(curriculum.map((l) => l.module)));

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5">
        <ProgressBar value={mounted ? completed : 0} max={curriculum.length} />
        {mounted && completed > 0 && (
          <button
            onClick={() => {
              if (confirm("Bạn chắc chắn muốn xóa toàn bộ tiến độ?")) {
                resetProgress();
                setProgress({});
              }
            }}
            className="mt-3 text-xs text-slate-500 hover:text-red-600 underline"
          >
            Đặt lại tiến độ
          </button>
        )}
      </div>

      {modules.map((mod) => (
        <section key={mod}>
          <h2 className="text-lg font-bold text-slate-900 mb-3">{mod}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {curriculum
              .filter((l) => l.module === mod)
              .map((l) => {
                const lp = progress[l.day];
                const done = mounted && lessonCompleted(lp);
                return (
                  <Link
                    key={l.day}
                    href={`/lesson/${l.day}`}
                    className={`block bg-white rounded-xl border p-4 transition hover:shadow-md hover:-translate-y-0.5 ${
                      done
                        ? "border-green-300 bg-green-50/40"
                        : "border-slate-200"
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-brand-600 bg-brand-50 px-2 py-0.5 rounded">
                        Ngày {l.day}
                      </span>
                      {done && <span className="text-green-600 text-lg">✓</span>}
                    </div>
                    <h3 className="font-semibold text-slate-900 leading-snug mb-1 line-clamp-2">
                      {l.title}
                    </h3>
                    <p className="text-xs text-slate-500">
                      ⏱ {l.duration} phút
                    </p>
                  </Link>
                );
              })}
          </div>
        </section>
      ))}
    </div>
  );
}

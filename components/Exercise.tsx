"use client";

import { useEffect, useState } from "react";
import { loadProgress, updateLesson } from "@/lib/progress";

export default function Exercise({
  day,
  title,
  description,
  hint,
  solution,
}: {
  day: number;
  title: string;
  description: string;
  hint: string;
  solution: string;
}) {
  const [answer, setAnswer] = useState("");
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const p = loadProgress();
    setDone(p[day]?.exerciseDone ?? false);
    const saved = localStorage.getItem(`exercise_${day}`);
    if (saved) setAnswer(saved);
  }, [day]);

  const save = () => {
    localStorage.setItem(`exercise_${day}`, answer);
    alert("Đã lưu bài làm");
  };

  const markDone = () => {
    updateLesson(day, { exerciseDone: true });
    setDone(true);
    setShowSolution(true);
  };

  return (
    <div className="space-y-4">
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4">
        <h3 className="font-bold text-amber-900 mb-1">📝 {title}</h3>
        <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
          {description}
        </p>
      </div>

      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Viết lời giải của bạn ở đây..."
        className="w-full min-h-[160px] p-3 rounded-lg border border-slate-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-200 outline-none font-mono text-sm"
      />

      <div className="flex flex-wrap gap-2">
        <button
          onClick={save}
          className="px-4 py-2 bg-slate-200 hover:bg-slate-300 text-slate-800 rounded-lg text-sm font-medium"
        >
          💾 Lưu bài làm
        </button>
        <button
          onClick={() => setShowHint(!showHint)}
          className="px-4 py-2 bg-yellow-100 hover:bg-yellow-200 text-yellow-900 rounded-lg text-sm font-medium"
        >
          {showHint ? "Ẩn gợi ý" : "💡 Gợi ý"}
        </button>
        {!done ? (
          <button
            onClick={markDone}
            disabled={answer.trim().length < 10}
            className="px-4 py-2 bg-brand-600 hover:bg-brand-700 disabled:bg-slate-300 text-white rounded-lg text-sm font-medium"
          >
            ✓ Hoàn thành & xem đáp án
          </button>
        ) : (
          <span className="px-4 py-2 bg-green-100 text-green-700 rounded-lg text-sm font-medium">
            ✓ Đã hoàn thành
          </span>
        )}
      </div>

      {showHint && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-3 text-sm text-yellow-900 rounded">
          💡 <b>Gợi ý:</b> {hint}
        </div>
      )}

      {(showSolution || done) && (
        <div className="bg-green-50 border border-green-200 rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <h4 className="font-bold text-green-900">✅ Đáp án tham khảo</h4>
            <button
              onClick={() => setShowSolution(!showSolution)}
              className="text-xs text-green-700 underline"
            >
              {showSolution ? "Ẩn" : "Hiện"}
            </button>
          </div>
          {showSolution && (
            <pre className="bg-slate-900 text-slate-100 p-3 rounded text-xs sm:text-sm overflow-x-auto whitespace-pre-wrap">
              {solution}
            </pre>
          )}
        </div>
      )}
    </div>
  );
}

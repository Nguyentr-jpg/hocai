"use client";

import { useEffect, useState } from "react";
import type { QuizQuestion } from "@/data/curriculum";
import { loadProgress, updateLesson } from "@/lib/progress";

export default function Quiz({
  day,
  questions,
}: {
  day: number;
  questions: QuizQuestion[];
}) {
  const [answers, setAnswers] = useState<(number | null)[]>(
    questions.map(() => null)
  );
  const [submitted, setSubmitted] = useState(false);
  const [savedScore, setSavedScore] = useState<number | null>(null);

  useEffect(() => {
    const p = loadProgress();
    setSavedScore(p[day]?.quizScore ?? null);
  }, [day]);

  const score = answers.reduce<number>(
    (s, a, i) => (a === questions[i].answer ? s + 1 : s),
    0
  );

  const submit = () => {
    if (answers.some((a) => a === null)) {
      alert("Vui lòng trả lời tất cả câu hỏi");
      return;
    }
    setSubmitted(true);
    updateLesson(day, { quizScore: score });
    setSavedScore(score);
  };

  const retry = () => {
    setAnswers(questions.map(() => null));
    setSubmitted(false);
  };

  return (
    <div className="space-y-5">
      {savedScore !== null && !submitted && (
        <div className="bg-blue-50 border border-blue-200 text-blue-900 text-sm rounded-lg p-3">
          Điểm gần nhất: <b>{savedScore}/{questions.length}</b>. Bạn có thể làm
          lại để cải thiện.
        </div>
      )}

      {questions.map((q, qi) => {
        const picked = answers[qi];
        const correct = q.answer;
        return (
          <div
            key={qi}
            className="bg-white border border-slate-200 rounded-xl p-4"
          >
            <p className="font-medium mb-3 text-slate-900">
              Câu {qi + 1}. {q.question}
            </p>
            <div className="space-y-2">
              {q.options.map((opt, oi) => {
                const isPicked = picked === oi;
                const isCorrect = oi === correct;
                let cls =
                  "border-slate-300 hover:border-brand-500 hover:bg-brand-50";
                if (submitted) {
                  if (isCorrect)
                    cls = "border-green-500 bg-green-50 text-green-900";
                  else if (isPicked)
                    cls = "border-red-500 bg-red-50 text-red-900";
                  else cls = "border-slate-200 text-slate-600";
                } else if (isPicked) {
                  cls = "border-brand-500 bg-brand-50";
                }
                return (
                  <button
                    key={oi}
                    onClick={() => {
                      if (submitted) return;
                      const next = [...answers];
                      next[qi] = oi;
                      setAnswers(next);
                    }}
                    disabled={submitted}
                    className={`block w-full text-left px-3 py-2 rounded-lg border text-sm transition ${cls}`}
                  >
                    {String.fromCharCode(65 + oi)}. {opt}
                  </button>
                );
              })}
            </div>
            {submitted && (
              <p className="mt-3 text-sm text-slate-600 italic">
                💡 {q.explain}
              </p>
            )}
          </div>
        );
      })}

      {!submitted ? (
        <button
          onClick={submit}
          className="w-full sm:w-auto bg-brand-600 hover:bg-brand-700 text-white font-medium px-5 py-2.5 rounded-lg"
        >
          Nộp bài
        </button>
      ) : (
        <div className="bg-white border-2 border-brand-300 rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-brand-700">
            {score}/{questions.length}
          </p>
          <p className="text-sm text-slate-600 mt-1">
            {score === questions.length
              ? "Xuất sắc! Hoàn hảo 🎉"
              : score >= 2
                ? "Tốt! Bạn đã đạt yêu cầu ✓"
                : "Cần ôn lại - thử lại nhé"}
          </p>
          <button
            onClick={retry}
            className="mt-3 text-sm text-brand-600 underline hover:text-brand-700"
          >
            Làm lại
          </button>
        </div>
      )}
    </div>
  );
}

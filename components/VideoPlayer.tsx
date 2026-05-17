"use client";

import { useEffect, useState } from "react";
import { updateLesson, loadProgress } from "@/lib/progress";

export default function VideoPlayer({
  day,
  videoId,
}: {
  day: number;
  videoId: string;
}) {
  const [watched, setWatched] = useState(false);

  useEffect(() => {
    const p = loadProgress();
    setWatched(p[day]?.videoWatched ?? false);
  }, [day]);

  const mark = () => {
    updateLesson(day, { videoWatched: true });
    setWatched(true);
  };

  return (
    <div className="space-y-3">
      <div className="relative w-full aspect-video bg-black rounded-xl overflow-hidden shadow-lg">
        <iframe
          className="absolute inset-0 w-full h-full"
          src={`https://www.youtube.com/embed/${videoId}`}
          title="Video bài học"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <button
        onClick={mark}
        disabled={watched}
        className={`w-full sm:w-auto px-4 py-2 rounded-lg font-medium text-sm transition ${
          watched
            ? "bg-green-100 text-green-700 cursor-default"
            : "bg-brand-600 text-white hover:bg-brand-700"
        }`}
      >
        {watched ? "✓ Đã xem video" : "Đánh dấu đã xem video"}
      </button>
    </div>
  );
}

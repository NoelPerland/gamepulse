"use client";
import { useEffect, useState } from "react";
import { quizzes, type Mode } from "../quizzes";
import { puzzleKey, readChoices, roundCount } from "../puzzle-day";

const formatter = new Intl.DateTimeFormat("en", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" });
const modes = Object.keys(quizzes) as Mode[];

export default function ArchiveList({ days }: { days: string[] }) {
  const [progress, setProgress] = useState<Record<string, number>>({});
  useEffect(() => {
    function refresh() {
      const current: Record<string, number> = {};
      try {
        for (const day of days) for (const mode of modes) {
          const key = puzzleKey(mode, day);
          current[key] = readChoices(localStorage.getItem(key), mode).length;
        }
      } catch {}
      setProgress(current);
    }
    refresh();
    window.addEventListener("pageshow", refresh);
    window.addEventListener("storage", refresh);
    return () => {
      window.removeEventListener("pageshow", refresh);
      window.removeEventListener("storage", refresh);
    };
  }, [days]);

  return <ol className="archive-list">
    {days.map((day, index) => <li key={day}>
      <h2>{index === 0 ? "Today" : formatter.format(new Date(day))}</h2>
      <div>{modes.map(mode => {
        const { path, title } = quizzes[mode];
        const played = progress[puzzleKey(mode, day)] ?? 0;
        return <a key={mode} href={index === 0 ? path : path + "?day=" + day}>
          <strong>{title}</strong><span>{played === roundCount ? "✓ Complete" : played ? "Resume" : "Play"} <span aria-hidden="true">→</span></span>
        </a>;
      })}</div>
    </li>)}
  </ol>;
}

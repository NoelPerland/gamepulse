"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    const media = matchMedia("(prefers-color-scheme: dark)");
    const sync = () => {
      let saved;
      try { saved = localStorage.getItem("display-theme"); } catch {}
      const mode = saved === "light" || saved === "dark" ? saved : media.matches ? "dark" : "light";
      document.documentElement.dataset.theme = mode;
      setTheme(mode);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const next = theme === "dark" ? "light" : "dark";
  return <button className="theme-choice" type="button" aria-label={`Switch to ${next} mode`} onClick={() => {
    document.documentElement.dataset.theme = next;
    setTheme(next);
    try { localStorage.setItem("display-theme", next); } catch {}
  }}>{next === "light" ? "Light mode" : "Dark mode"}</button>;
}

import { quizzes, type Mode } from "./quizzes";
import ThemeToggle from "./theme-toggle";

export function ArcadeHeader({ mode }: { mode: Mode | "archive" }) {
  return <header className="duel-nav">
    <a className="duel-logo" href="/"><img src="/icon.svg" width="32" height="32" alt="" />Game<span>Pulse</span></a>
    <nav aria-label="Quizzes">{Object.entries(quizzes).map(([id, quiz]) =>
      <a key={id} href={quiz.path} aria-current={id === mode ? "page" : undefined}>{quiz.title}</a>)}<a href="/archive" aria-current={mode === "archive" ? "page" : undefined}>Archive</a></nav>
    <ThemeToggle />
  </header>;
}

export function ArcadeFooter() {
  return <footer className="arcade-footer"><strong>GamePulse Arcade</strong><span>Fresh rounds daily at midnight UTC.</span>
    <a href="https://store.steampowered.com/">Game images and credits from Steam ↗</a></footer>;
}

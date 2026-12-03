import { ArcadeFooter, ArcadeHeader } from "../arcade-shell";
import { puzzleDay, recentDays } from "../puzzle-day";
import ArchiveList from "./archive-list";
import "../duel.css";

export const dynamic = "force-dynamic";
export const metadata = { title: "Quiz archive · GamePulse" };

export default function Archive() {
  return <div className="duel-shell">
    <ArcadeHeader mode="archive" />
    <main className="duel-main">
      <h1>Quiz archive.</h1>
      <p className="duel-intro">Pick a date to play a quiz you missed or finish one you started.</p>
      <ArchiveList days={recentDays(puzzleDay(undefined))} />
    </main>
    <ArcadeFooter />
  </div>;
}

import Duel from "../duel";
import { puzzleDay } from "../puzzle-day";
export const dynamic = "force-dynamic";
export const metadata = { title: "Frame Hunt · GamePulse" };
export default async function Page({ searchParams }: { searchParams: Promise<{ day?: string | string[] }> }) {
  const { day } = await searchParams;
  return <Duel mode="frame" day={puzzleDay(day)} today={puzzleDay(undefined)} />;
}

import Duel from "./duel";
import { puzzleDay } from "./puzzle-day";

export const dynamic = "force-dynamic";

export default async function Home({ searchParams }: { searchParams: Promise<{ day?: string | string[] }> }) {
  const { day } = await searchParams;
  return <Duel mode="duel" day={puzzleDay(day)} today={puzzleDay(undefined)} />;
}

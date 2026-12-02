import Link from "next/link";
import CatalogGrid, { type CatalogGame } from "./catalog-grid";
import snapshot from "./freetogame-snapshot.json";

export const metadata = { title: "Game catalog · GamePulse" };
export const revalidate = 3600;

function readGame(value: unknown): CatalogGame[] {
  if (typeof value !== "object" || value === null) return [];
  const { id, title, thumbnail, genre, platform, freetogame_profile_url: profile } = value as Record<string, unknown>;
  if (typeof id !== "number" || !Number.isSafeInteger(id) ||
      typeof title !== "string" || typeof genre !== "string" || typeof platform !== "string" ||
      typeof thumbnail !== "string" || !/^https:\/\/www\.freetogame\.com\/g\/\d+\/thumbnail\.jpg$/.test(thumbnail) ||
      typeof profile !== "string" || !/^https:\/\/www\.freetogame\.com\/[a-z\d-]+\/?$/.test(profile)) return [];
  return [{ id, title, thumbnail, genre, platform, profile }];
}

async function loadGames() {
  try {
    const response = await fetch("https://www.freetogame.com/api/games?sort-by=popularity", {
      next: { revalidate },
      signal: AbortSignal.timeout(6000),
    });
    if (response.ok) {
      const data: unknown = await response.json();
      const games = Array.isArray(data) ? data.flatMap(readGame) : [];
      if (games.length) return { games, fallback: false };
    }
  } catch {
    // Serve the provider snapshot if its live feed is temporarily unreachable.
  }
  return { games: snapshot.flatMap(readGame), fallback: true };
}

export default async function CatalogPage() {
  const { games, fallback } = await loadGames();
  return (
    <main className="game-catalog">
      <nav className="intro-head" aria-label="GamePulse">
        <Link className="intro-brand" href="/">GamePulse</Link>
        <Link className="intro-action" href="/#workspace">Open telemetry</Link>
      </nav>
      <h1>Free-to-play game catalog</h1>
      <p className="intro-description">Search PC and browser games by title, genre or platform. Listings come from <a href="https://www.freetogame.com/">FreeToGame</a>.</p>
      {fallback && <p className="catalog-notice">The live catalog is unavailable. Showing a saved selection.</p>}
      <CatalogGrid games={games} />
    </main>
  );
}

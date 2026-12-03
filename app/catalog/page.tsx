import SiteHeader from "../site-header";
import { loadFeaturedGames } from "../product-intro";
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
  const [{ games, fallback }, featured] = await Promise.all([loadGames(), loadFeaturedGames()]);
  const featuredTitles = new Set(featured.map(game => game.title.toLowerCase()));
  const aliases = ["lol", "tekken", "gta", "wow"];
  const catalog = [
    ...featured.map((game, index) => ({
      id: -1 - index,
      aliases: aliases[index],
      title: game.title,
      genre: game.genre,
      platform: game.platform,
      thumbnail: `/featured/${game.art}.webp`,
      profile: game.official,
    })),
    ...games.filter(game => !featuredTitles.has(game.title.toLowerCase())),
  ];
  return (
    <>
    <SiteHeader />
    <main className="game-catalog">
      <h1>Game catalog</h1>
      <p className="intro-description">Search featured games and free-to-play listings by title, genre or platform. Additional listings come from <a href="https://www.freetogame.com/">FreeToGame</a>.</p>
      {fallback && <p className="catalog-notice">The live catalog is unavailable. Showing a saved selection.</p>}
      <CatalogGrid games={catalog} />
    </main>
    </>
  );
}

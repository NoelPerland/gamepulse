import Link from "next/link";

const titles = [
  { title: "League of Legends", page: "League_of_Legends", genre: "Team strategy", platform: "PC and Mac", official: "https://www.leagueoflegends.com/en-us/", art: "league" },
  { title: "Tekken 8", page: "Tekken_8", genre: "Fighting", platform: "PC, PlayStation and Xbox", official: "https://en.bandainamcoent.eu/tekken/tekken-8", art: "tekken" },
  { title: "Grand Theft Auto V", page: "Grand_Theft_Auto_V", genre: "Open-world action", platform: "PC, PlayStation and Xbox", official: "https://www.rockstargames.com/gta-v", art: "gta" },
  { title: "World of Warcraft", page: "World_of_Warcraft", genre: "Online role-playing", platform: "PC and Mac", official: "https://worldofwarcraft.blizzard.com/en-us/", art: "wow" },
];

export async function loadFeaturedGames() {
  return Promise.all(titles.map(async game => {
    const article = `https://en.wikipedia.org/wiki/${game.page}`;
    try {
      const response = await fetch(`https://en.wikipedia.org/api/rest_v1/page/summary/${game.page}`, {
        headers: { "User-Agent": "GamePulse/1.0 (https://gamepulse-noel.vercel.app/)" },
        next: { revalidate: 86400 },
        signal: AbortSignal.timeout(4500),
      });
      if (response.ok) {
        const { description } = await response.json();
        if (typeof description === "string" && description.length <= 120) {
          return { ...game, article, description };
        }
      }
    } catch { /* The official game link remains available when the metadata feed is unavailable. */ }
    return { ...game, article, description: "" };
  }));
}

export default async function ProductIntro() {
  const games = await loadFeaturedGames();
  return (
    <section className="product-intro" aria-labelledby="product-title">
      <div className="intro-lead">
        <h1 id="product-title">Games and player analytics.</h1>
        <p>Look up games you know, or explore how player sessions and level clears appear in a telemetry dashboard.</p>
        <div className="intro-links">
          <Link className="intro-action" href="/catalog">Browse game catalog</Link>
          <a className="secondary-action" href="#workspace">Open telemetry demo</a>
        </div>
      </div>
      <div id="featured">
        <h2 className="intro-games-title">Featured games</h2>
        <div className="game-reel">
          {games.map(({ title, genre, official, art, article, description }) => (
            <article className="game-preview" key={title}>
              <img className="game-art" src={`/featured/${art}.webp`} width="624" height="350" alt="" />
              <h3>{title}</h3>
              <p>{genre}</p>
              {description && <a className="game-description" href={article}>{description}</a>}
              <a className="game-site" href={official} aria-label={`Official site for ${title}`}>Official site <span aria-hidden="true">↗</span></a>
            </article>
          ))}
        </div>
        <p className="intro-note">Game details from <a href="https://en.wikipedia.org/">Wikipedia</a>. The telemetry demo uses fictional flight sessions and is independent of these games.</p>
      </div>
    </section>
  );
}

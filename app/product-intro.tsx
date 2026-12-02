import Link from "next/link";

const games = [
  { title: "Sunset Shell Run", slug: "sunset-shell-run", genre: "Platform adventure" },
  { title: "Hearthline 3D", slug: "hearthline-3d", genre: "Frontier strategy" },
  { title: "Neon Invader", slug: "neon-invader", genre: "Arcade shooter" },
];

export default function ProductIntro() {
  return (
    <section className="product-intro" aria-labelledby="product-title">
      <nav className="intro-head" aria-label="GamePulse">
        <a className="intro-brand" href="/">GamePulse</a>
        <div className="intro-links">
          <Link href="/catalog">Game catalog</Link>
          <a className="intro-action" href="#workspace">Open telemetry</a>
        </div>
      </nav>
      <h1 id="product-title">Understand how players play.</h1>
      <p className="intro-description">Track sessions, level clears, and where players get stuck.</p>
      <h2 className="intro-games-title">Games by Noel Perland</h2>
      <div className="game-reel">
        {games.map(({ title, genre, slug }) => (
          <a className="game-preview" key={slug} href={`https://noelperland.github.io/${slug}/`}>
            <img src={`/games/${slug}.webp`} width="960" height="600" alt="" />
            <span className="game-caption">
              <strong>{title}</strong>
              <span>{genre}</span>
            </span>
            <span className="game-play" aria-hidden="true">↗</span>
          </a>
        ))}
      </div>
      <p className="intro-note">
The telemetry console shows synthetic flight sessions.
        {process.env.NEXT_PUBLIC_VERCEL_ENV ? " The hosted console is read-only." : " Live ingestion and configuration need developer keys."}
      </p>
    </section>
  );
}

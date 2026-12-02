const games = [
  { title: "Sunset Shell Run", slug: "sunset-shell-run", genre: "Platform adventure" },
  { title: "Hearthline 3D", slug: "hearthline-3d", genre: "Frontier strategy" },
  { title: "Neon Invader", slug: "neon-invader", genre: "Arcade shooter" },
];

export default function ProductIntro() {
  return (
    <section className="product-intro" aria-labelledby="product-title">
      <div className="intro-head">
        <a className="intro-brand" href="/">GamePulse</a>
        <a className="intro-action" href="#workspace">Open the console <span aria-hidden="true">↓</span></a>
      </div>
      <h1 id="product-title">Where did the run end?</h1>
      <p className="intro-description">Follow player sessions and find where a level gets hard.</p>
      <div className="game-reel" aria-label="Playable games by Noel Perland">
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
        Play these games by Noel Perland. The GamePulse console uses separate, synthetic flight sessions.
        {process.env.NEXT_PUBLIC_VERCEL_ENV ? " The hosted console is read-only." : " Live ingestion and configuration need developer keys."}
      </p>
    </section>
  );
}

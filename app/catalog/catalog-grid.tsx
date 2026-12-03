"use client";

import { useState } from "react";

export type CatalogGame = {
  id: number;
  title: string;
  thumbnail: string;
  genre: string;
  platform: string;
  profile: string;
  aliases?: string;
};

const pageSize = 12;

export default function CatalogGrid({ games }: { games: CatalogGame[] }) {
  const [query, setQuery] = useState("");
  const [limit, setLimit] = useState(pageSize);
  const words = query.toLowerCase().trim().split(/\s+/);
  const matches = games.filter(game => {
    const searchable = `${game.title} ${game.genre} ${game.platform} ${game.aliases ?? ""}`.toLowerCase();
    return words.every(word => searchable.includes(word));
  });

  return (
    <>
      <label className="catalog-search">
        Search games
        <input type="search" value={query} onChange={event => {
          setQuery(event.target.value);
          setLimit(pageSize);
        }} placeholder="Try a title or genre" />
      </label>
      <p className="catalog-count" role="status">{matches.length ? `${matches.length} games` : "No games match your search."}</p>
      <div className="catalog-grid">
        {matches.slice(0, limit).map(game => (
          <a className="catalog-card" key={game.id} href={game.profile}>
            <img src={game.thumbnail} width="365" height="206" alt="" loading="lazy" />
            <div><h2>{game.title}</h2><p>{game.genre} · {game.platform}</p></div>
          </a>
        ))}
      </div>
      {limit < matches.length && <button className="catalog-more" onClick={() => setLimit(limit + pageSize)}>Show more games</button>}
    </>
  );
}

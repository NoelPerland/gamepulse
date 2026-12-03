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
  const [genre, setGenre] = useState("");
  const genres = [...new Set(games.map(game => game.genre))].sort();
  const words = query.toLowerCase().trim().split(/\s+/);
  const matches = games.filter(game => {
    const searchable = `${game.title} ${game.genre} ${game.platform} ${game.aliases ?? ""}`.toLowerCase();
    return (!genre || game.genre === genre) && words.every(word => searchable.includes(word));
  });

  return (
    <>
      <div className="finder-controls"><label className="catalog-search">
        Search games
        <input type="search" value={query} onChange={event => {
          setQuery(event.target.value);
          setLimit(pageSize);
        }} placeholder="Try GTA, Warcraft or a platform" />
      </label>
      <label className="genre-choice">Genre<select value={genre} onChange={event => {
        setGenre(event.target.value);
        setLimit(pageSize);
      }}><option value="">All genres</option>{genres.map(name => <option key={name}>{name}</option>)}</select></label></div>
      <p className="catalog-count" role="status">{matches.length ? `${matches.length} games` : "No games match your search."}</p>
      {!matches.length && <button onClick={() => { setGenre(""); setQuery(""); }}>Clear filters</button>}
      <div className="catalog-grid">
        {matches.slice(0, limit).map(game => (
          <a className="catalog-card" key={game.id} href={game.profile}>
            <img src={game.thumbnail} width="365" height="206" alt="" loading="lazy" />
            <div><h2>{game.title}</h2><p>{game.genre} · {game.platform}</p><strong className="card-link">{game.id < 0 ? "Official site" : "Game details"} ↗</strong></div>
          </a>
        ))}
      </div>
      {limit < matches.length && <button className="catalog-more" onClick={() => setLimit(limit + pageSize)}>Show more games</button>}
    </>
  );
}

"use client";

import { useEffect, useState } from "react";
import games from "./duels.json";
import ThemeToggle from "./theme-toggle";
import "./duel.css";

const total = 5;
const dateFormat = new Intl.DateTimeFormat("en-US", {month:"short",day:"numeric",year:"numeric",timeZone:"UTC"});

function draw(seed: number) {
  const pool = [...games];
  const next = (size: number) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor(seed / 4294967296 * size);
  };
  return Array.from({length: total}, () => {
    const first = pool.splice(next(pool.length), 1)[0];
    const others = pool.filter(game => game.date !== first.date);
    const second = others[next(others.length)];
    pool.splice(pool.indexOf(second), 1);
    return [first, second];
  });
}

export default function Duel({day}: {day:string}) {
  const [practice, setPractice] = useState<number | null>(null);
  const [choices, setChoices] = useState<number[]>([]);
  const [round, setRound] = useState(0);
  const [ready, setReady] = useState(false);
  const [share, setShare] = useState("");
  const key = "gamepulse-duel-v1-" + day;
  useEffect(() => {
    let saved: number[] = [];
    try {
      const value = JSON.parse(localStorage.getItem(key) || "[]");
      if (Array.isArray(value) && value.length <= total && value.every(n => n === 0 || n === 1)) saved = value;
    } catch {}
    setChoices(saved);
    setRound(saved.length);
    setReady(true);
  }, [key]);
  const pairs = draw(practice ?? Date.parse(day) / 86400000);
  const correct = (i: number) => Number(pairs[i][1].date < pairs[i][0].date);
  const score = choices.filter((choice, i) => choice === correct(i)).length;
  const done = round === total;
  const answered = choices[round] !== undefined;
  function choose(side: number) {
    if (!ready || answered) return;
    const updated = [...choices, side];
    setChoices(updated);
    if (practice === null) try {localStorage.setItem(key, JSON.stringify(updated));} catch {}
  }
  async function shareScore() {
    const text = "GamePulse · " + (practice === null ? day : "Practice") + "\n" + choices.map((c,i) => c === correct(i) ? "🟧" : "⬛").join("") + " " + score + "/" + total + "\nhttps://gamepulse-noel.vercel.app";
    try { await navigator.clipboard.writeText(text); setShare("Score copied"); } catch {setShare(text);}
  }
  return <div className="duel-shell"><header className="duel-nav"><a className="duel-logo" href="/">Game<span>Pulse</span></a><ThemeToggle /></header>
    <main className="duel-main">
      <div className="duel-meta"><strong>{practice === null ? "Daily duel" : "Practice duel"}</strong><span>{dateFormat.format(new Date(day))}</span></div>
      <h1>{done ? "Final score." : "Which came first?"}</h1>
      <p className="duel-intro">{done ? "Here’s how your picks played out." : "Pick the game with the earlier Steam store release date."}</p>
      {done ? <section className="result-panel">
        <h2>{score} <small>/ {total}</small></h2>
        <ul>{pairs.map((pair,i) => <li key={i}><strong>{choices[i] === correct(i) ? "✓" : "×"} {pair[correct(i)].title}</strong><span>{dateFormat.format(new Date(pair[correct(i)].date))}</span></li>)}</ul>
        <button onClick={shareScore}>Share score</button> <button onClick={() => {setPractice(Math.floor(Math.random()*4294967296));setChoices([]);setRound(0);setShare("");}}>Play a practice duel</button>
        <p role="status">{share}</p></section> : <>
        <div className="round-bar"><span>Round {round+1} of {total}</span><div aria-hidden="true">{pairs.map((_,i) => <i key={i} className={i === round ? "current" : i < round ? "played" : ""}/>)}</div></div>
        <div className="matchup">{pairs[round].map((game,side) => <button key={game.id} disabled={!ready || answered} onClick={() => choose(side)} className={"duel-card " + (answered && side === correct(round) ? "winner" : "")}>
          <img src={"/duels/"+game.id+".webp"} alt="" /><span className="card-caption"><strong>{game.title}</strong><span>{answered ? dateFormat.format(new Date(game.date)) : "Pick this game"} {answered ? "" : "↗"}</span></span>
        </button>)}<b className="versus" aria-hidden="true">VS</b></div>
        <div className="reveal" aria-live="polite">{answered && <><strong>{choices[round] === correct(round) ? "You got it." : "Close one."} {pairs[round][correct(round)].title} came first.</strong><button onClick={() => setRound(round+1)}>{round === total-1 ? "See score" : "Next duel"} →</button></>}</div>
      </>}
      <footer>Dates and screenshots from Steam store listings. A new daily duel starts at midnight UTC.</footer>
    </main></div>;
}

"use client";

import { useEffect, useRef, useState } from "react";
import games from "./duels.json";
import { ArcadeHeader, ArcadeFooter } from "./arcade-shell";
import { quizzes, type Mode } from "./quizzes";
import "./duel.css";

import { puzzleKey, readChoices, roundCount as total } from "./puzzle-day";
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

function drawQuiz(seed: number, mode: Mode) {
  if (mode === "duel") return draw(seed).map(pair => ({
    games: pair, labels: pair.map(g => g.title), answer: Number(pair[1].date < pair[0].date)
  }));
  const pool = [...games];
  const next = (size: number) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return Math.floor(seed / 4294967296 * size);
  };
  return Array.from({length: total}, () => {
    const target = pool.splice(next(pool.length), 1)[0];
    const label = (game: typeof target) => mode === "frame" ? game.title : game.studio;
    const alternatives = [...new Set(games.map(label))].filter(name => name !== label(target));
    const labels = Array.from({length: 2}, () => alternatives.splice(next(alternatives.length), 1)[0]);
    const answer = next(3);
    labels.splice(answer, 0, label(target));
    return {games: [target], labels, answer};
  });
}

export default function Duel({day, today, mode = "duel"}: {day:string; today:string; mode?: Mode}) {
  const quiz = quizzes[mode];
  const [practice, setPractice] = useState<number | null>(null);
  const [choices, setChoices] = useState<number[]>([]);
  const [round, setRound] = useState(0);
  const [ready, setReady] = useState(false);
  const [share, setShare] = useState("");
  const savedQuiz = useRef({ choices: [] as number[], round: 0 });
  const firstOption = useRef<HTMLButtonElement>(null);
  const nextButton = useRef<HTMLButtonElement>(null);
  const heading = useRef<HTMLHeadingElement>(null);
  const keyboardTarget = useRef<"option" | "next" | "heading" | null>(null);
  const key = puzzleKey(mode, day);
  const archived = day !== today;
  useEffect(() => {
    let saved: number[] = [];
    try {
      saved = readChoices(localStorage.getItem(key), mode);
    } catch {}
    setChoices(saved);
    setRound(saved.length);
    setReady(true);
  }, [key, mode]);
  const pairs = drawQuiz(practice ?? Date.parse(day) / 86400000 + (mode === "frame" ? 179 : mode === "studio" ? 991 : 0), mode);
  const correct = (i: number) => pairs[i].answer;
  const score = choices.filter((choice, i) => choice === correct(i)).length;
  const done = round === total;
  const answered = choices[round] !== undefined;
  useEffect(() => {
    if (keyboardTarget.current === "option") firstOption.current?.focus();
    if (keyboardTarget.current === "next") nextButton.current?.focus();
    if (keyboardTarget.current === "heading") heading.current?.focus();
    keyboardTarget.current = null;
  }, [round, answered, practice]);

  function startPractice() {
    savedQuiz.current = { choices, round };
    keyboardTarget.current = "option";
    setPractice(Math.floor(Math.random() * 4294967296));
    setChoices([]);
    setRound(0);
    setShare("");
  }

  function backToDaily() {
    const saved = savedQuiz.current;
    keyboardTarget.current = saved.round === total || saved.choices[saved.round] !== undefined ? "heading" : "option";
    setPractice(null);
    setChoices(saved.choices);
    setRound(saved.round);
    setShare("");
  }

  function choose(side: number, keyboard: boolean) {
    if (!ready || answered) return;
    if (keyboard) keyboardTarget.current = "next";
    const updated = [...choices, side];
    setChoices(updated);
    if (practice === null) try {localStorage.setItem(key, JSON.stringify(updated));} catch {}
  }
  async function shareScore() {
    const text = "GamePulse · " + quiz.title + " · " + (practice === null ? day : "Practice") + "\n" + choices.map((c,i) => c === correct(i) ? "🟩" : "🟥").join("") + " " + score + "/" + total + "\nhttps://gamepulse-noel.vercel.app" + quiz.path + (practice === null && archived ? "?day=" + day : "");
    try { await navigator.clipboard.writeText(text); setShare("Score copied"); } catch {setShare(text);}
  }
  return <div className="duel-shell"><ArcadeHeader mode={mode} />
    <main className="duel-main">
      <div className="duel-meta"><strong>{practice !== null ? "Practice duel" : archived ? "Archive duel" : "Daily duel"}</strong><span>{dateFormat.format(new Date(day))}</span>{archived && <a href={quiz.path}>Play today</a>}</div>
      <h1 ref={heading} tabIndex={-1}>{done ? "Final score." : quiz.title}</h1>
      <p className="duel-intro">{done ? "Here’s how your picks played out." : quiz.intro}</p>
      {!done && <button className="practice-switch" onClick={practice === null ? startPractice : backToDaily}>{practice === null ? "Play practice" : "Return to saved quiz"}</button>}
      {done ? <section className="result-panel">
        <h2>{score} <small>/ {total}</small></h2>
        <ul>{pairs.map((pair,i) => <li key={i}><strong>{choices[i] === correct(i) ? "✓" : "×"} {pair.labels[correct(i)]}</strong><span>{mode === "duel" ? dateFormat.format(new Date(pair.games[correct(i)].date)) : pair.games[0].title}</span></li>)}</ul>
        <button onClick={shareScore}>Share score</button> <button onClick={startPractice}>Play a practice duel</button>
        {practice !== null && <button onClick={backToDaily}>Return to saved quiz</button>}
        <p role="status">{share}</p>
        <a className="quiz-record-link" href="/archive">See your play record →</a></section> : <>
        <div className="round-bar"><span>Round {round+1} of {total}</span><div aria-hidden="true">{pairs.map((_,i) => <i key={i} className={i === round ? "current" : i < round ? "played" : ""}/>)}</div></div>
        {mode !== "duel" && <div className="clue-image"><img src={"/duels/"+pairs[round].games[0].id+".webp"} alt={mode === "frame" ? "Mystery game screenshot" : ""} />{mode === "studio" && <strong>{pairs[round].games[0].title}</strong>}</div>}
        <div className={mode === "duel" ? "matchup" : "quiz-options"}>{pairs[round].labels.map((label,side) => {
          const right = side === correct(round);
          const picked = side === choices[round];
          const state = answered ? right ? "winner" : picked ? "miss" : "" : "";
          return <button key={label} ref={side === 0 ? firstOption : undefined} disabled={!ready || answered} onClick={event => choose(side, event.detail === 0)} className={(mode === "duel" ? "duel-card " : "option-card ") + state}>
            {mode === "duel" && <img src={"/duels/"+pairs[round].games[side].id+".webp"} alt="" />}
            <span className="card-caption"><strong>{label}</strong>
              {mode === "duel" && <span>{answered ? dateFormat.format(new Date(pairs[round].games[side].date)) : "Pick this game ↗"}</span>}
              {state && <b className="verdict">{right ? picked ? "✓ Correct pick" : "✓ Correct answer" : "✕ Your pick"}</b>}
            </span>
          </button>;
        })}{mode === "duel" && <b className="versus" aria-hidden="true">VS</b>}</div>
        <div className="reveal" aria-live="polite">{answered && <><strong>{choices[round] === correct(round) ? "Correct!" : "Incorrect."} {pairs[round].labels[correct(round)]}{mode === "duel" ? " came first." : mode === "studio" ? " developed this game." : " is the pictured game."}</strong><button ref={nextButton} onClick={event => {
          if (event.detail === 0) keyboardTarget.current = round === total - 1 ? "heading" : "option";
          setRound(round + 1);
        }}>{round === total-1 ? "See score" : "Next round"} →</button></>}</div>
      </>}
    </main><ArcadeFooter /></div>;
}

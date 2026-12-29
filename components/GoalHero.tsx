"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { GOALS } from "@/content/site";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

export default function GoalHero() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % GOALS.length), 6500);
    return () => clearInterval(t);
  }, [paused]);

  const go = (n: number) => setI((n + GOALS.length) % GOALS.length);

  return (
    <section
      className="rf-hero"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-roledescription="carousel"
      aria-label="Life goals"
    >
      {GOALS.map((g, n) => (
        <div key={g.title} className={`rf-hero-slide ${n === i ? "on" : ""}`} style={{ backgroundImage: `url(${g.img})` }} aria-hidden={n !== i} />
      ))}
      <div className="rf-hero-shade" />

      <div className="wrap rf-hero-inner">
        <span className="rf-pill"><i /> AMFI Registered Mutual Fund Distributor</span>
        <h1 key={i} className="rf-hero-title">{GOALS[i].title}</h1>
        <p key={`p${i}`} className="rf-hero-text">{GOALS[i].text}</p>
        <div className="rf-hero-cta">
          <a href="https://shahfs.com/login.php" target="_blank" rel="noopener noreferrer" className="rf-btn rf-btn-red">{GOALS[i].cta} <ArrowRight size={16} /></a>
          <Link href="/contact" className="rf-btn rf-btn-dark">Contact Us</Link>
        </div>

        <div className="rf-hero-ctrl">
          <button type="button" aria-label="Previous goal" onClick={() => go(i - 1)}><ChevronLeft size={18} /></button>
          {GOALS.map((g, n) => (
            <button key={g.title} type="button" aria-label={`Show ${g.title}`} className={`rf-dot ${n === i ? "on" : ""}`} onClick={() => setI(n)} />
          ))}
          <button type="button" aria-label="Next goal" onClick={() => go(i + 1)}><ChevronRight size={18} /></button>
        </div>
      </div>
    </section>
  );
}

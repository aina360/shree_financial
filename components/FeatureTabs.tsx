"use client";

import React from "react";
import { FEATURES, SITE } from "@/content/site";
import { LineChart, RefreshCw, Target, Search } from "lucide-react";

const FEATURE_ICONS: Record<string, React.ReactNode> = {
  "Portfolio Analysis": <LineChart size={26} />,
  "Invest Online": <RefreshCw size={26} />,
  "Goal Tracker": <Target size={26} />,
  Research: <Search size={26} />,
};

export default function FeatureTabs() {
  return (
    <div>
      <div className="rf-feat-row">
        {FEATURES.map((f, idx) => (
          <article key={f.title} className="rf-feat-card">
            <span className="rf-feat-no">0{idx + 1}</span>
            <span className="rf-feat-ic">{FEATURE_ICONS[f.title] ?? <img src={f.icon} alt="" />}</span>
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
      <div className="rf-feat-stores">
        <a href={SITE.playStore} target="_blank" rel="noopener noreferrer"><img src="/img/misc/android-btn.webp" alt="Get it on Google Play" /></a>
        <a href={SITE.appStore} target="_blank" rel="noopener noreferrer"><img src="/img/misc/apple-btn.webp" alt="Download on the App Store" /></a>
      </div>
    </div>
  );
}

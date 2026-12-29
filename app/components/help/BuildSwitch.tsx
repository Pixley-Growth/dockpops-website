"use client";

import { useEffect, useState, type ReactNode } from "react";

/* A topic that differs between the two versions of DockPops shows both, one at a time. Both are
   in the page's HTML (search engines read both); the choice is remembered for the next topic. */

const KEY = "dockpops.help.build";
type Build = "mas" | "complete";
const LABELS: Record<Build, string> = { mas: "Mac App Store version", complete: "Direct download" };

export default function BuildSwitch({ mas, complete }: { mas: ReactNode; complete: ReactNode }) {
  const [build, setBuild] = useState<Build>("mas");
  useEffect(() => {
    const saved = window.localStorage.getItem(KEY);
    if (saved === "mas" || saved === "complete") setBuild(saved);
  }, []);
  const choose = (b: Build) => {
    setBuild(b);
    window.localStorage.setItem(KEY, b);
  };
  return (
    <div>
      <div role="radiogroup" aria-label="Which version of DockPops do you have?" className="mb-8">
        <p className="text-sm text-white/50 mb-2">This topic differs between the two versions. Which one do you have?</p>
        <div className="inline-flex rounded-full border border-white/15 bg-white/[0.04] p-1 text-sm">
          {(Object.keys(LABELS) as Build[]).map((b) => (
            <button
              key={b}
              type="button"
              role="radio"
              aria-checked={build === b}
              onClick={() => choose(b)}
              className={`rounded-full px-4 py-1.5 transition-colors ${build === b ? "bg-white text-black font-semibold" : "text-white/70 hover:text-white"}`}
            >
              {LABELS[b]}
            </button>
          ))}
        </div>
      </div>
      <div hidden={build !== "mas"}>{mas}</div>
      <div hidden={build !== "complete"}>{complete}</div>
    </div>
  );
}

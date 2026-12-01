"use client";

import { useState } from "react";

const tag = "pointer-events-none absolute top-3 rounded-md bg-black/55 px-2 py-1 font-mono text-xs text-white";

export function CompareSlider({
  before,
  after,
  beforeLabel,
  afterLabel,
}: {
  before: React.ReactNode;
  after: React.ReactNode;
  beforeLabel: string;
  afterLabel: string;
}) {
  const [pos, setPos] = useState(50);

  return (
    <div className="relative aspect-[3/2] overflow-hidden rounded-lg border bg-card">
      {before}
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        {after}
      </div>
      <div className="pointer-events-none absolute inset-y-0 w-px bg-white/80" style={{ left: `${pos}%` }}>
        <span className="absolute left-1/2 top-1/2 h-8 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white shadow-sm" />
      </div>
      <span className={`${tag} left-3`}>{beforeLabel}</span>
      <span className={`${tag} right-3`}>{afterLabel}</span>
      <input
        type="range"
        min={0}
        max={100}
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Compare original and compressed"
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}

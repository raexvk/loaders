import React, { useEffect, useMemo } from "react";

interface RandomLoaderProps {
  color?: string;
  size?: number;
  speed?: number;
  gap?: number;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const STYLE_ID = "gridloader-sq-random";

const CSS = `
.gridloader-sq-random-square {
  animation: gridloader-sq-random-blink var(--gl-speed, 1.2s) steps(1, end) infinite both;
  opacity: 0.08;
}
@keyframes gridloader-sq-random-blink {
  0%, 100% { opacity: 0.08; }
  30%, 60% { opacity: 1; }
}`;

export function RandomLoader({
  color = "#ffffff",
  size = 40,
  speed = 1.2,
  gap = 4,
}: RandomLoaderProps) {
  useEffect(() => {
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = CSS;
      document.head.appendChild(style);
    }
  }, []);

  const delays = useMemo(() => {
    const indices = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    return indices.map((order) => (order / 8) * speed * 0.8);
  }, [speed]);

  const sq = (size - gap * 2) / 3;

  return (
    <div
      role="status"
      aria-label="Loading"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(3, ${sq}px)`,
        gridTemplateRows: `repeat(3, ${sq}px)`,
        gap: `${gap}px`,
        width: `${size}px`,
        height: `${size}px`,
        ["--gl-speed" as string]: `${speed}s`,
      }}
    >
      {delays.map((delay, i) => (
        <div
          key={i}
          className="gridloader-sq-random-square"
          style={{
            backgroundColor: color,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}

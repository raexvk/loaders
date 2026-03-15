import React, { useEffect } from "react";

interface CascadeLoaderProps {
  color?: string;
  size?: number;
  speed?: number;
  gap?: number;
}

const DELAYS = [0, 1, 2, 3, 4, 5, 6, 7, 8];
const STYLE_ID = "gridloader-sq-cascade";

const CSS = `
.gridloader-sq-cascade-square {
  animation: gridloader-sq-cascade-blink var(--gl-speed, 1.2s) steps(1, end) infinite both;
  opacity: 0.08;
}
@keyframes gridloader-sq-cascade-blink {
  0%, 100% { opacity: 0.08; }
  30%, 60% { opacity: 1; }
}`;

export function CascadeLoader({
  color = "#ffffff",
  size = 40,
  speed = 1.2,
  gap = 4,
}: CascadeLoaderProps) {
  useEffect(() => {
    if (!document.getElementById(STYLE_ID)) {
      const style = document.createElement("style");
      style.id = STYLE_ID;
      style.textContent = CSS;
      document.head.appendChild(style);
    }
  }, []);

  const sq = (size - gap * 2) / 3;
  const maxOrder = Math.max(...DELAYS);
  const delays = DELAYS.map((o) => (o / maxOrder) * speed * 0.8);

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
          className="gridloader-sq-cascade-square"
          style={{
            backgroundColor: color,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}

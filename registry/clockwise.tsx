import React, { useEffect } from "react";

interface ClockwiseLoaderProps {
  color?: string;
  size?: number;
  speed?: number;
  gap?: number;
}

const DELAYS = [0, 1, 2, 7, 0, 3, 6, 5, 4];
const STYLE_ID = "gridloader-sq-clockwise";

const CSS = `
.gridloader-sq-clockwise-square {
  animation: gridloader-sq-clockwise-trail var(--gl-speed, 1.2s) steps(1, end) infinite both;
  opacity: 0.08;
}
@keyframes gridloader-sq-clockwise-trail {
  0%, 100% { opacity: 0.08; }
  20%, 70% { opacity: 1; }
  75% { opacity: 0.4; }
  85% { opacity: 0.15; }
}`;

export function ClockwiseLoader({
  color = "#ffffff",
  size = 40,
  speed = 1.2,
  gap = 4,
}: ClockwiseLoaderProps) {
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
          className="gridloader-sq-clockwise-square"
          style={{
            backgroundColor: color,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}

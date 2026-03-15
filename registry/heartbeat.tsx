import React, { useEffect } from "react";

interface HeartbeatLoaderProps {
  color?: string;
  size?: number;
  speed?: number;
  gap?: number;
}

const DELAYS = [2, 1, 2, 1, 0, 1, 2, 1, 2];
const STYLE_ID = "gridloader-sq-heartbeat";

const CSS = `
.gridloader-sq-heartbeat-square {
  animation: gridloader-sq-heartbeat-doubleblink var(--gl-speed, 1.2s) steps(1, end) infinite both;
  opacity: 0.08;
}
@keyframes gridloader-sq-heartbeat-doubleblink {
  0%, 100% { opacity: 0.08; }
  20%, 30% { opacity: 1; }
  35%, 45% { opacity: 0.08; }
  50%, 60% { opacity: 1; }
}`;

export function HeartbeatLoader({
  color = "#ffffff",
  size = 40,
  speed = 1.2,
  gap = 4,
}: HeartbeatLoaderProps) {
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
          className="gridloader-sq-heartbeat-square"
          style={{
            backgroundColor: color,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}

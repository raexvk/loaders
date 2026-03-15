import React, { useMemo } from "react";
import { getDelays } from "./sequences";
import type { GridLoaderProps } from "./types";
import "./GridLoader.css";

export function GridLoader({
  variant = "spiral",
  color = "#ffffff",
  size = 40,
  speed = 1.2,
  gap = 4,
}: GridLoaderProps) {
  const delays = useMemo(() => getDelays(variant, speed), [variant, speed]);
  const squareSize = (size - gap * 2) / 3;

  return (
    <div
      className="gridloader"
      role="status"
      aria-label="Loading"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(3, ${squareSize}px)`,
        gridTemplateRows: `repeat(3, ${squareSize}px)`,
        gap: `${gap}px`,
        width: `${size}px`,
        height: `${size}px`,
      }}
    >
      {delays.map((delay, i) => (
        <div
          key={i}
          className={`gridloader-square gridloader-${variant}`}
          style={{
            backgroundColor: color,
            borderRadius: 0,
            animationDuration: `${speed}s`,
            animationDelay: `${delay}s`,
          }}
        />
      ))}
    </div>
  );
}

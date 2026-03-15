import React from "react";
import { GridLoader } from "./GridLoader";
import type { Variant } from "./types";

const ALL_VARIANTS: Variant[] = [
  "spiral",
  "wave",
  "pulse",
  "cascade",
  "snake",
  "rain",
  "heartbeat",
  "clockwise",
  "checkerboard",
  "random",
];

export interface GridLoaderShowcaseProps {
  /** Square color (default: "#ffffff") */
  color?: string;
  /** Size of each loader in px (default: 40) */
  loaderSize?: number;
  /** Animation duration in seconds (default: 1.2) */
  speed?: number;
  /** Gap between squares in px (default: 4) */
  gap?: number;
  /** Number of columns in the showcase grid (default: 5) */
  columns?: number;
  /** Show variant name labels below each loader (default: true) */
  showLabels?: boolean;
  /** Callback when a variant card is clicked */
  onVariantClick?: (variant: Variant) => void;
  /** Additional CSS class name for the outer container */
  className?: string;
  /** Additional inline styles for the outer container */
  style?: React.CSSProperties;
}

export function GridLoaderShowcase({
  color = "#ffffff",
  loaderSize = 40,
  speed = 1.2,
  gap = 4,
  columns = 5,
  showLabels = true,
  onVariantClick,
  className,
  style,
}: GridLoaderShowcaseProps) {
  return (
    <div
      className={className}
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(${columns}, 1fr)`,
        gap: "24px",
        ...style,
      }}
    >
      {ALL_VARIANTS.map((variant) => (
        <div
          key={variant}
          onClick={() => onVariantClick?.(variant)}
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "12px",
            padding: "20px",
            cursor: onVariantClick ? "pointer" : "default",
            borderRadius: "8px",
            transition: "background-color 0.15s",
          }}
          onMouseEnter={(e) => {
            if (onVariantClick) {
              e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.06)";
            }
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = "transparent";
          }}
        >
          <GridLoader
            variant={variant}
            color={color}
            size={loaderSize}
            speed={speed}
            gap={gap}
          />
          {showLabels && (
            <span
              style={{
                fontSize: "12px",
                fontFamily: "monospace",
                color: color,
                opacity: 0.6,
                textTransform: "lowercase",
                letterSpacing: "0.05em",
              }}
            >
              {variant}
            </span>
          )}
        </div>
      ))}
    </div>
  );
}

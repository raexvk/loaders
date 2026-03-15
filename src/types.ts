export type Variant =
  | "spiral"
  | "wave"
  | "pulse"
  | "cascade"
  | "snake"
  | "rain"
  | "heartbeat"
  | "clockwise"
  | "checkerboard"
  | "random";

export interface GridLoaderProps {
  /** Animation pattern (default: "spiral") */
  variant?: Variant;
  /** Square color (default: "#ffffff") */
  color?: string;
  /** Overall size in px (default: 40) */
  size?: number;
  /** Animation duration in seconds (default: 1.2) */
  speed?: number;
  /** Gap between squares in px (default: 2) */
  gap?: number;
}

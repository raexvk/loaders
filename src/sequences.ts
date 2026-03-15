import type { Variant } from "./types";

/**
 * Grid positions:
 *  0 | 1 | 2
 *  3 | 4 | 5
 *  6 | 7 | 8
 */

// Maps each variant to an array of 9 "order" values (0-based).
// Lower order = earlier in the animation sequence.
const ORDER_MAPS: Record<Exclude<Variant, "random">, number[]> = {
  // spiral: 1→2→3→6→9→8→7→4→5 (1-indexed) = 0→1→2→5→8→7→6→3→4
  spiral: [0, 1, 2, 7, 8, 3, 6, 5, 4],

  // wave: diagonal groups [1],[2,4],[3,5,7],[6,8],[9]
  // = [0],[1,3],[2,4,6],[5,7],[8]
  wave: [0, 1, 2, 1, 2, 3, 2, 3, 4],

  // pulse: [5],[2,4,6,8],[1,3,7,9] = [4],[1,3,5,7],[0,2,6,8]
  pulse: [2, 1, 2, 1, 0, 1, 2, 1, 2],

  // cascade: row by row 1→2→3→4→5→6→7→8→9
  cascade: [0, 1, 2, 3, 4, 5, 6, 7, 8],

  // snake: 1→2→3→6→5→4→7→8→9 = zig-zag
  snake: [0, 1, 2, 5, 4, 3, 6, 7, 8],

  // rain: columns fall top-down with staggered, non-sequential column starts
  // col0 (pos 0,3,6): 0, 0.2, 0.4
  // col1 (pos 1,4,7): 0.7, 0.9, 1.1
  // col2 (pos 2,5,8): 0.3, 0.5, 0.7
  rain: [0, 0.7, 0.3, 0.2, 0.9, 0.5, 0.4, 1.1, 0.7],

  // heartbeat: staggered from center (distance-based)
  // center=4 dist 0, neighbors dist 1, corners dist 2
  heartbeat: [2, 1, 2, 1, 0, 1, 2, 1, 2],

  // clockwise: outer ring 1→2→3→6→9→8→7→4, center steady
  // positions 0→1→2→5→8→7→6→3 = orders 0,1,2,3,4,5,6,7; center=4 stays at 0
  clockwise: [0, 1, 2, 7, 0, 3, 6, 5, 4],

  // checkerboard: [1,3,5,7,9] then [2,4,6,8] = [0,2,4,6,8] → 0, [1,3,5,7] → 1
  checkerboard: [0, 1, 0, 1, 0, 1, 0, 1, 0],
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Returns an array of 9 animation-delay values (in seconds) for each grid cell.
 */
export function getDelays(variant: Variant, speed: number): number[] {
  if (variant === "random") {
    const indices = shuffle([0, 1, 2, 3, 4, 5, 6, 7, 8]);
    const maxOrder = 8;
    return indices.map((order) => (order / maxOrder) * speed * 0.8);
  }

  const orders = ORDER_MAPS[variant];
  const maxOrder = Math.max(...orders);

  if (maxOrder === 0) return new Array(9).fill(0);

  return orders.map((order) => (order / maxOrder) * speed * 0.8);
}

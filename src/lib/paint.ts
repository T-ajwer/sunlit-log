/*
  Shared paint math for the pointer-painting surfaces (hero steel panel,
  archive cream panel): color along the farm -> ring axis, emerald through
  gold to crimson, keyed to the pointer's X position.
*/

export type RGB = [number, number, number];

const STOPS: RGB[] = [
  [15, 176, 122],
  [232, 178, 58],
  [224, 35, 58],
];

export function trailColor(t: number): RGB {
  const clamped = Math.min(1, Math.max(0, t));
  const seg = clamped < 0.5 ? 0 : 1;
  const local = (clamped - seg * 0.5) / 0.5;
  const a = STOPS[seg];
  const b = STOPS[seg + 1];
  return [
    Math.round(a[0] + (b[0] - a[0]) * local),
    Math.round(a[1] + (b[1] - a[1]) * local),
    Math.round(a[2] + (b[2] - a[2]) * local),
  ];
}

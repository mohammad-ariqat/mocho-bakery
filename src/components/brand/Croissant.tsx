import { useId } from 'react';

interface CroissantProps {
  className?: string;
  title?: string;
}

/** Segment = [cx, cy, rx, ry, rotation]. Tips are drawn first so the centre overlaps them. */
const SEGMENTS: readonly (readonly [number, number, number, number, number])[] = [
  [38, 98, 8, 14, -58],
  [162, 98, 8, 14, 58],
  [52, 84, 13, 24, -40],
  [148, 84, 13, 24, 40],
  [74, 70, 18, 33, -20],
  [126, 70, 18, 33, 20],
  [100, 64, 22, 40, 0],
];

/** A plump lens shape: two cubic curves meeting at the top and bottom. */
function segmentPath(cx: number, cy: number, rx: number, ry: number): string {
  const k = rx * 1.35;
  return `M${cx} ${cy - ry}C${cx + k} ${cy - ry} ${cx + k} ${cy + ry} ${cx} ${cy + ry}C${cx - k} ${cy + ry} ${cx - k} ${cy - ry} ${cx} ${cy - ry}Z`;
}

export function Croissant({ className, title }: CroissantProps) {
  const gradient = `${useId()}-bake`;

  return (
    <svg className={className} viewBox="0 0 200 130" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true}>
      {title && <title>{title}</title>}
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffe2a0" />
          <stop offset="0.35" stopColor="#f4a83c" />
          <stop offset="1" stopColor="#9c4a0c" />
        </linearGradient>
      </defs>
      <ellipse cx="100" cy="120" rx="76" ry="7" fill="#000" opacity="0.15" />
      {SEGMENTS.map(([cx, cy, rx, ry, rot]) => (
        <g key={`${cx}-${cy}`} transform={`rotate(${rot} ${cx} ${cy})`}>
          <path d={segmentPath(cx, cy, rx, ry)} fill={`url(#${gradient})`} stroke="#7a3608" strokeWidth="1.8" />
          <path
            d={`M${cx - rx * 0.5} ${cy - ry * 0.55}Q${cx} ${cy - ry * 0.85} ${cx + rx * 0.5} ${cy - ry * 0.55}`}
            stroke="#fff"
            strokeOpacity="0.55"
            strokeWidth={Math.max(1.5, rx * 0.18)}
            strokeLinecap="round"
            fill="none"
          />
        </g>
      ))}
    </svg>
  );
}

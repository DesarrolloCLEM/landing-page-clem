import type { ReactNode } from "react";

import type { PortfolioTheme } from "@/config/packages";
import { cn } from "@/lib/cn";

import { indexStyle } from "../lib/index-style";

// Decorative SVG compositions: they fill with the theme variables (accent, ink) and white, so no
// color is written here. Each group carries `--i` for the floating motion of the animation group.
const ring = "fill-none stroke-white/45";
const soft = "fill-white/30";
const ink = "fill-(--pkg-ink)/10";

const motifs: Record<PortfolioTheme, ReactNode> = {
  // Digestive: concentric rings, like a ripple.
  coral: (
    <g className="pkg-float" style={indexStyle(0)}>
      <circle cx="120" cy="290" r="40" className={ring} strokeWidth="6" />
      <circle cx="120" cy="290" r="78" className={ring} strokeWidth="6" />
      <circle cx="120" cy="290" r="118" className={ring} strokeWidth="6" />
      <circle cx="310" cy="110" r="14" className="fill-white/60" />
    </g>
  ),
  // Children: stars and bubbles.
  teal: (
    <>
      <g className="pkg-float" style={indexStyle(0)}>
        <path
          d="M110 250l14 34 36 3-28 23 9 35-31-19-31 19 9-35-28-23 36-3z"
          className="fill-white/55"
        />
      </g>
      <g className="pkg-float" style={indexStyle(1)}>
        <circle cx="300" cy="120" r="26" className={soft} />
        <circle cx="338" cy="190" r="12" className="fill-white/55" />
        <circle cx="250" cy="300" r="18" className={soft} />
      </g>
    </>
  ),
  // Maternity: overlapping soft circles, like clouds.
  lavender: (
    <g className="pkg-float" style={indexStyle(0)}>
      <circle cx="110" cy="290" r="56" className={soft} />
      <circle cx="170" cy="310" r="44" className={soft} />
      <circle cx="225" cy="296" r="36" className={soft} />
      <circle cx="300" cy="110" r="20" className="fill-white/55" />
    </g>
  ),
  // Urology: drops.
  sky: (
    <>
      <g className="pkg-float" style={indexStyle(0)}>
        <path d="M120 215c34 44 46 66 46 88a46 46 0 0 1-92 0c0-22 12-44 46-88z" className={soft} />
      </g>
      <g className="pkg-float" style={indexStyle(1)}>
        <path
          d="M300 100c20 26 28 40 28 53a28 28 0 0 1-56 0c0-13 8-27 28-53z"
          className="fill-white/55"
        />
      </g>
    </>
  ),
  // Safe pregnancy: leaves on a calm wave.
  sand: (
    <>
      <g className="pkg-float" style={indexStyle(0)}>
        <path d="M90 300c0-70 50-110 120-110 0 70-50 110-120 110z" className={soft} />
        <path d="M250 150c0-50 36-80 86-80 0 50-36 80-86 80z" className="fill-white/55" />
      </g>
      <path d="M0 340q50-26 100 0t100 0 100 0 100 0" className={ring} strokeWidth="6" />
    </>
  ),
  // Cardio: heartbeat line.
  crimson: (
    <g className="pkg-float" style={indexStyle(0)}>
      <path
        d="M0 270h110l28-70 44 130 34-90 22 30h162"
        className="fill-none stroke-white/60"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="300" cy="100" r="22" className={soft} />
    </g>
  ),
  // Women: five-petal flower.
  rose: (
    <g className="pkg-float" style={indexStyle(0)} transform="translate(130 290)">
      {[0, 72, 144, 216, 288].map((angle) => (
        <ellipse
          key={angle}
          cx="0"
          cy="-38"
          rx="22"
          ry="40"
          transform={`rotate(${angle})`}
          className={soft}
        />
      ))}
      <circle r="16" className="fill-white/70" />
    </g>
  ),
  // Executive: diagonal bars.
  navy: (
    <g className="pkg-float" style={indexStyle(0)}>
      <rect
        x="60"
        y="250"
        width="26"
        height="170"
        rx="13"
        transform="rotate(35 73 335)"
        className={soft}
      />
      <rect
        x="120"
        y="250"
        width="26"
        height="170"
        rx="13"
        transform="rotate(35 133 335)"
        className="fill-white/20"
      />
      <rect
        x="180"
        y="250"
        width="26"
        height="170"
        rx="13"
        transform="rotate(35 193 335)"
        className={soft}
      />
    </g>
  ),
  // Sports: track arcs.
  lime: (
    <g className="pkg-float" style={indexStyle(0)}>
      <path
        d="M40 360A220 220 0 0 1 260 140"
        className={ring}
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M40 360A150 150 0 0 1 190 210"
        className={ring}
        strokeWidth="14"
        strokeLinecap="round"
      />
      <circle cx="320" cy="96" r="22" className="fill-white/60" />
    </g>
  ),
  // Premium: sun with rays.
  gold: (
    <g className="pkg-float" style={indexStyle(0)} transform="translate(300 100)">
      <circle r="34" className="fill-white/60" />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <rect
          key={angle}
          x="-4"
          y="-70"
          width="8"
          height="22"
          rx="4"
          transform={`rotate(${angle})`}
          className="fill-white/45"
        />
      ))}
    </g>
  ),
};

export type ThemeDecorProps = { theme: PortfolioTheme; className?: string };

/** Decorative composition of the theme, drawn over the accent color of the parent. */
export function ThemeDecor({ theme, className }: ThemeDecorProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
      className={cn("pointer-events-none absolute inset-0 size-full", className)}
    >
      <circle cx="350" cy="40" r="150" className={ink} />
      <circle cx="30" cy="390" r="110" className={soft} />
      {motifs[theme]}
    </svg>
  );
}

"use client";

import type { CSSProperties } from "react";
import { useDataTheme } from "./useDataTheme";

const C = {
  ink: "#1C1A18",
  paper: "#FBFAF7",
  sea: "#285B57",
  seaL: "#86B9B3",
  seaXL: "#D3E6E3",
  mono: "#77716A",
  monoL: "#C6C1B6",
};

const TILE = "M14 0H44L64 20V50A14 14 0 0 1 50 64H14A14 14 0 0 1 0 50V14A14 14 0 0 1 14 0Z";
const FLAP = "M44 0V14A6 6 0 0 0 50 20H64Z";
const H = "M22 16V52M22 40A10 10 0 0 1 42 40V52";

type SymbolColors = { bg: string; fg: string; flap: string };
type WordmarkColors = { fg: string; dot: string; flap: string };

function LogoSymbol(p: SymbolColors) {
  return (
    <g>
      <path d={TILE} fill={p.bg} />
      <path d={FLAP} fill={p.flap} />
      <path d={H} fill="none" stroke={p.fg} strokeWidth="8" />
    </g>
  );
}

function Wordmark(p: WordmarkColors) {
  return (
    <g>
      <g fill="none" stroke={p.fg} strokeWidth="9">
        <path d="M4.5 0V72M4.5 48.5A16 16 0 0 1 36.5 48.5V72" />
        <circle cx="73" cy="50" r="17.5" />
        <path d="M90.5 28V72M109.5 0V72M128.5 28V72" />
      </g>
      <path d="M123 4H130L135 9V16H123Z" fill={p.dot} />
      <path d="M130 4V9H135Z" fill={p.flap} />
    </g>
  );
}

export type LogoProps = {
  variant?: "lockup" | "wordmark" | "symbol" | "stacked";
  tone?: "default" | "ink" | "light" | "reverse" | "mono" | "mono-reverse";
  height?: number;
  title?: string;
  style?: CSSProperties;
};

/** Hali logo. Without an explicit `tone` it follows `<html data-theme>`. */
export function Logo({ variant = "lockup", tone: toneProp, height = 24, title = "Hali", style }: LogoProps) {
  const dark = useDataTheme() === "dark";
  const tone = toneProp || (dark ? "reverse" : "default");
  const light = tone === "reverse" || tone === "mono-reverse";
  const mono = tone === "mono" || tone === "mono-reverse";
  const w: WordmarkColors = {
    fg: light ? C.paper : C.ink,
    dot: mono ? (light ? C.paper : C.ink) : light ? C.seaL : C.sea,
    flap: mono ? (light ? C.monoL : C.mono) : light ? C.seaXL : C.seaL,
  };
  const s: SymbolColors = light
    ? { bg: C.paper, fg: C.ink, flap: mono ? C.monoL : C.seaL }
    : mono || tone === "ink"
      ? { bg: C.ink, fg: C.paper, flap: mono ? "#5C5751" : C.seaL }
      : { bg: C.sea, fg: C.paper, flap: C.seaXL };
  const vb =
    variant === "symbol" ? [64, 64] : variant === "wordmark" ? [136, 72] : variant === "stacked" ? [136, 168] : [230, 72];

  return (
    <svg
      role="img"
      aria-label={title}
      viewBox={"0 0 " + vb[0] + " " + vb[1]}
      height={height}
      width={(height * vb[0]) / vb[1]}
      style={{ display: "block", flex: "none", ...style }}
    >
      {variant === "symbol" && <LogoSymbol {...s} />}
      {variant === "wordmark" && <Wordmark {...w} />}
      {variant === "lockup" && (
        <g>
          <g transform="scale(1.125)">
            <LogoSymbol {...s} />
          </g>
          <g transform="translate(94 0)">
            <Wordmark {...w} />
          </g>
        </g>
      )}
      {variant === "stacked" && (
        <g>
          <g transform="translate(32 0) scale(1.125)">
            <LogoSymbol {...s} />
          </g>
          <g transform="translate(0 96)">
            <Wordmark {...w} />
          </g>
        </g>
      )}
    </svg>
  );
}

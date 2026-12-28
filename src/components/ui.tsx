import type { CSSProperties, ReactNode } from "react";
import { Link } from "react-router";
import { logos } from "../data/logo";
import type { Glyph, Tone } from "../data/content";

/** Background and readable text colour, always used together. */
export const tone: Record<Tone, string> = {
  blue: "bg-blue text-white", violet: "bg-violet text-white", navy: "bg-navy text-white",
  gold: "bg-gold text-navy", green: "bg-green text-navy", coral: "bg-coral text-navy", mist: "bg-mist text-navy", white: "bg-white text-navy",
};
export const hex: Record<Tone, string> = { blue: "#2563EB", violet: "#7A3FF2", navy: "#12182A", gold: "#F2BB05", green: "#1FC08E", coral: "#FF7A4D", mist: "#F4F5F8", white: "#FFFFFF" };
export const onDark = (t: Tone) => t === "blue" || t === "violet" || t === "navy";

type Look = "gold" | "navy" | "white" | "line";
export const button = (look: Look = "gold", size: "md" | "sm" = "md") =>
  `inline-flex items-center justify-center text-center rounded-[14px] font-semibold leading-none whitespace-nowrap transition-[border-radius,transform] duration-300 hover:rounded-[0_20px_0_20px] active:scale-95 ${size === "md" ? "h-14 px-7 text-[1.0625rem]" : "h-11.5 px-5 text-base max-[26rem]:px-3.5 max-[26rem]:text-[0.9375rem]"} ${{ gold: "bg-gold text-navy", navy: "bg-navy text-white", white: "bg-white text-navy", line: "shadow-[inset_0_0_0_2px_currentColor]" }[look]}`;
export const Button = ({ to, look, size, children }: { to: string; look?: Look; size?: "md" | "sm"; children: ReactNode }) => <Link to={to} className={button(look, size)}>{children}</Link>;

export function Logo({ kind = "onLight", className = "" }: { kind?: "onLight" | "onDark"; className?: string }) {
  const l = logos[kind];
  return <svg viewBox={l.box} className={className} role="img" aria-label="TridaPro">{l.paths.map(([d, fill, t], i) => <path key={i} d={d} fill={fill} transform={t} />)}</svg>;
}

const flags = import.meta.glob<string>("../assets/flags/*.png", { eager: true, import: "default" });
/** Decorative: the country name is always written beside it. */
export const Flag = ({ of, className = "" }: { of: string; className?: string }) => <img src={flags[`../assets/flags/${of}.png`]} alt="" width="60" height="40" className={className} />;

export const Chips = ({ items }: { items: string[] }) => <ul className="flex flex-wrap gap-2">{items.map((x) => <li key={x} className="tint rounded-full px-4 py-2.5 text-base leading-none font-semibold">{x}</li>)}</ul>;

const glyphs: Record<Glyph, (a: string, b: string, c: string) => ReactNode> = {
  curriculum: (a, b, c) => <><path d="M0 100V0A100 100 0 0 1 100 100Z" fill={a} /><path d="M0 100V34A66 66 0 0 1 66 100Z" fill={b} /><path d="M0 100V67A33 33 0 0 1 33 100Z" fill={c} /></>,
  test: (a, b, c) => <><path d="M50 0A50 50 0 1 0 100 50H72A22 22 0 1 1 50 28Z" fill={a} /><path d="M58 0A42 42 0 0 1 100 42H58Z" fill={b} /><circle cx="50" cy="50" r="11" fill={c} /></>,
  olympiad: (a, b, c) => <><path d="M0 100V76A16 16 0 0 1 32 76V100Z" fill={b} /><path d="M34 100V50A16 16 0 0 1 66 50V100Z" fill={a} /><path d="M68 100V66A16 16 0 0 1 100 66V100Z" fill={b} /><circle cx="50" cy="15" r="14" fill={c} /></>,
  skills: (a, b, c) => <><path d="M46 0V46H0A46 46 0 0 1 46 0Z" fill={a} /><path d="M54 54H100A46 46 0 0 1 54 100Z" fill={a} /><path d="M54 0H100V46A46 46 0 0 1 54 0Z" fill={b} /><circle cx="23" cy="77" r="22" fill={c} /></>,
};
const inks: Record<Glyph, [string, string, string]> = { curriculum: [hex.gold, hex.white, hex.navy], test: [hex.gold, hex.coral, hex.white], olympiad: [hex.navy, hex.white, hex.gold], skills: [hex.navy, hex.white, hex.gold] };
export const Symbol = ({ kind, className = "" }: { kind: Glyph; className?: string }) => <svg viewBox="0 0 100 100" aria-hidden="true" data-turn className={className}>{glyphs[kind](...inks[kind])}</svg>;

/** The brand face. Mood runs from 0 (calm) to 100 (delighted). It never frowns. */
export function Face({ on, mood = 40, className = "" }: { on: Tone; mood?: number; className?: string }) {
  return (
    <svg viewBox="0 0 100 70" aria-hidden="true" data-face className={className}>
      {[30, 70].map((x) => <g key={x} data-lid><circle cx={x} cy="26" r="15" fill="#fff" stroke={on === "white" || on === "mist" ? hex.navy : "none"} strokeWidth="3" /><circle data-eye cx={x} cy="26" r="7.8" fill={hex.navy} /></g>)}
      <path d={`M32 52Q50 ${(52 + mood * 0.24).toFixed(1)} 68 52`} fill="none" stroke={onDark(on) ? "#fff" : hex.navy} strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

/** A block with a face. It hops when pointed at or tapped. */
export function Block({ on, mood, className = "", face = "w-3/4", style, side = "right", children }: { on: Tone; mood?: number; className?: string; face?: string; style?: CSSProperties; side?: "left" | "right"; children?: ReactNode }) {
  return <div data-hop style={style} className={`${tone[on]} flex flex-col items-center ${side === "right" ? "rounded-tr-[clamp(1.5rem,4vw,3.75rem)]" : "rounded-tl-[clamp(1.5rem,4vw,3.75rem)]"} ${className}`}><Face on={on} mood={mood} className={`${face} mt-[clamp(0.6rem,1.6vw,1.6rem)]`} />{children}</div>;
}

/** A row of blocks standing on the bottom edge of a section. */
export function Crowd({ blocks, className = "" }: { blocks: [Tone, number][]; className?: string }) {
  return (
    <div aria-hidden="true" data-crowd className={`flex items-end justify-center gap-[clamp(0.35rem,1.4vw,1.4rem)] ${className}`}>
      {blocks.map(([t, h], i) => <Block key={i} on={t} mood={h / 3} side={i % 2 ? "left" : "right"} className="w-[clamp(2.6rem,11vw,10.5rem)]" style={{ height: `clamp(${Math.round(h * 0.55)}px, ${(h / 12).toFixed(1)}vw, ${h}px)` }} />)}
    </div>
  );
}

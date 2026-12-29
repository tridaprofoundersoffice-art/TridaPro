import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import type { Tone } from "../data/content";
import { Face, tone } from "./ui";

const topics: [string, Tone, number][] = [["Algebra", "blue", 86], ["Geometry", "gold", 44], ["Functions", "violet", 72], ["Statistics", "green", 58], ["Trigonometry", "coral", 30]];
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

function finding(v: number[]) {
  const s = topics.map(([n], i) => ({ n, v: v[i] })).sort((a, b) => b.v - a.v);
  const top = s[0], low = s[s.length - 1];
  if (low.v >= 80) return "Everything here is secure. Time for a harder set.";
  if (top.v < 60) return `A fresh start. ${top.n} first, then the rest.`;
  return `${top.n} is secure. ${low.n} is next.`;
}

/** The sample report. Drag a face, tap a column, or focus it and use the arrow keys. */
export function Report() {
  const [vals, setVals] = useState(topics.map((t) => t[2]));
  const demo = useRef<gsap.core.Timeline | null>(null);
  const held = useRef<{ id: number; from: number } | null>(null);
  const dragged = useRef(false);
  const box = useRef<HTMLDivElement>(null);
  const put = (i: number, v: number) => setVals((a) => a.map((x, j) => (j === i ? Math.max(0, Math.min(100, Math.round(v))) : x)));
  const stop = () => { demo.current?.kill(); demo.current = null; };

  // It shows itself once: trigonometry climbs, and the finding changes.
  useEffect(() => {
    if (calm()) return;
    const o = { v: topics[4][2] };
    const rise = gsap.from(box.current!.querySelectorAll("[data-blk]"), { scaleY: 0, transformOrigin: "50% 100%", duration: 1.1, stagger: 0.09, ease: "elastic.out(1,.6)" });
    demo.current = gsap.timeline({ delay: 2 }).to(o, { v: 64, duration: 1.5, ease: "power2.inOut", onUpdate: () => put(4, o.v) });
    return () => { stop(); rise.revert(); };
  }, []);

  const at = (i: number, e: React.MouseEvent<HTMLElement>) => { const r = e.currentTarget.getBoundingClientRect(); put(i, ((r.bottom - e.clientY + (held.current?.from ?? 0)) / r.height) * 100); };
  // With a finger only the face can be dragged, so a swipe anywhere else still scrolls the page. A tap sets the height.
  const grab = (i: number, e: React.PointerEvent<HTMLElement>) => {
    const face = (e.target as Element).closest("[data-grip]");
    dragged.current = false;
    if (e.pointerType !== "mouse" && !face) return;
    stop();
    dragged.current = true;
    held.current = { id: e.pointerId, from: face ? e.clientY - e.currentTarget.firstElementChild!.getBoundingClientRect().top : 0 };
    e.currentTarget.setPointerCapture(e.pointerId);
    at(i, e);
  };
  const drop = (e: React.PointerEvent<HTMLElement>) => {
    if (held.current === null) return;
    held.current = null;
    if (!calm()) gsap.fromTo(e.currentTarget.firstElementChild, { scaleY: 1.06, scaleX: 0.96, transformOrigin: "50% 100%" }, { scaleY: 1, scaleX: 1, duration: 0.7, ease: "elastic.out(1.1,.4)" });
  };

  return (
    <div className="flex flex-col pt-3 lg:min-h-[32.5rem] lg:pt-6">
      <p aria-live="polite" className="qa-7 flex min-h-[4.9rem] w-full max-w-[28.75rem] items-center bg-navy px-6 py-4 font-display text-[clamp(1.125rem,1.6vw,1.5rem)] leading-[1.35] font-semibold text-white">{finding(vals)}</p>
      <div ref={box} className="mt-5 grid h-[clamp(18.75rem,42svh,28.75rem)] grid-cols-5 items-end gap-[clamp(0.375rem,0.8vw,0.875rem)] lg:h-auto lg:flex-1">
        {topics.map(([n, t], i) => (
          <div key={n} role="slider" tabIndex={0} aria-label={n} aria-orientation="vertical" aria-valuemin={0} aria-valuemax={100} aria-valuenow={vals[i]} aria-valuetext={`${vals[i]}%`}
            className="flex h-full cursor-ns-resize touch-pan-y items-end select-none"
            onPointerDown={(e) => grab(i, e)} onClick={(e) => { if (!dragged.current) { stop(); at(i, e); } }}
            onPointerMove={(e) => { if (held.current?.id === e.pointerId) at(i, e); }} onPointerUp={drop} onPointerCancel={drop}
            onKeyDown={(e) => { const d = { ArrowUp: 5, ArrowRight: 5, ArrowDown: -5, ArrowLeft: -5 }[e.key]; if (d) { e.preventDefault(); stop(); put(i, vals[i] + d); } }}>
            <div data-blk style={{ height: `${vals[i]}%` }} className={`${tone[t]} flex min-h-24 w-full flex-col items-center justify-between px-1 py-3.5 ${i % 2 ? "rounded-tl-[clamp(1.5rem,3.4vw,3.5rem)]" : "rounded-tr-[clamp(1.5rem,3.4vw,3.5rem)]"}`}>
              <div data-grip className="-mt-3.5 flex w-full touch-none justify-center pt-4.5 pb-3"><Face on={t} mood={vals[i]} className="w-[min(78%,6.875rem)]" /></div><b className="font-display text-[clamp(1.125rem,2vw,2rem)] leading-none font-extrabold tracking-tight">{vals[i]}%</b>
            </div>
          </div>
        ))}
      </div>
      <div aria-hidden="true" className="grid grid-cols-5 gap-1 border-t-4 border-navy pt-3 pb-2.5 text-center text-[clamp(0.6875rem,1.1vw,1rem)] font-semibold tracking-[-0.03em] max-[23rem]:text-[0.5625rem] sm:tracking-normal">{topics.map(([n]) => <span key={n}>{n}</span>)}</div>
      <p className="pb-6 text-[0.9375rem] text-slate">Sample report. Drag a face up or down.</p>
    </div>
  );
}

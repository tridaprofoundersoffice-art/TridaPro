import { useRef, useState } from "react";
import { Link } from "react-router";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { programmes, type Tone } from "../data/content";
import { Button, Face, hex, tone } from "./ui";

const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

/** How it works: a face runs round a loop, and the word in the middle follows it. */
export function LoopHero() {
  const words = ["Measure", "Improve", "Succeed", "Repeat"], tones: Tone[] = ["blue", "violet", "coral", "green"];
  const [on, setOn] = useState(0);
  const box = useRef<HTMLDivElement>(null), runner = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    const o = { a: 0 };
    const place = () => {
      const r = box.current!.offsetWidth * 0.4, rad = ((o.a - 90) * Math.PI) / 180;
      gsap.set(runner.current, { x: Math.cos(rad) * r, y: Math.sin(rad) * r });
      setOn(Math.floor((o.a % 360) / 90));
    };
    place();
    addEventListener("resize", place);
    // Three laps, with a short rest in each quarter.
    if (!calm()) {
      const lap = gsap.timeline({ repeat: 2, delay: 0.9 });
      [45, 135, 225, 315, 360].forEach((a, i) => lap.to(o, { a, duration: i === 0 || i === 4 ? 0.6 : 1, ease: "back.inOut(1.4)", onUpdate: place }, i === 0 || i === 4 ? ">" : ">0.7"));
    }
    return () => removeEventListener("resize", place);
  }, { scope: box });
  // Each quarter of the ring, with a small gap at both ends.
  const arc = (i: number) => { const p = (d: number) => { const r = ((d - 90) * Math.PI) / 180; return `${(200 + 160 * Math.cos(r)).toFixed(1)} ${(200 + 160 * Math.sin(r)).toFixed(1)}`; }; return `M${p(i * 90 + 5)}A160 160 0 0 1 ${p(i * 90 + 85)}`; };
  return (
    <section data-first className="overflow-hidden bg-gold"><div className="wrap grid items-center gap-x-16 gap-y-6 pt-10 pb-14 lg:min-h-[38rem] lg:grid-cols-[1.1fr_1fr] lg:py-14">
      <div><h1>Measure. Improve. Succeed. Repeat.</h1><p className="lead mt-6 max-w-[30em]">It is our tagline, and it is also exactly how we teach.</p><div className="mt-9"><Button to="/book" look="navy">Book a free demo</Button></div></div>
      <div ref={box} aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-[21rem] sm:max-w-[26rem] lg:max-w-[33rem]">
        <svg viewBox="0 0 400 400" className="size-full">{tones.map((t, i) => <path key={t} d={arc(i)} fill="none" stroke={hex[t]} style={{ strokeWidth: i === on ? 62 : 34 }} className="transition-[stroke-width] duration-500 ease-pop" />)}</svg>
        <p className="absolute inset-0 grid place-items-center font-display text-[clamp(1.75rem,3.4vw,3.25rem)] font-extrabold tracking-[-0.04em]"><span key={on} className="motion-safe:animate-[hop_.5s_var(--ease-pop)]">{words[on]}</span></p>
        <div ref={runner} className="absolute top-1/2 left-1/2 -mt-[11%] -ml-[11%] grid aspect-square w-[22%] place-items-center rounded-full bg-navy"><Face on="navy" mood={30 + on * 22} className="mt-[8%] w-3/4" /></div>
      </div>
    </div></section>
  );
}

/** Programmes: every board, exam and subject rolls past in its programme's colour. */
export function RollHero() {
  const [still, setStill] = useState(false);
  const rows = [[programmes[0], programmes[2]], [programmes[1], programmes[3]]].map((ps) => { const [a, b] = ps.map((p) => p.items.map(([name]) => ({ name, tone: p.tone }))); return Array.from({ length: Math.max(a.length, b.length) }, (_, i) => [a[i], b[i]]).flat().filter(Boolean); });
  return (
    <section data-first className="overflow-hidden bg-navy pb-14 text-white lg:pb-20"><div className="wrap grid justify-items-center pt-14 pb-12 text-center lg:pt-20 lg:pb-16"><h1 className="max-w-[10em]">Four programmes, one mentor at a time</h1><p className="lead mt-6 text-balance">A child can start in one and grow into another. The way of working stays the same.</p></div>
      <div aria-hidden="true" className="grid gap-4">{rows.map((r, n) => (
        <div key={n} className="flex w-max gap-4 motion-safe:animate-[roll_48s_linear_infinite]" style={{ animationPlayState: still ? "paused" : "running", animationDirection: n ? "reverse" : "normal" }}>
          {/* Four copies, so the row is wider than any screen when it starts again half way. */}
          {[0, 1, 2, 3].flatMap((k) => r.map((x, i) => <div key={`${k}-${i}`} className={`${tone[x.tone]} ${i % 2 ? "qb-10" : "qa-10"} flex h-24 items-center px-8 font-display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-none font-extrabold tracking-[-0.04em] whitespace-nowrap lg:h-32 lg:px-12`}>{x.name}</div>))}
        </div>))}</div>
      <div className="wrap mt-7 flex justify-center motion-reduce:hidden"><button type="button" onClick={() => setStill(!still)} className="tint inline-flex h-11.5 items-center justify-center rounded-full px-5 leading-none font-semibold">{still ? "Play" : "Pause"}</button></div>
    </section>
  );
}

const cols = 8, lines = 6, misses = [[1, 1], [3, 2], [4, 4], [6, 3]];
const dot = (c: number, r: number) => [46 + c * 52, 46 + r * 48];

/** LEAP: a scan passes over a wall of answers, joins the mistakes that match, and the mentor says why. */
export function PatternHero() {
  const box = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    if (calm()) return;
    gsap.timeline({ delay: 0.8, repeat: 2, repeatDelay: 3.5 })
      .set("[data-miss]", { fill: "#fff", opacity: 0.2, scale: 1, transformOrigin: "50% 50%" }).set("[data-join]", { strokeDashoffset: 1 }).set("[data-say]", { autoAlpha: 0, scale: 0.6, transformOrigin: "0% 100%" }).set("[data-scan]", { x: 0, autoAlpha: 1 })
      .to("[data-scan]", { x: 440, duration: 2.2, ease: "none" })
      .to("[data-miss]", { fill: hex.coral, opacity: 1, scale: 1.6, duration: 0.35, ease: "back.out(3)", stagger: 0.42 }, "<0.35")
      .to("[data-scan]", { autoAlpha: 0, duration: 0.2 }, ">")
      .to("[data-join]", { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut" })
      .to("[data-say]", { autoAlpha: 1, scale: 1, duration: 0.7, ease: "back.out(1.8)" });
  }, { scope: box });
  return (
    <section data-first className="overflow-hidden bg-violet text-white"><div className="wrap grid items-center gap-x-[clamp(2.5rem,6vw,6rem)] gap-y-12 pt-12 pb-16 lg:min-h-[38rem] lg:grid-cols-[1fr_1.1fr] lg:py-16">
      <div className="lg:order-last"><h1 className="text-[clamp(2.625rem,5vw,5rem)]">AI finds the pattern. Your mentor finds the reason.</h1><p className="lead mt-6 max-w-[30em]">LEAP is our learning platform. It keeps classes, practice, tests and reports in one place.</p><div className="mt-9"><Button to="/book">Book a free demo</Button></div></div>
      <div ref={box} aria-hidden="true" className="relative mb-10">
        <div className="qa-18 overflow-hidden bg-navy p-[clamp(0.75rem,2vw,2rem)] pb-[clamp(4rem,7vw,6rem)]"><svg viewBox="0 0 456 332" className="w-full overflow-visible">
          {Array.from({ length: cols * lines }, (_, i) => { const c = i % cols, r = Math.floor(i / cols); return misses.some(([x, y]) => x === c && y === r) ? null : <circle key={i} cx={dot(c, r)[0]} cy={dot(c, r)[1]} r="11" fill="#fff" opacity=".2" />; })}
          <path data-join d={`M${misses.map(([c, r]) => dot(c, r).join(" ")).join("L")}`} pathLength={1} strokeDasharray="1" fill="none" stroke={hex.gold} strokeWidth="6" strokeLinejoin="round" />
          {misses.map(([c, r]) => <circle key={c} data-miss cx={dot(c, r)[0]} cy={dot(c, r)[1]} r="11" fill={hex.coral} />)}
          <rect data-scan x="4" y="8" width="8" height="316" rx="4" fill={hex.gold} opacity="0" />
        </svg></div>
        <div data-say className="absolute right-[4%] -bottom-10 flex items-end gap-3"><p className="qb-7 mb-8 bg-white px-4 py-3.5 font-display text-[clamp(0.9375rem,1.7vw,1.5rem)] leading-tight whitespace-nowrap max-[23rem]:whitespace-normal sm:mb-12 sm:px-6 sm:py-4 font-bold text-navy">It is always the minus sign.</p><div className="grid h-28 w-20 justify-items-center sm:h-32 sm:w-24 rounded-tr-[2.5rem] bg-gold pt-4 lg:h-40 lg:w-32"><Face on="gold" mood={80} className="w-3/4" /></div></div>
      </div>
    </div></section>
  );
}

/** Parents: three question marks turn over to show an answer. Tap one to turn it again. */
export function AnswersHero() {
  const cards: [string, string, Tone][] = [["How was class today?", "Fractions clicked.", "violet"], ["What still feels hard?", "Negative numbers.", "blue"], ["What should we do next?", "Ten minutes on signs.", "gold"]];
  const [open, setOpen] = useState(() => cards.map(calm));
  const flip = (i: number, to?: boolean) => setOpen((a) => a.map((v, j) => (j === i ? to ?? !v : v)));
  useGSAP(() => { if (!calm()) cards.forEach((_, i) => gsap.delayedCall(1.3 + i * 0.55, flip, [i, true])); });
  const side = "absolute inset-0 flex flex-col justify-between p-6 text-left backface-hidden sm:p-8";
  return (
    <section data-first className="overflow-hidden bg-coral"><div className="wrap pt-12 pb-14 lg:pt-16 lg:pb-20">
      <div className="grid items-end gap-x-16 gap-y-8 lg:grid-cols-[1.5fr_1fr]"><h1 className="max-w-[9em]">You will never be left guessing</h1><div><p className="lead">School tells you at the end of term. We tell you while there is still time to act.</p><div className="mt-8 flex flex-wrap gap-3"><Button to="/book" look="navy">Book a free demo</Button><Link to="/stories" className="inline-flex h-14 items-center justify-center rounded-[14px] border-2 border-navy px-7 text-[1.0625rem] leading-none font-semibold">Read family stories</Link></div></div></div>
      <div className="mt-[clamp(2.25rem,4vw,3.5rem)] grid gap-4 sm:grid-cols-3">{cards.map(([q, a, t], i) => (
        <button key={q} type="button" aria-expanded={open[i]} onClick={() => flip(i)} className="relative h-44 perspective-distant sm:h-72">
          <span className={`absolute inset-0 block transition-transform duration-700 ease-pop transform-3d ${open[i] ? "rotate-y-180" : ""}`}>
            <span aria-hidden={open[i]} className={`${side} ${tone[t]} ${i % 2 ? "qb-14" : "qa-14"}`}><span className="font-display text-[clamp(4.5rem,9vw,8.5rem)] leading-[0.8] font-extrabold">?</span><span className="text-lg leading-snug font-semibold">{q}</span></span>
            <span aria-hidden={!open[i]} className={`${side} rotate-y-180 bg-white text-navy ${i % 2 ? "qa-14" : "qb-14"}`}><Face on="white" mood={[95, 35, 75][i]} className="w-20 sm:w-24" /><span><span className="block text-slate">{q}</span><span className="mt-1 block font-display text-[clamp(1.375rem,2.4vw,2.125rem)] leading-tight font-extrabold tracking-tight">{a}</span></span></span>
          </span>
        </button>))}</div>
      <p className="mt-5 font-medium">Sample answers. Tap a card to turn it over.</p>
    </div></section>
  );
}

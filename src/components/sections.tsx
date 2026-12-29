import { useRef, useState, type ReactNode } from "react";
import { Link } from "react-router";
import { gsap } from "gsap";
import { countries, faqs, leap, programmes, stories, type Tone } from "../data/content";
import { ClassPicture } from "./ClassPicture";
import { Quiz } from "./Quiz";
import { Button, Chips, Crowd, Face, Flag, hex, tone } from "./ui";

const moving = () => !matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Page title and description for the browser tab and for search engines. */
export const Meta = ({ title, about }: { title: string; about: string }) => <><title>{`${title} | TridaPro`}</title><meta name="description" content={about} /></>;

export function PageHero({ on, title, lead, children, art }: { on: Tone; title: string; lead: string; children?: ReactNode; art?: ReactNode }) {
  return (
    <section data-first className={`${tone[on]} overflow-hidden`}><div className="wrap grid gap-x-16 lg:min-h-[34rem] lg:grid-cols-[1.25fr_1fr]">
      <div className="self-center pt-14 pb-10 lg:py-24"><h1>{title}</h1><p className="lead mt-6 max-w-[30em]">{lead}</p>{children && <div className="mt-9 flex flex-wrap gap-3">{children}</div>}</div>
      <div className="self-end">{art}</div>
    </div></section>
  );
}

const Gauge = () => <svg viewBox="0 0 300 190" aria-hidden="true" className="w-full overflow-visible"><path d="M20 180A130 130 0 0 1 280 180H224A74 74 0 0 0 76 180Z" fill="#fff" opacity=".25" /><path d="M20 180A130 130 0 0 1 188 56L170 109A74 74 0 0 0 76 180Z" fill={hex.gold} /><g data-needle><path d="M142 180L158 70L166 180Z" fill="#fff" /><circle cx="154" cy="180" r="17" fill="#fff" /></g></svg>;
const Bars = () => <svg viewBox="0 0 300 190" aria-hidden="true" className="w-full overflow-visible"><g data-grow><path d="M20 190V150H92V190Z" fill="#fff" /><path d="M104 190V104H176V190Z" fill={hex.coral} /><path d="M188 190V20H224A36 36 0 0 1 260 56V190Z" fill={hex.navy} /></g></svg>;
const Route = () => <svg viewBox="0 0 300 190" aria-hidden="true" className="w-full overflow-visible"><path d="M20 170H120A40 40 0 0 0 160 130V90A40 40 0 0 1 200 50H240" pathLength={1} data-draw fill="none" stroke={hex.navy} strokeWidth="20" strokeLinecap="round" /><path data-flag d="M232 50V0H268A24 24 0 0 1 292 24V50Z" fill="#fff" /><circle cx="24" cy="170" r="22" fill={hex.gold} /></svg>;

/** Each picture plays again when its card is pointed at or tapped, and the card lifts. */
function lift(e: React.PointerEvent<HTMLElement>) {
  if (!moving()) return;
  const li = e.currentTarget, $ = (s: string) => li.querySelectorAll(s);
  gsap.to(li, { y: -12, scale: 1, rotation: 0, duration: 0.45, ease: "back.out(2.5)", overwrite: true });
  if ($("[data-needle]").length) gsap.fromTo($("[data-needle]"), { rotation: -80, svgOrigin: "154 180" }, { rotation: 0, svgOrigin: "154 180", duration: 1.3, ease: "elastic.out(1,.4)", overwrite: true });
  if ($("[data-grow]").length) gsap.fromTo($("[data-grow] > *"), { scaleY: 0.15, transformOrigin: "50% 100%" }, { scaleY: 1, transformOrigin: "50% 100%", duration: 0.8, stagger: 0.12, ease: "elastic.out(1,.5)", overwrite: true });
  if ($("[data-draw]").length) {
    gsap.fromTo($("[data-draw]"), { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.9, ease: "power2.inOut", overwrite: true });
    gsap.fromTo($("[data-flag]"), { rotation: 0, svgOrigin: "232 50" }, { keyframes: { rotation: [0, -16, 12, -7, 0] }, svgOrigin: "232 50", duration: 0.9, delay: 0.7, overwrite: true });
  }
}
const settle = (e: React.PointerEvent<HTMLElement>) => { gsap.to(e.currentTarget, { y: 0, scale: 1, rotation: 0, duration: 0.5, ease: "power3.out", overwrite: true }); };

export function Questions({ bg = "bg-mist" }: { bg?: string }) {
  const q: [Tone, ReactNode, string, string][] = [["blue", <Gauge />, "Where do they stand?", "A starting assessment shows what is secure, topic by topic."], ["gold", <Bars />, "What changed?", "Live classes with one mentor, and the difference they made."], ["green", <Route />, "What is next?", "One named next step, so the coming week has a purpose."]];
  return (
    <section className={`${bg} band`}><div className="wrap"><h2 className="max-w-[12em]">Every report answers three questions</h2>
      <ul className="mt-[clamp(2.25rem,5vw,4.5rem)] grid gap-5 lg:grid-cols-3">{q.map(([t, art, h, p]) => <li key={h} data-pop onPointerEnter={lift} onPointerLeave={settle} className={`${tone[t]} swap grid items-center gap-x-8 gap-y-3 p-[clamp(1.5rem,2.6vw,2.5rem)] odd:qa-18 even:qb-18 odd:hover:rounded-[4.5rem_0_4.5rem_0] even:hover:rounded-[0_4.5rem_0_4.5rem] hover:shadow-[0_24px_44px_rgb(18_24_42/0.2)] sm:grid-cols-[1fr_1.4fr] lg:flex lg:min-h-[min(38vw,28.75rem)] lg:flex-col lg:items-stretch`}><div className="max-sm:w-4/5 sm:row-span-2 lg:mb-auto">{art}</div><h3 className="self-end text-[clamp(1.625rem,2.5vw,2.375rem)] max-sm:self-auto lg:self-auto">{h}</h3><p className="self-start">{p}</p></li>)}</ul>
    </div></section>
  );
}

export function Numbers() {
  const n = "font-display font-extrabold leading-none tracking-[-0.045em] text-[clamp(2.375rem,4.6vw,4.75rem)] mb-1.5";
  const c = (t: Tone, x = "") => `${tone[t]} flex flex-col justify-end p-[clamp(1.25rem,2vw,2rem)] text-lg leading-snug font-medium max-lg:min-h-44 ${x}`;
  return (
    <section className="band" aria-label="TridaPro in numbers"><div className="wrap grid grid-cols-2 gap-4 lg:auto-rows-[minmax(12.5rem,17vw)] lg:grid-cols-4">
      <div data-pop className={c("violet", "qa-14 relative col-span-2 min-h-[22rem] lg:row-span-2 text-[clamp(1.25rem,2vw,1.875rem)]")}><Face on="violet" mood={90} className="absolute top-7 right-6 w-[clamp(6rem,12vw,11rem)]" /><b className={`${n} text-[clamp(5.5rem,14.5vw,15rem)]`}>85%</b>of students see their grades go up</div>
      <div data-pop className={c("gold", "qa-10")}><b className={n}>500+</b>learners</div><div data-pop className={c("navy", "qb-10")}><b className={n}>100+</b>expert mentors</div>
      <div data-pop className={c("coral", "qa-14 col-span-2")}><b className={n}>4 weeks</b>average time to first improvement</div>
      <div data-pop className={c("green", "qb-14 col-span-2")}><b className={n}>30+</b>curricula, exams and Olympiads</div><div data-pop className={c("mist", "qa-14 col-span-2")}><b className={n}>7 countries</b>and one standard of attention</div>
    </div></section>
  );
}

export function ProgrammeTabs() {
  const [i, setI] = useState(0), p = programmes[i], words = useRef<HTMLDivElement>(null), shape = useRef<HTMLDivElement>(null), tabs = useRef<HTMLDivElement>(null);
  const pick = (n: number) => {
    setI(n);
    if (!moving()) return;
    gsap.fromTo(words.current!.children, { y: 40, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.55, stagger: 0.06, ease: "back.out(1.5)", overwrite: true });
    gsap.fromTo(shape.current, { rotation: -14, scale: 0.86 }, { rotation: 0, scale: 1, duration: 0.9, ease: "elastic.out(1,.5)", overwrite: true });
  };
  return (
    <section className={`${tone[p.tone]} overflow-hidden transition-colors duration-500`}><div className="wrap py-[clamp(3.5rem,7vw,7rem)]">
      <div ref={tabs} role="tablist" aria-label="Programmes" className="mb-[clamp(2.25rem,5vw,4.5rem)] flex flex-wrap gap-2.5">{programmes.map((x, n) => (
        <button key={x.slug} role="tab" id={`tab-${x.slug}`} aria-controls="programme" aria-selected={n === i} tabIndex={n === i ? 0 : -1} onClick={() => pick(n)} onKeyDown={(e) => { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { const j = (n + d + 4) % 4; pick(j); (tabs.current!.children[j] as HTMLElement).focus(); } }}
          className={`qa-4 inline-flex h-13 items-center justify-center px-5 text-[0.9375rem] leading-none font-semibold sm:text-base ${n === i ? "bg-white text-navy" : "tint"}`}>{x.name}</button>))}</div>
      <div id="programme" role="tabpanel" aria-labelledby={`tab-${p.slug}`} className="grid items-center gap-[clamp(1.75rem,5vw,5rem)] lg:min-h-[29rem] lg:grid-cols-[1.25fr_1fr]">
        <div ref={words} className="grid gap-6"><h2 data-still className="text-[clamp(2.75rem,6.8vw,6.75rem)]">{p.name}</h2><p className="lead">{p.line}</p><Chips items={p.items.map((x) => x[0])} /><div><Button to={`/programmes/${p.slug}`} look={p.tone === "coral" || p.tone === "green" ? "navy" : "white"}>See {p.name}</Button></div></div>
        <div ref={shape} style={{ borderRadius: p.shape }} className={`${tone[p.accent]} grid aspect-square w-3/5 max-w-[27.5rem] place-items-center transition-[border-radius] duration-700 ease-pop max-lg:order-first lg:w-full lg:justify-self-end`}><Face on={p.accent} mood={70} className={p.glyph === "curriculum" ? "mt-[24%] mr-[24%] w-[46%]" : "w-[46%]"} /></div>
      </div>
    </div></section>
  );
}

export function MentorBand() {
  return (
    <section className="band"><div className="wrap grid gap-[clamp(2rem,4vw,3.5rem)]">
      <div className="grid items-end gap-[clamp(1.75rem,5vw,5rem)] lg:grid-cols-[1.5fr_1fr]"><h2 className="max-w-[9.5em] text-[clamp(2.5rem,6.6vw,6.5rem)]">A mentor who tells the truth kindly</h2><div><p className="lead mb-7">Names the topic, notices the effort and always has a plan. Every class is live, and it is only the two of them.</p><Button to="/mentors" look="navy">Find a mentor</Button></div></div>
      <ClassPicture />
    </div></section>
  );
}

export function LeapBand() {
  return (
    <section className="band bg-gold"><div className="wrap"><div className="mb-[clamp(2.25rem,4.5vw,4rem)] grid items-end gap-6 lg:grid-cols-[1.3fr_1fr]"><h2>LEAP keeps every step visible</h2><p className="lead">Our learning platform turns each answer into something your child, their mentor and you can all see. Try three questions.</p></div>
      <Quiz />
      <ul className="mt-12 grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-5">{leap.map(([a, b]) => <li key={a} className="border-t-3 border-navy pt-4"><b className="font-display text-lg leading-tight font-semibold">{a}</b><p className="mt-1.5">{b}</p></li>)}</ul>
      <div className="mt-10"><Button to="/leap" look="navy">See how LEAP works</Button></div>
    </div></section>
  );
}

export function CountryGrid({ title = "Fluent in your country’s curriculum", h1 = false }: { title?: string; h1?: boolean }) {
  return (
    <section className={h1 ? "pt-14 pb-[clamp(5rem,10vw,9.5rem)] lg:pt-20" : "band"}><div className="wrap">{h1 ? <h1 className="max-w-[10em]">{title}</h1> : <h2 className="max-w-[12em]">{title}</h2>}
      <ul className="mt-[clamp(2.25rem,4.5vw,4rem)] grid grid-cols-2 gap-4 lg:grid-cols-4">{countries.map((c, i) => <li key={c.slug} data-pop className={i === 6 ? "col-span-2" : ""}><Link to={`/countries/${c.slug}`} className={`${tone[c.tone]} swap flex h-full min-h-60 flex-col justify-between gap-8 p-[clamp(1.1rem,1.8vw,1.75rem)] pt-7 lg:min-h-72 ${i % 2 ? "qb-14 hover:rounded-[0_3.5rem_0_3.5rem]" : "qa-14 hover:rounded-[3.5rem_0_3.5rem_0]"}`}><span className="font-display text-[clamp(1.625rem,2.9vw,2.875rem)] leading-none font-extrabold tracking-[-0.04em]"><Flag of={c.slug} className="mb-5 w-12 sm:w-15" />{c.name}</span><span className="text-[0.9375rem] leading-snug sm:text-base">{c.school.join(", ")}<b className="mt-2 block font-semibold">{c.contests.join(", ")}</b></span></Link></li>)}</ul>
    </div></section>
  );
}

export function StoryPicker() {
  const [i, setI] = useState(0), s = stories[i], q = useRef<HTMLQuoteElement>(null);
  const pick = (n: number) => { setI(n); if (moving()) gsap.fromTo(q.current, { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, ease: "power3.out" }); };
  return (
    <section className="band bg-mist"><div className="wrap grid items-start gap-[clamp(1.75rem,5vw,5rem)] lg:grid-cols-[auto_1fr]">
      <div role="group" aria-label="Choose a family story" className="flex gap-3 lg:grid">{stories.map((x, n) => <button key={x.who} type="button" aria-pressed={n === i} aria-label={`${x.who}, ${x.where}`} onClick={() => pick(n)} className={`${tone[x.tone]} grid size-19 place-items-center p-3 transition-all duration-300 odd:qa-8 even:qb-8 sm:size-24 sm:p-4 ${n === i ? "scale-105" : "opacity-40 hover:opacity-100"}`}><Face on={x.tone} mood={n === i ? 90 : 20} className="w-full" /></button>)}</div>
      <div className="lg:min-h-[27rem]"><h2 className="mb-5 text-xl tracking-normal" data-still>What parents tell us</h2><blockquote ref={q} className="font-display text-[clamp(1.375rem,2.5vw,2.5rem)] leading-[1.3] font-bold tracking-[-0.02em]">“{s.quote}”</blockquote><p className="mt-6 text-lg"><b className="block font-semibold">{s.who}</b>{s.where}</p></div>
    </div></section>
  );
}

export function Faqs({ title = "Questions parents ask" }: { title?: string }) {
  return (
    <section className="band"><div className="wrap grid gap-[clamp(2rem,6vw,6rem)] lg:grid-cols-[1fr_1.35fr]"><h2>{title}</h2>
      <div>{faqs.map(([q, a]) => <details key={q} className="group border-t-3 border-navy last:border-b-3"><summary className="flex cursor-pointer list-none items-center justify-between gap-5 py-5 font-display text-[clamp(1.125rem,1.7vw,1.5rem)] leading-snug font-bold tracking-tight [&::-webkit-details-marker]:hidden">{q}<span aria-hidden="true" className="qa-3 grid size-10 shrink-0 place-items-center bg-gold transition-transform duration-300 ease-pop group-open:rotate-45"><svg width="18" height="18" viewBox="0 0 18 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M9 2V16M2 9H16" /></svg></span></summary><p className="pb-6">{a}</p></details>)}</div>
    </div></section>
  );
}

export function Hello({ title = "Come and say hello", line = "One free class. You leave with a real finding about your child.", on = "blue" }: { title?: string; line?: string; on?: Tone }) {
  const crowd: [Tone, number][] = [["gold", 150], ["coral", 230], ["violet", 180], ["green", 280], ["navy", 200], ["blue", 250], ["coral", 160]];
  return (
    <section className={`${tone[on]} overflow-hidden pt-[clamp(4.5rem,9vw,8.75rem)] text-center`}><div className="wrap grid justify-items-center"><h2 className="max-w-[9em] text-[clamp(2.875rem,8.4vw,8.5rem)]">{title}</h2><p className="lead mt-7 mb-8">{line}</p><Button to="/book" look={on === "gold" ? "navy" : "gold"}>Book a free demo</Button>
      <Crowd className="mt-[clamp(3rem,6vw,6rem)]" blocks={crowd.filter(([t]) => t !== on)} /></div></section>
  );
}

/** Numbered because the order matters: each step needs the one before it. */
export function Steps({ steps, tones = ["blue", "coral", "green"] }: { steps: [string, string][]; tones?: Tone[] }) {
  return <ol className="grid items-end gap-4 md:grid-cols-3">{steps.map(([h, p], i) => <li key={h} data-pop className={`${tone[tones[i]]} flex flex-col p-[clamp(1.5rem,2.4vw,2.25rem)] odd:rounded-tr-[4.5rem] even:rounded-tl-[4.5rem] ${["md:min-h-72", "md:min-h-92", "md:min-h-112"][i]}`}><Face on={tones[i]} mood={20 + i * 35} className="mb-8 w-24" /><h3 className="mt-auto">{h}</h3><p className="mt-2">{p}</p></li>)}</ol>;
}

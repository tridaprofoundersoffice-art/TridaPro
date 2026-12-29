import { useState } from "react";
import { Link, useLocation, useParams } from "react-router";
import { countries, programmes, stories, type Country, type Tone } from "../data/content";
import { BookingForm } from "../components/BookingForm";
import { ClassPicture } from "../components/ClassPicture";
import { RollHero } from "../components/heroes";
import { CountryGrid, Hello, Meta, PageHero, Steps } from "../components/sections";
import { Ticket } from "../components/Ticket";
import { Button, Crowd, Face, Symbol, button, hex, tone } from "../components/ui";
import { NotFound } from "./Company";

const buttonOn = (t: Tone) => (t === "gold" || t === "green" || t === "coral" ? "navy" : "gold");

export function Programmes() {
  return (
    <>
      <Meta title="Programmes" about="Curriculum Learning, Test Preparation, International Olympiads and Skill Development. Every class is live and one-to-one." />
      <RollHero />
      <ul className="grid lg:grid-cols-2">{programmes.map((p) => (
        <li key={p.slug}><Link to={`/programmes/${p.slug}`} className={`${tone[p.tone]} group grid h-full gap-8 p-[clamp(1.5rem,4vw,3.5rem)] sm:grid-cols-[1.4fr_1fr] lg:min-h-[33rem]`}>
          <span className="flex flex-col gap-4"><span className="font-display text-[clamp(2rem,3.9vw,3.75rem)] leading-none font-extrabold tracking-[-0.04em]">{p.name}</span><span className="max-w-[24em]">{p.line}</span><span className="mt-auto pt-4 text-lg font-semibold">{p.items.map((x) => x[0]).join(", ")}</span></span>
          <span className="w-28 self-start justify-self-start transition-transform duration-500 ease-pop group-hover:rotate-90 sm:w-full sm:max-w-60 sm:self-end sm:justify-self-end"><Symbol kind={p.glyph} className="w-full" /></span></Link></li>))}</ul>
      <section className="band"><div className="wrap"><h2 className="mb-[clamp(2.25rem,5vw,4.5rem)] max-w-[11em]">Not sure where your child fits?</h2><div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{([["School feels like hard work", "curriculum", "blue"], ["There is an exam on the calendar", "test-preparation", "violet"], ["School is too easy", "olympiads", "green"], ["They want to make things", "skills", "coral"]] as [string, string, Tone][]).map(([q, s, t], i) => <Link key={s} to={`/programmes/${s}`} data-pop className={`${tone[t]} swap flex min-h-64 flex-col justify-between gap-6 p-7 ${i % 2 ? "qb-12" : "qa-12"}`}><Face on={t} mood={[15, 40, 70, 95][i]} className="w-24" /><span className="font-display text-2xl leading-tight font-bold tracking-tight">{q}</span></Link>)}</div></div></section>
      <Hello on="gold" />
    </>
  );
}

export function ProgrammePage() {
  const p = programmes.find((x) => x.slug === useParams().slug);
  if (!p) return <NotFound />;
  const others = programmes.filter((x) => x !== p), story = p.slug === "olympiads" ? stories[1] : p.slug === "curriculum" ? stories[2] : null;
  return (
    <>
      <Meta title={p.name} about={`${p.line} Live, one-to-one and online.`} />
      <PageHero on={p.tone} title={p.hero} lead={p.intro} art={<Symbol kind={p.glyph} className="mb-12 w-2/5 max-w-[25rem] lg:mt-16 lg:mb-16 lg:ml-auto lg:w-4/5" />}><Button to={`/book?programme=${p.slug}`} look={buttonOn(p.tone)}>Book a free demo</Button></PageHero>
      <section className="band"><div className="wrap"><h2 className="mb-[clamp(2.25rem,5vw,4.5rem)]">What we teach in {p.name}</h2>
        <dl className="grid gap-x-12 sm:grid-cols-2 lg:grid-cols-3">{p.items.map(([a, b]) => <div key={a} className="border-t-3 border-navy pt-5 pb-9"><dt className="font-display text-[clamp(1.75rem,2.8vw,2.75rem)] leading-none font-extrabold tracking-[-0.04em]">{a}</dt><dd className="mt-3">{b}</dd></div>)}</dl></div></section>
      <section className="band bg-mist pb-0"><div className="wrap"><h2 className="mb-[clamp(2.25rem,5vw,4.5rem)]">How it grows</h2><Steps steps={p.steps} tones={(["blue", "gold", "violet", "green", "coral"] as Tone[]).filter((t) => t !== p.tone).slice(0, 3)} /></div></section>
      {story && <section className={`${tone[story.tone]} band`}><figure className="wrap grid gap-8 lg:grid-cols-[auto_1fr] lg:gap-16"><Face on={story.tone} mood={95} className="w-28 lg:w-48" /><div><blockquote className="font-display text-[clamp(1.375rem,2.6vw,2.5rem)] leading-[1.3] font-bold tracking-[-0.02em]">“{story.quote}”</blockquote><figcaption className="mt-7 text-lg"><b className="block font-semibold">{story.who}</b>{story.where}</figcaption></div></figure></section>}
      <section className="band"><div className="wrap"><h2 className="mb-10 text-[clamp(1.875rem,3.4vw,3rem)]">Other programmes</h2><div className="grid gap-4 md:grid-cols-3">{others.map((o, i) => <Link key={o.slug} to={`/programmes/${o.slug}`} className={`${tone[o.tone]} swap flex items-center gap-5 p-6 md:flex-col md:items-start lg:flex-row lg:items-center ${i % 2 ? "qb-10 hover:rounded-[0_2.5rem_0_2.5rem]" : "qa-10 hover:rounded-[2.5rem_0_2.5rem_0]"}`}><Symbol kind={o.glyph} className="w-16 shrink-0" /><span className="font-display text-xl leading-tight font-bold">{o.name}</span></Link>)}</div></div></section>
      <Hello on={p.tone === "blue" ? "violet" : "blue"} title="Try one class" line="It is free, live and one-to-one. See how it feels." />
    </>
  );
}

export function Countries() {
  return <><Meta title="Countries" about="Live 1-on-1 mentorship matched to the curriculum in the USA, UK, India, UAE, Australia, Canada and Singapore." /><CountryGrid h1 title="Same mentorship, in your country’s curriculum" /><Hello on="violet" title="Moving country?" line="Tell us the old board and the new one. We will plan the change with you." /></>;
}

/** The page at /usa, /uk and so on. It is plain until its content arrives, so search engines are asked to skip it. */
export function CountryHome({ country }: { country: Country }) {
  return <section className="min-h-svh"><Meta title={country.name} about={`TridaPro in ${country.the}.`} /><meta name="robots" content="noindex" /><h1 className="sr-only">{country.name}</h1></section>;
}

export function CountryPage() {
  const i = countries.findIndex((x) => x.slug === useParams().slug), c = countries[i];
  if (!c) return <NotFound />;
  const [a, b] = (["blue", "coral", "green", "violet"] as Tone[]).filter((t) => t !== c.tone);
  const next = countries[(i + 1) % countries.length];
  return (
    <>
      <Meta title={`Learning in ${c.the}`} about={`${c.line} Live 1-on-1 online classes for families in ${c.the}.`} />
      <PageHero on={c.tone} title={`Learning in ${c.the}`} lead={c.line} art={<Crowd className="justify-start lg:justify-end" blocks={([["gold", 170], ["coral", 270], ["violet", 210], ["green", 330], ["blue", 250]] as [Tone, number][]).filter(([t]) => t !== c.tone).slice(0, 4)} />}><Button to={`/book?country=${c.slug}`} look={buttonOn(c.tone)}>Book a free demo</Button></PageHero>
      <section className="band"><div className="wrap grid gap-5 lg:grid-cols-2">
        {([[a, "School and entrance exams", c.school, "qa-18"], [b, "Olympiads and contests", c.contests, "qb-18 lg:mt-24"]] as [Tone, string, string[], string][]).map(([t, h, items, q]) => <div key={h} data-pop className={`${tone[t]} ${q} p-[clamp(1.75rem,4vw,3.75rem)]`}><h2 className="mb-9 text-xl tracking-normal" data-still>{h}</h2><ul className="grid gap-4">{items.map((x) => <li key={x} className="font-display text-[clamp(1.875rem,4.2vw,4rem)] leading-[1.05] font-extrabold tracking-[-0.04em]">{x}</li>)}</ul></div>)}</div></section>
      <section className="bg-mist"><div className="wrap flex flex-wrap items-center justify-between gap-6 py-14"><p className="font-display text-2xl font-bold tracking-tight">Every class is live, online and one-to-one.</p><div className="flex flex-wrap gap-3"><Button to="/how-it-works" look="navy">How it works</Button><Button to={`/countries/${next.slug}`} look="line">Next: {next.name}</Button></div></div></section>
      <Hello on={c.tone === "blue" ? "coral" : "blue"} title={`Hello, ${c.name}`} />
    </>
  );
}

const goals = ["Catch up", "Stay on track", "Get ahead", "Prepare for an exam"], ways = ["Patient and gentle", "Quick and challenging", "Hands-on, with examples", "Structured, step by step"];
const Row = ({ label, items, at, set }: { label: string; items: string[]; at: number; set: (n: number) => void }) => <fieldset><legend className="mb-3 font-display text-xl font-bold tracking-tight">{label}</legend><div className="flex flex-wrap gap-2.5">{items.map((x, n) => <button key={x} type="button" aria-pressed={n === at} onClick={() => set(n)} className={`qa-4 inline-flex h-13 items-center justify-center px-5 leading-none font-semibold ${n === at ? "bg-navy text-white" : "bg-mist hover:bg-line"}`}>{x}</button>)}</div></fieldset>;

/** Choose three things and a mentor takes shape. The choices travel to the booking form. */
export function Mentors() {
  const [p, setP] = useState(0), [g, setG] = useState(0), [w, setW] = useState(0);
  const prog = programmes[p], shape = ["0 100% 0 0", "50%", "50% 50% 0 0", "0 40% 0 40%"][w];
  return (
    <>
      <Meta title="Find a mentor" about="Tell us the programme, the goal and the kind of teacher your child enjoys, and we will suggest a mentor." />
      <section className="wrap grid items-center gap-[clamp(2.5rem,6vw,6rem)] pt-14 pb-[clamp(5rem,9vw,8rem)] lg:grid-cols-[1.2fr_1fr] lg:pt-20">
        <div><h1>Who would your child enjoy learning with?</h1><div className="mt-10 grid gap-8"><Row label="They need help with" items={programmes.map((x) => x.name)} at={p} set={setP} /><Row label="The goal is to" items={goals} at={g} set={setG} /><Row label="They learn best with someone" items={ways} at={w} set={setW} /></div></div>
        <div className={`${tone[prog.tone]} qa-20 grid gap-7 p-[clamp(1.75rem,3.4vw,3.25rem)] transition-colors duration-500`}>
          <div style={{ borderRadius: shape }} className={`${tone[prog.accent]} grid aspect-square w-full max-w-80 place-items-center justify-self-center transition-[border-radius] duration-700 ease-pop`}><Face on={prog.accent} mood={[45, 95, 70, 25][w]} className={w === 0 ? "mt-[24%] mr-[24%] w-[46%]" : "w-1/2"} /></div>
          <p aria-live="polite" className="font-display text-[clamp(1.25rem,1.9vw,1.625rem)] leading-snug font-bold">A {ways[w].split(/ and |,/)[0].toLowerCase()} mentor for {prog.name}, to {goals[g].toLowerCase()}.</p>
          <Link to={`/book?programme=${prog.slug}&note=${encodeURIComponent(`Goal: ${goals[g].toLowerCase()}. Learns best with someone ${ways[w].toLowerCase()}.`)}`} className={`${button(buttonOn(prog.tone))} justify-self-start`}>Ask for this mentor</Link>
        </div>
      </section>
      <section className="band bg-navy text-white"><div className="wrap grid items-center gap-[clamp(2.25rem,6vw,6rem)] lg:grid-cols-[1.2fr_1fr]"><ClassPicture bg="gold" small="coral" /><div><h2>What to look for in a mentor</h2><ul className="mt-8 grid gap-5 text-lg">{["Asks your child to explain, and waits for the answer.", "Knows the exact board or exam.", "Tells you early when something is not working.", "Remembers what was hard last week."].map((x, i) => <li key={x} className="flex gap-4"><span aria-hidden="true" style={{ background: [hex.gold, hex.green, hex.coral, hex.violet][i] }} className="mt-1 size-6 shrink-0 rounded-[0_0.6rem_0_0.6rem]" />{x}</li>)}</ul></div></div></section>
      <Hello on="green" title="Meet them first" line="The first class is free, so your child can decide too." />
    </>
  );
}

export function Book() {
  const params = new URLSearchParams(useLocation().search), prog = programmes.find((x) => x.slug === params.get("programme")), c = countries.find((x) => x.slug === params.get("country"));
  return (
    <>
      <Meta title="Book a free demo" about="Book one free live class. You leave with a real finding about your child." />
      <section className="wrap pt-14 pb-[clamp(5rem,10vw,9rem)] lg:pt-20"><h1>Book a free demo</h1><p className="lead mt-6 mb-12">One live class with a mentor. Afterwards we tell you what went well and where we would start.</p>
        <BookingForm topic="demo" submit="Book a free demo" aside={(v, done) => <Ticket title="One free class" done={done} flag={countries.find((x) => x.name === v.country)?.slug} rows={[["For the family of", v.name ?? ""], ["Grade or year", v.grade ?? ""], ["Country", v.country ?? ""], ["Programme", v.programme ?? ""]]} />} start={{ programme: prog?.name ?? "", country: c?.name ?? "", message: params.get("note") ?? "" }} fields={[
          { name: "name", label: "Your name", auto: "name", error: "Enter your name." }, { name: "email", label: "Email address", type: "email", auto: "email" },
          { name: "phone", label: "Phone or WhatsApp number", type: "tel", auto: "tel", optional: true }, { name: "country", label: "Country", type: "select", options: [...countries.map((x) => x.name), "Another country"], error: "Choose a country." },
          { name: "grade", label: "Child’s grade or year", error: "Enter the grade or year." }, { name: "programme", label: "Programme", type: "select", options: [...programmes.map((x) => x.name), "Not sure yet"], error: "Choose a programme, or “Not sure yet”." },
          { name: "message", label: "One topic that feels hard right now", type: "textarea", optional: true }]} /></section>
    </>
  );
}

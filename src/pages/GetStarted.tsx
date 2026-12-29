import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { countries, programmes } from "../data/content";
import { grades, options, questions, type Question } from "../data/start";
import { BookingForm } from "../components/BookingForm";
import { Ticket } from "../components/Ticket";
import { Meta } from "../components/sections";
import { Block, Button, Crowd, Face, Symbol, button, tone } from "../components/ui";

type Answers = Record<string, string | string[]>;
type Draft = { grade: string; picked: string[]; answers: Answers; details: Record<string, string> };
type Receipt = { sent: boolean; rows: [string, string][] };
const empty: Draft = { grade: "", picked: [], answers: {}, details: {} };
// Kept while the site is open, so answers survive a visit to another page. Never written to the device.
let saved = empty;
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const steps = ["Grade", "Programmes", "Goals", "Your details"];
const tick = <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M4 12.5L10 18.5L20 6.5" /></svg>;
const box = "mt-2 block min-h-14 w-full rounded-[0_16px_0_16px] border-2 border-silver bg-white px-4 py-3 text-[1.0625rem] text-navy focus:border-navy";

/** Four blocks, one for each step. A block stands up and smiles when its step is done. */
function Progress({ at }: { at: number }) {
  return (
    <div>
      <p className="mb-4 font-semibold text-slate">{at < 4 ? `Step ${at + 1} of 4: ${steps[at]}` : "All steps done"}</p>
      <div aria-hidden="true" className="flex h-20 items-end gap-2 border-b-4 border-navy sm:h-24">
        {grades.map((g, i) => <Block key={g.value} on={i <= at ? g.tone : "mist"} mood={i < at ? 95 : 20} face="w-10 sm:w-12" side={i % 2 ? "left" : "right"} className="w-16 transition-[height,background-color] duration-700 ease-pop sm:w-20" style={{ height: i < at ? "100%" : i === at ? "78%" : "52%" }} />)}
      </div>
    </div>
  );
}

function Ask({ q, value, set }: { q: Question; value: string | string[] | undefined; set: (v: string | string[]) => void }) {
  if (q.kind === "tiles") {
    const on = (value as string[] | undefined) ?? [];
    return (
      <fieldset><legend className="font-semibold">{q.label}</legend>
        <div className="mt-3 flex flex-wrap gap-2.5">{q.choices!.map(([v, label], i) => <button key={v} type="button" aria-pressed={on.includes(v)} onClick={() => set(on.includes(v) ? on.filter((x) => x !== v) : [...on, v])} className={`swap inline-flex h-13 items-center justify-center gap-2 px-5 leading-none font-semibold ${i % 2 ? "qb-4" : "qa-4"} ${on.includes(v) ? "bg-navy text-white" : "bg-white text-navy hover:rounded-[14px]"}`}>{on.includes(v) && tick}{label}</button>)}</div>
      </fieldset>
    );
  }
  return (
    <label className="block font-semibold">{q.label}
      {q.kind === "select"
        ? <select value={(value as string) ?? ""} onChange={(e) => set(e.target.value)} className={`${box} font-normal`}><option value="">{q.hint}</option>{q.choices!.map(([v, label]) => <option key={v} value={v}>{label}</option>)}</select>
        : <input value={(value as string) ?? ""} onChange={(e) => set(e.target.value)} placeholder={q.hint} className={`${box} font-normal placeholder:text-slate`} />}
    </label>
  );
}

const Back = ({ to, children }: { to: () => void; children: ReactNode }) => <button type="button" onClick={to} className="inline-flex h-14 items-center gap-2.5 px-2 leading-none font-semibold underline-offset-4 hover:underline"><svg viewBox="0 0 12 12" className="size-3" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 2L4 6L8 10" /></svg>{children}</button>;

/** Grade, programmes, goals, details, done. The address stays /get-started, and the browser's Back button goes back one step. */
export function GetStarted() {
  const place = useLocation(), navigate = useNavigate();
  const [draft, setDraft] = useState(saved);
  const [busy, setBusy] = useState(false);
  const { grade, picked, answers, details } = draft;
  const receipt = (place.state as { receipt?: Receipt } | null)?.receipt;
  // A step cannot open before the ones it needs, for example after a reload.
  const asked = Number((place.state as { step?: number } | null)?.step ?? 0);
  const step = receipt ? 4 : !grade ? 0 : !picked.length ? Math.min(asked, 1) : Math.min(asked, 3);
  const page = useRef<HTMLElement>(null), title = useRef<HTMLHeadingElement>(null), first = useRef(true), wait = useRef(0);

  useEffect(() => () => clearTimeout(wait.current), []);
  // Each new step starts at the top, and screen readers hear its heading.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    window.scrollTo(0, 0);
    title.current?.focus({ preventScroll: true });
  }, [step]);
  useGSAP(() => {
    if (calm()) return;
    gsap.from("[data-card]", { y: 70, scale: 0.9, autoAlpha: 0, transformOrigin: "50% 100%", duration: 0.7, stagger: 0.07, ease: "back.out(1.7)", clearProps: "transform,opacity,visibility" });
  }, { scope: page, dependencies: [step], revertOnUpdate: true });

  const update = (change: Partial<Draft>) => setDraft((d) => (saved = { ...d, ...change }));
  const next = () => navigate("/get-started", { state: { step: step + 1 } });
  const back = () => (asked === step ? navigate(-1) : navigate("/get-started", { replace: true, state: { step: step - 1 } }));
  const finish = (sent: boolean) => {
    const rows: [string, string][] = [["Grade", gradeName ?? ""], ["Country", details.country], ["Programmes", chosen.map((o) => o.prog.name).join(", ")], ["Reply to", details.email]];
    update(empty);
    navigate("/get-started", { replace: true, state: { receipt: { sent, rows } } });
  };
  const pickGrade = (v: string) => {
    update(v === grade ? {} : { grade: v, picked: [], answers: {} });
    clearTimeout(wait.current);
    wait.current = window.setTimeout(next, 450);
  };
  const toggle = (v: string) => update({ picked: picked.includes(v) ? picked.filter((x) => x !== v) : [...picked, v] });

  const shown = options.filter((o) => !o.hidden?.includes(grade)).map((o) => ({ ...o, prog: programmes.find((p) => p.slug === o.slug)! }));
  const chosen = shown.filter((o) => picked.includes(o.value));
  // Only answers that belong to a chosen programme are sent.
  const kept = Object.fromEntries(chosen.flatMap((o) => questions[o.value]).filter((q) => answers[q.name]?.length).map((q) => [q.name, answers[q.name]]));
  const count = `${picked.length} ${picked.length === 1 ? "programme" : "programmes"}`;
  const gradeName = grades.find((g) => g.value === grade)?.name;

  const heads: [string, string][] = [
    ["Choose a grade level", "Select your child’s current grade, so we can show what fits."],
    ["Choose a learning programme", "Select one or more programmes that match your child’s goals."],
    ["Tell us a little more", "Everything here is optional. Skip what you are not sure about."],
    ["Where can we reach you?", "Last step. Tell us who to reply to."],
    receipt?.sent ? ["Thank you. We have your details.", "We will reply to the email address you gave."] : ["This is where the flow ends", "Families will see a thank you here once the form is connected."],
  ];
  const badge = "tint inline-flex items-center rounded-full px-4 py-2.5 text-base leading-none font-semibold";

  return (
    <section ref={page} className="min-h-svh">
      <Meta title="Get started" about="Choose a grade and the programmes your child needs, and tell us how to reach you." />
      <div className="wrap pt-10 pb-[clamp(5rem,9vw,8rem)] lg:pt-14">
        <div className="grid items-end gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <h1 ref={title} tabIndex={-1} data-still className="max-w-[12em] text-[clamp(2.375rem,4.6vw,4.5rem)] outline-none focus-visible:shadow-none focus-visible:outline-none">{heads[step][0]}</h1>
            <p className="lead mt-5">{heads[step][1]}</p>
            {step > 0 && step < 4 && <p className="mt-5 flex flex-wrap gap-2"><span className={badge}>For {gradeName}</span>{step > 1 && <span className={badge}>{count} selected</span>}</p>}
          </div>
          <div className="order-first lg:order-none"><Progress at={step} /></div>
        </div>

        <div className="mt-[clamp(2.25rem,4vw,3.5rem)]">
          {step === 0 && <>
            <div className="grid gap-4 sm:grid-cols-2 lg:h-[27rem] lg:grid-cols-4 lg:items-end">
              {grades.map((g, i) => <button key={g.value} data-card data-hop type="button" aria-pressed={grade === g.value} onClick={() => pickGrade(g.value)} style={{ "--tall": `${g.tall}%` } as React.CSSProperties} className={`${tone[g.tone]} flex items-center gap-5 p-5 text-left sm:min-h-52 sm:flex-col sm:items-start sm:justify-between sm:p-7 lg:h-(--tall) ${i % 2 ? "rounded-tl-[3.5rem]" : "rounded-tr-[3.5rem]"} ${grade === g.value ? "shadow-[inset_0_0_0_5px_var(--color-navy)]" : ""}`}>
                <Face on={g.tone} mood={grade === g.value ? 100 : 25 + i * 18} className="w-20 shrink-0 max-sm:order-last max-sm:ml-auto sm:w-24" />
                <span><span className="block font-display text-[1.625rem] leading-tight font-extrabold tracking-tight lg:text-[2rem]">{g.name}</span><span className="mt-1 block text-lg">{g.stage}</span></span>
              </button>)}
            </div>
            <p className="mt-7 text-slate">You can go back and change this at any step.</p>
          </>}

          {step === 1 && <>
            <div className="grid gap-4 sm:grid-cols-2">
              {shown.map((o, i) => { const on = picked.includes(o.value); return (
                <button key={o.value} data-card type="button" aria-pressed={on} onClick={() => toggle(o.value)} className={`${tone[o.prog.tone]} swap relative flex min-h-44 flex-col items-start justify-between gap-7 p-6 text-left sm:min-h-60 sm:p-8 ${on ? "rounded-[2rem] shadow-[inset_0_0_0_5px_var(--color-navy)]" : i % 2 ? "qb-14" : "qa-14"}`}>
                  <Symbol kind={o.prog.glyph} className="w-16 sm:w-20" />
                  <span className="block pr-6"><span className="block font-display text-[1.5rem] leading-tight font-extrabold tracking-tight sm:text-[1.875rem]">{o.prog.name}</span><span className="mt-2 block text-lg leading-snug">{o.line(grade)}</span></span>
                  <span aria-hidden="true" className={`absolute top-6 right-6 grid size-11 place-items-center rounded-full transition-colors duration-300 ${on ? "bg-navy text-white" : "border-3 border-current"}`}>{on && tick}</span>
                </button>); })}
            </div>
            <div className="mt-9 flex flex-wrap-reverse items-center gap-x-5 gap-y-3"><Back to={back}>Back to grades</Back>{picked.length > 0 && <button type="button" onClick={next} className={button("gold")}>Continue with {count}</button>}</div>
          </>}

          {step === 2 && <>
            <div className="grid items-start gap-4 lg:grid-cols-2">
              {chosen.map((o, i) => <div key={o.value} data-card className={`bg-mist p-6 sm:p-9 ${i % 2 ? "qb-14" : "qa-14"}`}>
                <h2 data-still className="mb-7 flex items-center gap-4 text-[1.5rem] leading-tight tracking-tight sm:text-[1.75rem]"><span className={`${tone[o.prog.tone]} qa-4 grid size-16 shrink-0 place-items-center`}><Symbol kind={o.prog.glyph} className="w-9" /></span>{o.prog.name}</h2>
                <div className="grid gap-6">{questions[o.value].map((q) => <Ask key={q.name} q={q} value={answers[q.name]} set={(v) => update({ answers: { ...answers, [q.name]: v } })} />)}</div>
              </div>)}
            </div>
            <div className="mt-9 flex flex-wrap-reverse items-center gap-x-5 gap-y-3"><Back to={back}>Back to programmes</Back><button type="button" onClick={next} className={button("gold")}>Continue to your details</button></div>
          </>}

          {step === 3 && <>
            <BookingForm topic="get-started" submit="Submit" start={details} keep={(v) => update({ details: v })} onSending={setBusy} extra={{ grade, programs: picked, ...kept }} onDone={finish}
              aside={(v, done) => <Ticket title="Your learning plan" done={done} flag={countries.find((c) => c.name === v.country)?.slug} rows={[["For the family of", v.parentName ?? ""], ["Grade", gradeName ?? ""], ["Country", v.country ?? ""], ["Programme", chosen.length === 1 ? chosen[0].prog.name : count]]} />} fields={[
              { name: "parentName", label: "Parent’s name", auto: "name", error: "Enter your name." }, { name: "studentName", label: "Child’s first name", optional: true },
              { name: "email", label: "Email address", type: "email", auto: "email" }, { name: "phone", label: "Phone or WhatsApp number", type: "tel", auto: "tel", error: "Enter a phone number with its country code." },
              { name: "country", label: "Country", type: "select", options: [...countries.map((c) => c.name), "Another country"], error: "Choose a country." }, { name: "bestTime", label: "Best time to reach you", type: "select", options: ["Morning", "Afternoon", "Evening", "Any time"], optional: true },
              { name: "message", label: "Anything else we should know", type: "textarea", optional: true }]} />
            <div className="mt-6">{!busy && <Back to={back}>Back to goals</Back>}</div>
          </>}

          {receipt && <>
            <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
              <div data-card className="qa-14 bg-mist p-7 sm:p-10">
                <h2 data-still className="text-[1.625rem] tracking-tight">{receipt.sent ? "What you sent" : "What would be sent"}</h2>
                <dl className="mt-6 grid gap-5 sm:grid-cols-2">{receipt.rows.map(([a, b]) => <div key={a}><dt className="font-semibold">{a}</dt><dd className="mt-1 break-words">{b}</dd></div>)}</dl>
              </div>
              <div data-card className={`${receipt.sent ? "bg-green" : "bg-gold"} qb-14 flex flex-col items-start justify-between gap-7 p-7 text-navy sm:p-10`}>
                <Face on={receipt.sent ? "green" : "gold"} mood={100} className="w-24" />
                <p className="font-display text-xl leading-snug font-bold">{receipt.sent ? "While you wait, see how a report works." : "This form is not connected yet, so nothing was sent."}</p>
                <div className="flex flex-wrap gap-3"><Button to="/how-it-works" look="navy">See how it works</Button><Button to="/get-started" look="line">Start again</Button></div>
              </div>
            </div>
            <Crowd className="mt-16" blocks={[["gold", 130], ["coral", 200], ["violet", 160], ["green", 250], ["blue", 190]]} />
          </>}
        </div>
      </div>
    </section>
  );
}

import { useRef, useState } from "react";
import { gsap } from "gsap";
import type { Tone } from "../data/content";
import { Block, Button } from "./ui";

const questions: { topic: string; tone: Tone; ask: string; options: string[]; right: number; hint: string; why: string }[] = [
  { topic: "Algebra", tone: "blue", ask: "2x + 3 = 11. What is x?", options: ["3", "4", "7"], right: 1, hint: "Take 3 away from both sides first.", why: "Take away 3 to get 2x = 8, then halve it." },
  { topic: "Ratio", tone: "coral", ask: "Red to blue is 2 to 3. There are 10 red. How many blue?", options: ["11", "13", "15"], right: 2, hint: "10 is five lots of 2.", why: "Five lots of 2 make 10, so take five lots of 3." },
  { topic: "Angles", tone: "green", ask: "Two angles of a triangle are 50° and 60°. What is the third?", options: ["70°", "80°", "110°"], right: 0, hint: "All three angles add up to 180°.", why: "50 and 60 make 110, and 180 take away 110 is 70." },
];

/** Three real questions. A right answer grows a block, and a wrong one gets a hint. */
export function Quiz() {
  const [n, setN] = useState(0);
  const [tries, setTries] = useState<number[]>([]);
  const [score, setScore] = useState<(number | null)[]>([null, null, null]);
  const wrap = useRef<HTMLDivElement>(null);
  const q = questions[Math.min(n, 2)], done = n > 2, solved = !done && score[n] !== null;

  const answer = (i: number) => {
    if (solved || tries.includes(i)) return;
    const next = [...tries, i];
    setTries(next);
    if (i !== q.right) return;
    setScore((s) => s.map((v, j) => (j === n ? (next.length === 1 ? 95 : next.length === 2 ? 70 : 50) : v)));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) gsap.fromTo(wrap.current!.querySelectorAll("[data-hop]")[n], { y: 0 }, { keyframes: { y: [0, -54, 0] }, duration: 0.65, ease: "power2.inOut" });
  };
  const move = () => { setTries([]); setN(n + 1); };
  const last = tries[tries.length - 1];

  return (
    <div ref={wrap} className="qa-14 grid gap-8 bg-white p-[clamp(1.375rem,3vw,3rem)] text-navy sm:grid-cols-[1.5fr_1fr]">
      <div className="flex min-h-[20rem] flex-col sm:min-h-[23rem]">
        {done ? (
          <div className="my-auto grid gap-5"><h3 className="text-[clamp(1.625rem,2.6vw,2.5rem)]">That is how a report begins.</h3><p>Three answers already say something: {questions.map((x, i) => `${x.topic.toLowerCase()} ${score[i]! > 90 ? "is secure" : "needed a hint"}`).join(", ")}.</p><div className="flex flex-wrap gap-3"><Button to="/book">Book a free demo</Button><button type="button" onClick={() => { setN(0); setTries([]); setScore([null, null, null]); }} className="px-3 font-semibold underline underline-offset-4">Start again</button></div></div>
        ) : (
          <>
            <p className="font-semibold text-slate">{q.topic}, question {n + 1} of 3</p>
            <h3 className="mt-3 text-[clamp(1.5rem,2.4vw,2.25rem)]">{q.ask}</h3>
            <div className="mt-6 grid grid-cols-3 gap-3 sm:flex">
              {q.options.map((o, i) => {
                const wrong = tries.includes(i) && i !== q.right, right = solved && i === q.right;
                return <button key={o} type="button" onClick={() => answer(i)} aria-disabled={solved || wrong} className={`swap inline-flex h-20 items-center justify-center font-display text-3xl leading-none sm:min-w-30 sm:px-6 font-bold odd:qa-5 even:qb-5 ${right ? "bg-green" : wrong ? "bg-mist text-slate line-through" : "bg-gold hover:rounded-[14px]"}`}>{o}</button>;
              })}
            </div>
            <div aria-live="polite" className="mt-6 min-h-14">{solved ? <p><b className="font-semibold">Yes.</b> {q.why}</p> : last !== undefined && <p><b className="font-semibold">Not yet.</b> {q.hint}</p>}</div>
            {solved && <button type="button" onClick={move} className="mt-auto inline-flex h-14 items-center justify-center self-start rounded-[14px] bg-navy px-7 leading-none font-semibold text-white">{n < 2 ? "Next question" : "See what it shows"}</button>}
          </>
        )}
      </div>
      <div aria-hidden="true" className="flex h-44 items-end gap-2 border-b-4 border-navy sm:h-auto">
        {questions.map((x, i) => <Block key={x.topic} on={x.tone} mood={score[i] ?? 10} side={i % 2 ? "left" : "right"} face="w-4/5" className="flex-1 transition-[height] duration-700 ease-pop" style={{ height: `${score[i] ?? 34}%` }} />)}
      </div>
    </div>
  );
}

import { Link, useParams } from "react-router";
import { articles, leap, stories, type Tone } from "../data/content";
import { BookingForm } from "../components/BookingForm";
import { ClassPicture } from "../components/ClassPicture";
import { Quiz } from "../components/Quiz";
import { Report } from "../components/Report";
import { Faqs, Hello, Meta, PageHero, Questions, Steps } from "../components/sections";
import { Block, Button, Crowd, Face, tone } from "../components/ui";

export function HowItWorks() {
  const path: [string, string, Tone][] = [["Say hello", "Book a free demo. Your child has a real class with a mentor.", "gold"], ["Find the starting point", "An assessment shows which topics are secure and which need work.", "blue"], ["Make the plan", "The mentor sets the order of topics around your child’s goal.", "violet"], ["Learn live", "One-to-one classes online, with practice in between on LEAP.", "coral"], ["See what changed", "Your report shows the progress and names the next step.", "green"]];
  return (
    <>
      <Meta title="How it works" about="From a free demo to a starting assessment, a personal plan, live one-to-one classes and a clear progress report." />
      <PageHero on="gold" title="Measure. Improve. Succeed. Repeat." lead="It is our tagline, and it is also exactly how we teach." art={<Crowd className="lg:justify-end" blocks={[["blue", 140], ["violet", 220], ["coral", 290], ["green", 370]]} />}><Button to="/book" look="navy">Book a free demo</Button></PageHero>
      <section className="band"><div className="wrap relative">
        <h2 className="mb-[clamp(2.5rem,6vw,6rem)] max-w-[11em]">Five steps, then round again</h2>
        <ol className="grid gap-6">{path.map(([h, p, t], i) => <li key={h} data-pop style={{ ["--i" as string]: i }} className={`${tone[t]} grid grid-cols-[4.5rem_1fr] items-center gap-6 p-[clamp(1.25rem,2.6vw,2.5rem)] odd:qa-16 even:qb-16 sm:grid-cols-[7rem_1fr] sm:gap-10 lg:ml-[calc(var(--i)*7%)] lg:w-[72%]`}><Face on={t} mood={i * 24} className="w-full" /><div><h3 className="text-[clamp(1.625rem,3vw,2.75rem)]">{h}</h3><p className="mt-2">{p}</p></div></li>)}</ol></div></section>
      <Questions /><Faqs title="Before you book" /><Hello title="Start with step one" />
    </>
  );
}

export function Leap() {
  return (
    <>
      <Meta title="LEAP and AI-powered learning" about="LEAP is TridaPro’s learning platform. AI spots the patterns in practice and tests, and the mentor decides what they mean." />
      <PageHero on="violet" title="AI finds the pattern. Your mentor finds the reason." lead="LEAP is our learning platform. It keeps classes, practice, tests and reports in one place." art={<Crowd className="lg:justify-end" blocks={[["gold", 190], ["blue", 300], ["coral", 230], ["green", 350]]} />}><Button to="/book">Book a free demo</Button></PageHero>
      <section className="band"><div className="wrap"><h2 className="mb-[clamp(2.25rem,5vw,4.5rem)] max-w-[12em]">One place for everything that happens</h2><ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">{leap.map(([a, b, t], i) => <li key={a} data-pop className={`${tone[t]} flex min-h-64 flex-col p-[clamp(1.5rem,2.4vw,2.25rem)] odd:qa-14 even:qb-14 ${i < 2 ? "lg:col-span-3" : "lg:col-span-2"} ${i === 4 ? "sm:col-span-2" : ""}`}><Face on={t} mood={i * 22 + 8} className="w-20" /><h3 className="mt-auto pt-8">{a}</h3><p className="mt-2">{b}</p></li>)}</ul></div></section>
      <section className="band bg-gold"><div className="wrap"><h2 className="mb-5">Try three questions</h2><p className="lead mb-10">A right answer grows a block. A wrong one gets a hint, never a red cross.</p><Quiz /></div></section>
      <section className="band"><div className="wrap grid gap-5 md:grid-cols-2"><div className="qa-16 bg-mist p-[clamp(1.75rem,4vw,3.5rem)]"><h2 className="mb-7 text-[clamp(1.75rem,3.2vw,3rem)]">What AI does</h2><ul className="grid gap-3 text-lg"><li>Sorts answers by topic and skill</li><li>Points out mistakes that keep coming back</li><li>Suggests practice at the right level</li></ul></div><div className="qb-16 bg-navy p-[clamp(1.75rem,4vw,3.5rem)] text-white"><h2 className="mb-7 text-[clamp(1.75rem,3.2vw,3rem)]">What people do</h2><ul className="grid gap-3 text-lg"><li>Teach every class, live</li><li>Work out why a mistake happens</li><li>Decide what comes next, and tell you</li></ul></div></div></section>
      <Hello on="coral" title="See it with your child" />
    </>
  );
}

export function Parents() {
  return (
    <>
      <Meta title="For parents" about="You will always know where your child stands and what comes next. See the report, the questions parents ask, and what families say." />
      <PageHero on="coral" title="You will never be left guessing" lead="School tells you at the end of term. We tell you while there is still time to act." art={<Crowd className="lg:justify-end" blocks={[["violet", 330], ["gold", 200], ["blue", 280]]} />}><Button to="/book" look="navy">Book a free demo</Button><Button to="/stories" look="line">Read family stories</Button></PageHero>
      <section className="band"><div className="wrap grid gap-[clamp(2rem,6vw,6rem)] lg:grid-cols-2"><div className="self-center"><h2>This is what you would see</h2><p className="lead mt-6">The finding comes first, in plain words. The scores are underneath if you want them.</p></div><Report /></div></section>
      <section className="band bg-mist pb-0"><div className="wrap"><h2 className="mb-[clamp(2.25rem,5vw,4.5rem)] max-w-[12em]">Three ways to help at home</h2><Steps steps={[["Ask what was fun", "It opens a better conversation than asking for a score."], ["Let them teach you", "Explaining an idea is the best test of knowing it."], ["Praise the climb", "Notice the topic that moved, even when it is still low."]]} tones={["violet", "gold", "blue"]} /></div></section>
      <Faqs /><Hello on="violet" title="Bring your questions" />
    </>
  );
}

export function Stories() {
  return (
    <>
      <Meta title="Family stories" about="Parents in Dubai, California and Abu Dhabi describe what changed after live 1-on-1 classes with TridaPro." />
      <section className="wrap pt-14 pb-12 lg:pt-20 lg:pb-16"><h1 className="max-w-[9em]">In their own words</h1><p className="lead mt-6">Three families, three starting points.</p></section>
      {stories.map((s, i) => <section key={s.who} className={`${tone[s.tone]} overflow-hidden`}><figure className={`wrap grid gap-x-20 gap-y-8 lg:min-h-[36rem] ${i % 2 ? "lg:grid-cols-[1fr_auto]" : "lg:grid-cols-[auto_1fr]"}`}><Block on={(["gold", "violet", "navy"] as Tone[])[i]} mood={95} side={i % 2 ? "left" : "right"} className={`h-40 w-36 self-end max-lg:order-last lg:w-72 ${["lg:h-80", "lg:h-[27rem]", "lg:h-96"][i]} ${i % 2 ? "lg:order-last" : ""}`} /><div className="self-center pt-14 lg:py-20"><h2>{s.short}</h2><blockquote className="lead mt-7 max-w-[34em]">“{s.quote}”</blockquote><figcaption className="mt-7"><b className="block font-semibold">{s.who}</b>{s.where}</figcaption></div></figure></section>)}
      <Hello on="gold" title="Yours could start here" />
    </>
  );
}

export function About() {
  return (
    <>
      <Meta title="About us" about="TridaPro began with one simple truth: every child learns differently, yet most classrooms teach to the average." />
      <PageHero on="green" title="No child is average" lead="Most classrooms move at one speed. TridaPro exists to change that." art={<Crowd className="lg:justify-end" blocks={[["blue", 190], ["gold", 360], ["violet", 150], ["coral", 270]]} />} />
      <section className="band"><div className="wrap grid gap-[clamp(2.25rem,7vw,7rem)] lg:grid-cols-[1fr_1.4fr]"><h2>A note from our founder</h2><div className="lead grid gap-5 lg:text-2xl lg:leading-[1.5]"><p>When I started TridaPro, I kept coming back to one simple truth: every child learns differently. Yet most classrooms teach to the average. Children who are ahead lose interest, and those who need a little more time get left behind.</p><p>TridaPro exists to change that. Every class is 1-on-1 and live, with a mentor who knows your child, understands how they think, and builds a learning path around them. We measure where they are, improve what matters, and share every step of that progress with you, so you are never left guessing.</p><p className="font-semibold">CT Tarun<span className="block text-lg font-normal">Founder, TridaPro</span></p></div></div></section>
      <section className="grid lg:grid-cols-2">{([["Our mission", "To give every student a mentor, a path and a clear measure of progress, so they build strong foundations and reach the goals they set.", "blue"], ["Our vision", "To become the learning brand that families in any country trust to show them real progress.", "violet"]] as [string, string, Tone][]).map(([h, p, t]) => <div key={h} className={`${tone[t]} px-[clamp(1.25rem,4vw,3.5rem)] py-[clamp(3.5rem,7vw,7rem)]`}><h2 className="mb-6 text-xl tracking-normal" data-still>{h}</h2><p className="font-display text-[clamp(1.5rem,2.6vw,2.5rem)] leading-[1.25] font-bold tracking-[-0.025em]">{p}</p></div>)}</section>
      <section className="band"><div className="wrap"><h2 className="mb-[clamp(2.25rem,5vw,4.5rem)]">What we hold on to</h2><ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">{([["Honesty before comfort", "We say early when progress is slow.", "coral"], ["The learner sets the pace", "We move on when the idea is secure.", "gold"], ["Evidence over opinion", "Every claim points to a result.", "green"], ["Depth over shortcuts", "The concept first, the exam trick later.", "blue"], ["Respect for every goal", "A pass gets the same care as a medal.", "violet"]] as [string, string, Tone][]).map(([h, p, t], i) => <li key={h} data-pop className={`${tone[t]} flex min-h-72 flex-col p-6 odd:qa-12 even:qb-12 ${i === 4 ? "sm:max-lg:col-span-2" : ""}`}><Face on={t} mood={i * 22 + 8} className="w-18" /><h3 className="mt-auto text-2xl">{h}</h3><p className="mt-2">{p}</p></li>)}</ul></div></section>
      <Hello />
    </>
  );
}

export function BecomeMentor() {
  return (
    <>
      <Meta title="Become a mentor" about="Teach one student at a time, live and online, with learners across seven countries." />
      <PageHero on="blue" title="Teach one child at a time" lead="No crowded room and no rushing. You, one learner, and the time to do it properly." art={<div className="pb-14 lg:pt-20 lg:pb-20"><ClassPicture bg="gold" small="green" /></div>} />
      <section className="band"><div className="wrap grid gap-[clamp(2.25rem,6vw,6rem)] lg:grid-cols-[1fr_1.35fr]"><h2>What you can expect</h2><dl className="grid gap-x-10 sm:grid-cols-2">{[["One learner per class", "You see exactly what your teaching changes."], ["Insights before you begin", "LEAP shows what the learner found hard since last time."], ["Families who are involved", "Parents read the same report that you do."], ["Learners in seven countries", "Teach the boards and exams you know best."]].map(([a, b]) => <div key={a} className="border-t-3 border-navy pt-5 pb-9"><dt><h3>{a}</h3></dt><dd className="mt-2">{b}</dd></div>)}</dl></div></section>
      <section className="band bg-mist"><div className="wrap"><h2 className="mb-12">Introduce yourself</h2><BookingForm topic="mentor" submit="Send my introduction" fields={[{ name: "name", label: "Your name", auto: "name", error: "Enter your name." }, { name: "email", label: "Email address", type: "email", auto: "email" }, { name: "subject", label: "What you teach", error: "Enter the subjects or exams you teach." }, { name: "country", label: "Where you live", auto: "country-name", error: "Enter the country you live in." }, { name: "message", label: "How do you know when a student has understood?", type: "textarea", error: "Write a sentence or two about how you teach." }]} /></div></section>
    </>
  );
}

export function Resources() {
  return (
    <>
      <Meta title="Resources" about="Short, practical reads for parents and students: progress reports, stubborn topics and exam nights." />
      <section className="wrap pt-14 pb-[clamp(5rem,9vw,8rem)] lg:pt-20"><h1 className="max-w-[9em]">Useful, even if we never meet</h1><p className="lead mt-6 mb-[clamp(2.25rem,5vw,4.5rem)]">Short reads for parents and students.</p>
        <ul className="grid gap-5 lg:grid-cols-[1.3fr_1fr]">{articles.map((a, i) => <li key={a.slug} data-pop className={i === 0 ? "lg:row-span-2" : ""}><Link to={`/resources/${a.slug}`} className={`${tone[a.tone]} swap flex h-full min-h-72 flex-col p-[clamp(1.75rem,3.6vw,3.5rem)] ${i % 2 ? "qb-18 hover:rounded-[0_4.5rem_0_4.5rem]" : "qa-18 hover:rounded-[4.5rem_0_4.5rem_0]"}`}><Face on={a.tone} mood={[60, 10, 80][i]} className={i ? "w-24" : "w-32 lg:w-56"} /><span className={`mt-auto pt-10 font-display leading-[1.05] font-extrabold tracking-[-0.035em] ${i ? "text-[clamp(1.75rem,2.8vw,2.75rem)]" : "text-[clamp(2rem,4.4vw,4.25rem)]"}`}>{a.title}</span><span className="mt-3">{a.line}</span></Link></li>)}</ul></section>
      <Hello />
    </>
  );
}

export function ArticlePage() {
  const i = articles.findIndex((x) => x.slug === useParams().slug), a = articles[i];
  if (!a) return <NotFound />;
  const next = articles[(i + 1) % articles.length];
  return (
    <>
      <Meta title={a.title} about={a.line} />
      <PageHero on={a.tone} title={a.title} lead={a.line} art={<Block on={a.tone === "violet" ? "gold" : "violet"} mood={80} className="ml-auto h-44 w-40 lg:h-80 lg:w-72" />} />
      <article className="prose wrap band"><div className="mx-auto max-w-[42rem] text-[1.1875rem] leading-[1.65]">{a.body.map(([h, ps], n) => <section key={n}>{h && <h2 data-still>{h}</h2>}{ps.map((p) => <p key={p} className="mt-5">{p}</p>)}</section>)}
        <Link to={`/resources/${next.slug}`} className={`${tone[next.tone]} qa-12 mt-16 flex items-center gap-6 p-7`}><Face on={next.tone} mood={50} className="w-20 shrink-0" /><span className="font-display text-2xl leading-tight font-bold tracking-tight">Read next: {next.title}</span></Link></div></article>
      <Hello />
    </>
  );
}

export function NotFound() {
  return (
    <section data-first className="overflow-hidden bg-gold"><Meta title="Page not found" about="This page does not exist." /><div className="wrap grid min-h-[70svh] content-between gap-12 pt-16"><div><h1>This page has wandered off</h1><p className="lead mt-6 mb-8">The address may have changed. The homepage knows the way.</p><Button to="/" look="navy">Go to the homepage</Button></div><Crowd blocks={[["blue", 120], ["violet", 200], ["coral", 160], ["green", 240], ["navy", 140]]} /></div></section>
  );
}

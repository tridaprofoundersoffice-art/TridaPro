import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { Face, Flag } from "./ui";

/** A class ticket that fills itself in as the form is answered. It tilts towards the pointer, and gets a stamp when everything needed is there. */
export function Ticket({ title, rows, flag, done }: { title: string; rows: [label: string, value: string][]; flag?: string; done: number }) {
  const box = useRef<HTMLDivElement>(null), card = useRef<HTMLDivElement>(null);
  const ready = done >= 1;
  useGSAP(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.from(card.current, { y: -60, rotation: -9, autoAlpha: 0, duration: 1, delay: 0.3, ease: "back.out(1.6)", clearProps: "opacity,visibility" });
    const x = gsap.quickTo(card.current, "rotationY", { duration: 0.6, ease: "power3" }), y = gsap.quickTo(card.current, "rotationX", { duration: 0.6, ease: "power3" });
    const tilt = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; const r = box.current!.getBoundingClientRect(); x(gsap.utils.clamp(-14, 14, (e.clientX - r.left - r.width / 2) / 45)); y(gsap.utils.clamp(-10, 10, -(e.clientY - r.top - r.height / 2) / 45)); };
    addEventListener("pointermove", tilt, { passive: true });
    return () => removeEventListener("pointermove", tilt);
  }, { scope: box });

  return (
    <div ref={box} aria-hidden="true" className="mx-auto w-full max-w-[27rem] perspective-distant lg:sticky lg:top-32">
      <div ref={card} className="relative drop-shadow-[0_18px_34px_rgb(18_24_42/0.18)]">
        <div className="flex items-center justify-between gap-5 rounded-tr-[3.5rem] bg-violet px-7 pt-7 pb-8 text-white"><p className="font-display text-[clamp(1.5rem,2.4vw,2.125rem)] leading-tight font-extrabold tracking-tight">{title}</p><Face on="violet" mood={10 + done * 90} className="w-20 shrink-0 lg:w-24" /></div>
        {/* The torn edge: a dashed line between two half circles. */}
        <div className="relative h-0"><span className="absolute -top-3 -left-3 size-6 rounded-full bg-white" /><span className="absolute -top-3 -right-3 size-6 rounded-full bg-white" /><span className="absolute inset-x-5 -top-0.5 border-t-4 border-dotted border-white" /></div>
        <dl className="grid grid-cols-2 gap-x-6 gap-y-5 rounded-bl-[3.5rem] bg-gold px-7 pt-9 pb-9 text-navy">
          {rows.map(([label, value], i) => <div key={label} className={i === 0 || i === 3 ? "col-span-2" : ""}><dt className="text-[0.9375rem] font-medium">{label}</dt>
            <dd className="mt-1 flex h-8 items-center gap-2.5 font-display text-[1.25rem] leading-none font-bold">{value ? <span key={label === "Country" ? value : "on"} className="flex min-w-0 items-center gap-2.5 motion-safe:animate-[hop_.5s_var(--ease-pop)]">{label === "Country" && flag && <Flag of={flag} className="w-8 rounded-[4px]" />}<span className="truncate py-1">{value}</span></span> : <span className="tint h-3 w-3/4 rounded-full" />}</dd></div>)}
        </dl>
        <div className={`absolute -right-3 -bottom-6 grid size-28 place-items-center rounded-full bg-green text-navy transition-[transform,opacity] duration-500 ease-pop ${ready ? "-rotate-12" : "scale-0 rotate-45 opacity-0"}`}><span className="grid size-23 place-items-center rounded-full border-3 border-navy"><svg viewBox="0 0 24 24" className="size-12" fill="none" stroke="currentColor" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 12.5L10 18L19.5 6.5" /></svg></span></div>
      </div>
    </div>
  );
}

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { site, type Tone } from "../data/content";
import { Block, button } from "./ui";

export type Field = { name: string; label: string; type?: "text" | "email" | "tel" | "textarea" | "select"; options?: string[]; optional?: boolean; auto?: string; error?: string };
const tones: Tone[] = ["blue", "gold", "violet", "green", "coral"];

function problem(f: Field, v: string) {
  if (!v.trim()) return f.optional ? "" : f.error ?? `Enter your ${f.label.toLowerCase()}.`;
  if (f.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) return "Enter an email address like name@example.com.";
  if (f.type === "tel" && v.replace(/\D/g, "").length < 8) return "Enter the full phone number with its country code.";
  return "";
}

/** Unless aside says otherwise, the blocks beside the form grow as answers are filled in. Sends JSON to VITE_FORM_ENDPOINT, and says so plainly while that is not set.
 *  extra is sent with the answers, aside draws what stands beside the form, keep hears every change, onSending hears when a request starts and ends, and onDone replaces the message shown at the end (false means nothing was sent). */
export function BookingForm({ topic, fields, submit, start = {}, extra, aside, keep, onSending, onDone }: { topic: string; fields: Field[]; submit: string; start?: Record<string, string>; extra?: Record<string, unknown>; aside?: (vals: Record<string, string>, done: number) => ReactNode; keep?: (vals: Record<string, string>) => void; onSending?: (busy: boolean) => void; onDone?: (sent: boolean) => void }) {
  const id = useId(), form = useRef<HTMLFormElement>(null);
  const [vals, setVals] = useState<Record<string, string>>(start);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [state, setState] = useState<"idle" | "sending" | "sent" | "failed" | "off">("idle");
  const request = useRef<AbortController | null>(null), thanks = useRef<HTMLHeadingElement>(null);
  // Leaving the page stops a request that has not finished, so its answer cannot change a later page.
  useEffect(() => () => request.current?.abort(), []);
  useEffect(() => { if (state === "sent") thanks.current?.focus(); }, [state]);
  const need = fields.filter((f) => !f.optional), done = need.filter((f) => !problem(f, vals[f.name] ?? "")).length / need.length;

  const send = async (e: React.FormEvent) => {
    e.preventDefault();
    if (state === "sending") return;
    const found = Object.fromEntries(fields.map((f) => [f.name, problem(f, vals[f.name] ?? "")]).filter(([, m]) => m));
    setErrors(found);
    const bad = fields.find((f) => found[f.name]);
    if (bad) { setState("idle"); form.current?.querySelector<HTMLElement>(`[name="${bad.name}"]`)?.focus(); return; }
    if (!site.formEndpoint) { if (onDone) onDone(false); else setState("off"); return; }
    const stop = new AbortController();
    request.current = stop;
    setState("sending");
    onSending?.(true);
    try {
      const r = await fetch(site.formEndpoint, { method: "POST", signal: stop.signal, headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify({ topic, ...extra, ...vals }) });
      if (!r.ok) throw new Error(String(r.status));
      onSending?.(false);
      if (onDone) onDone(true); else setState("sent");
    } catch {
      if (stop.signal.aborted) return;
      onSending?.(false);
      setState("failed");
    }
  };

  const box = "mt-2 block min-h-14 w-full rounded-[0_16px_0_16px] border-2 border-silver bg-white px-4 py-3 text-[1.0625rem] text-navy focus:border-navy aria-invalid:border-coral";
  return (
    <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
      {state === "sent" ? <div className="qa-14 self-start bg-green p-[clamp(1.75rem,4vw,3.5rem)]"><h2 ref={thanks} tabIndex={-1} data-still className="text-[clamp(1.75rem,3.2vw,3rem)] outline-none focus-visible:shadow-none focus-visible:outline-none">Thank you. We have your details.</h2><p className="mt-4 text-lg">We will reply to {vals.email}.</p></div> : <form ref={form} onSubmit={send} noValidate className="grid content-start gap-6 sm:grid-cols-2">
        {fields.map((f) => {
          const key = `${id}-${f.name}`, bad = errors[f.name];
          const c = { id: key, name: f.name, className: box, autoComplete: f.auto, required: !f.optional, value: vals[f.name] ?? "", "aria-invalid": bad ? true : undefined, "aria-describedby": bad ? `${key}-e` : undefined, onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => { const next = { ...vals, [f.name]: e.target.value }; setVals(next); keep?.(next); if (bad) setErrors({ ...errors, [f.name]: problem(f, e.target.value) }); if (state !== "sending") setState("idle"); } };
          return (
            <div key={f.name} className={f.type === "textarea" ? "sm:col-span-2" : ""}>
              <label htmlFor={key} className="font-semibold">{f.label}{f.optional && " (optional)"}</label>
              {f.type === "textarea" ? <textarea {...c} rows={4} /> : f.type === "select" ? <select {...c}><option value="" disabled>Choose one</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select> : <input {...c} type={f.type ?? "text"} />}
              {bad && <p id={`${key}-e`} className="mt-2 text-base font-semibold">{bad}</p>}
            </div>
          );
        })}
        <div className="sm:col-span-2"><button type="submit" disabled={state === "sending"} className={button("gold")}>{state === "sending" ? "Sending" : submit}</button>
          <div role="status" className="mt-5">
            {state === "failed" && <p className="qa-7 bg-coral p-5 font-semibold">This did not send. Check your connection and try again. Your answers are still here.</p>}
            {state === "off" && <p className="qa-7 bg-gold p-5 font-semibold">This form is not connected yet, so nothing was sent.</p>}
          </div></div>
      </form>}
      {aside ? <div className="order-first lg:order-none">{aside(vals, done)}</div> : <div aria-hidden="true" className="order-first flex h-40 items-end gap-2 border-b-4 border-navy lg:sticky lg:top-28 lg:order-none lg:h-[30rem] lg:gap-3">
        {tones.map((t, i) => { const h = Math.max(24, Math.min(100, done * 100 * 1.35 - i * 9 + (i % 2) * 6)); return <Block key={t} on={t} mood={h} side={i % 2 ? "left" : "right"} className="flex-1 transition-[height] duration-700 ease-pop" style={{ height: `${h}%` }} />; })}
      </div>}
    </div>
  );
}

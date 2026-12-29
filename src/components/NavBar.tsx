import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router";
import { countries, nav } from "../data/content";
import { Flag } from "./ui";

/** The links in the bar. A soft block marks the current page and slides to whichever link is pointed at. */
export function MainNav() {
  const { pathname } = useLocation();
  const box = useRef<HTMLElement>(null);
  const [over, setOver] = useState<string | null>(null);
  const [spot, setSpot] = useState<{ x: number; w: number } | null>(null);

  useLayoutEffect(() => {
    const place = () => {
      const a = box.current?.querySelector<HTMLElement>(over ? `[href$="${over}"]` : "[aria-current=page]");
      setSpot(a?.offsetWidth ? { x: a.offsetLeft, w: a.offsetWidth } : null);
    };
    place();
    document.fonts.ready.then(place);
    addEventListener("resize", place);
    return () => removeEventListener("resize", place);
  }, [over, pathname]);

  return (
    <nav ref={box} aria-label="Main" onPointerLeave={() => setOver(null)} className="relative mr-2 hidden nav:flex">
      <span aria-hidden="true" className={`qb-4 absolute inset-y-0 left-0 bg-line transition-[transform,width,opacity] duration-400 ease-pop ${spot ? "" : "opacity-0"}`} style={spot ? { width: spot.w, transform: `translateX(${spot.x}px)` } : undefined} />
      {nav.map((n) => <NavLink key={n.to} to={n.to} onPointerEnter={() => setOver(n.to)} className="relative inline-flex h-11.5 items-center px-3.5 text-base leading-none font-semibold whitespace-nowrap">{n.label}</NavLink>)}
    </nav>
  );
}

/** Opens a list of countries. Each one goes to its own page, such as /usa. */
export function CountryMenu() {
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null), button = useRef<HTMLButtonElement>(null);
  const here = countries.find((c) => pathname === `/${c.slug}`);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const outside = (e: Event) => { if (!box.current?.contains(e.target as Node)) setOpen(false); };
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); button.current?.focus(); } };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", key);
    return () => { document.removeEventListener("pointerdown", outside); document.removeEventListener("focusin", outside); document.removeEventListener("keydown", key); };
  }, [open]);

  return (
    <div ref={box} className="relative shrink-0">
      <button ref={button} type="button" aria-expanded={open} aria-controls="country-menu" onClick={() => setOpen(!open)} className="qa-4 inline-flex h-11.5 items-center justify-center gap-2 bg-navy px-3 leading-none font-semibold text-white sm:px-4">
        {here ? <Flag of={here.slug} className="w-6 rounded-[3px]" /> : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="12" cy="12" r="10" /><path d="M2 12H22M12 2C6.5 8 6.5 16 12 22C17.5 16 17.5 8 12 2Z" /></svg>}
        <span className="sr-only sm:not-sr-only">{here ? here.name : "Country"}</span>
        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={`transition-transform duration-300 ${open ? "rotate-180" : ""}`}><path d="M2 4L6 8L10 4" /></svg>
      </button>
      <nav id="country-menu" aria-label="Countries" className={`qb-7 absolute top-full right-0 mt-4 max-h-[calc(100dvh-6.5rem)] w-60 origin-top-right overflow-y-auto bg-navy p-3 text-white transition-[transform,opacity,visibility] duration-300 ease-pop ${open ? "" : "invisible -translate-y-2 scale-90 opacity-0"}`}>
        <p className="px-3 pt-3 pb-2 font-display text-lg font-bold">Countries</p>
        <ul>{countries.map((c) => <li key={c.slug}><Link to={`/${c.slug}`} aria-current={here === c ? "page" : undefined} onClick={() => setOpen(false)} className="flex min-h-11.5 items-center gap-3.5 rounded-[12px] px-3 text-[1.0625rem] font-medium transition-colors hover:bg-white/12 aria-[current=page]:bg-gold aria-[current=page]:text-navy"><Flag of={c.slug} className="w-8 rounded-[5px]" />{c.name}</Link></li>)}</ul>
      </nav>
    </div>
  );
}

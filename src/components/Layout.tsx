import { useEffect, useRef, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { footerNav, nav, offices, site } from "../data/content";
import { useLife, usePageMotion } from "./motion";
import { CountryMenu, MainNav } from "./NavBar";
import { ScrollReset } from "./ScrollReset";
import { SocialLinks } from "./SocialLinks";
import { Button, Crowd, Flag, Logo } from "./ui";

export function Layout() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const main = useRef<HTMLElement>(null), menu = useRef<HTMLDialogElement>(null), wipe = useRef<HTMLDivElement>(null), first = useRef(true);
  useLife();
  usePageMotion(main, wipe, pathname);

  useEffect(() => { if (open) menu.current?.showModal(); else menu.current?.close(); document.documentElement.style.overflow = open ? "hidden" : ""; }, [open]);
  useEffect(() => {
    setOpen(false);
    // Move focus on page changes so screen readers announce the new page.
    if (!first.current) main.current?.focus({ preventScroll: true });
    first.current = false;
    ScrollTrigger.refresh();
  }, [pathname, hash]);
  useEffect(() => {
    const wide = matchMedia("(min-width: 80rem)"), close = () => { if (wide.matches) setOpen(false); };
    wide.addEventListener("change", close);
    return () => wide.removeEventListener("change", close);
  }, []);
  const icon = "grid size-11.5 shrink-0 place-items-center nav:hidden";

  return (
    <>
      <a href="#main" onClick={(e) => { e.preventDefault(); main.current?.focus(); }} className="absolute -top-24 left-4 z-60 bg-navy px-5 py-3 text-white focus:top-4">Skip to content</a>
      <header className="pointer-events-none sticky top-0 z-30 h-18 px-3 pt-3 sm:h-21 sm:px-[clamp(0.75rem,2vw,1.75rem)]">
        <div className="qa-7 pointer-events-auto mx-auto flex h-15 max-w-[86rem] items-center gap-2 bg-white pr-2.5 pl-4 shadow-[0_10px_36px_rgb(18_24_42/0.16)] sm:h-18 sm:gap-3 sm:pr-3.5 sm:pl-6">
          <Link to="/" aria-label="TridaPro home" className="mr-auto shrink-0"><Logo className="w-37 sm:w-44" /></Link>
          <MainNav />
          <span className="hidden sm:block"><Button to="/get-started" size="sm">Get started</Button></span>
          <button type="button" aria-label="Open menu" onClick={() => setOpen(true)} className={`${icon} order-last`}><svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M2 8H22M2 16H22" /></svg></button>
          <CountryMenu />
        </div>
      </header>

      <dialog ref={menu} aria-label="Menu" onClose={() => setOpen(false)} className="m-0 h-dvh max-h-none w-full max-w-none flex-col overflow-y-auto bg-blue text-white open:flex">
        <div className="wrap flex h-17 shrink-0 items-center justify-between sm:h-20"><b className="font-display text-xl">Menu</b><button type="button" aria-label="Close menu" onClick={() => setOpen(false)} className={icon}><svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M4 4L20 20M20 4L4 20" /></svg></button></div>
        <nav aria-label="Mobile" className="wrap grid pt-3 pb-8">{[...nav, { to: "/countries", label: "Countries" }, { to: "/stories", label: "Family stories" }, { to: "/about", label: "About us" }].map((n) => <NavLink key={n.to} to={n.to} onClick={() => setOpen(false)} className="py-2 font-display text-[1.875rem] leading-tight font-bold tracking-tight aria-[current=page]:text-gold">{n.label}</NavLink>)}</nav>
        <div className="wrap mb-10 flex flex-wrap gap-3" onClick={() => setOpen(false)}><Button to="/get-started">Get started</Button><Button to="/book" look="white">Book a free demo</Button></div>
        <Crowd className="mt-auto shrink-0" blocks={[["gold", 90], ["coral", 150], ["violet", 120], ["green", 180], ["navy", 130]]} />
      </dialog>

      <div ref={wipe} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 hidden grid-cols-5">{["bg-blue", "bg-gold", "bg-violet", "bg-green", "bg-coral"].map((c) => <span key={c} className={c} />)}</div>

      <main ref={main} id="main" tabIndex={-1} className="outline-none focus-visible:shadow-none focus-visible:outline-none"><ScrollReset /><Outlet key={pathname} /></main>

      <footer className="bg-navy pt-18 pb-9 text-white"><div className="wrap">
        <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div className="col-span-2 sm:col-span-3 lg:col-span-1"><Logo kind="onDark" className="w-48" /><p className="mt-7 text-silver">{site.web}</p><SocialLinks className="mt-5" /></div>
          {footerNav.map((g) => <nav key={g.title} aria-label={g.title}><p className="mb-2 font-display text-lg font-bold">{g.title}</p><ul>{g.links.map(([to, label]) => <li key={to}><Link to={to} className="inline-flex min-h-10 items-center text-silver underline-offset-4 hover:text-white hover:underline">{label}</Link></li>)}</ul></nav>)}
        </div>
        <address className="mt-14 grid gap-9 border-t-2 border-white/15 pt-10 not-italic sm:grid-cols-2">
          {offices.map((o) => <div key={o.flag}><p className="flex items-center gap-3 font-display text-lg font-bold"><Flag of={o.flag} className="w-9" />{o.name}</p><p className="mt-3 text-silver">{o.lines.map((l) => <span key={l} className="block">{l}</span>)}</p></div>)}
        </address>
        <p className="mt-14 text-[0.9375rem] text-silver">© {new Date().getFullYear()} TridaPro. Report scores shown on this site are samples.</p>
      </div></footer>
    </>
  );
}

import type { RefObject } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);
const still = "(prefers-reduced-motion: no-preference)";

/** Eyes follow the pointer, faces blink, and blocks hop when touched. Works for anything on the page. */
export function useLife() {
  useGSAP(() => {
    gsap.matchMedia().add(still, () => {
      let queued = false, mx = 0, my = 0;
      const look = (e: PointerEvent) => {
        mx = e.clientX; my = e.clientY;
        if (queued) return;
        queued = true;
        requestAnimationFrame(() => {
          queued = false;
          // Read every position first, then write, so the browser lays out once.
          const eyes = [...document.querySelectorAll<SVGCircleElement>("[data-eye]")].map((el) => ({ el, r: el.parentElement!.getBoundingClientRect() })).filter(({ r }) => r.width && r.bottom > 0 && r.top < innerHeight);
          eyes.forEach(({ el, r }) => { const a = Math.atan2(my - r.top - r.height / 2, mx - r.left - r.width / 2), d = +el.getAttribute("r")! * 0.72; el.setAttribute("transform", `translate(${(Math.cos(a) * d).toFixed(2)} ${(Math.sin(a) * d).toFixed(2)})`); });
        });
      };
      const hop = (e: Event) => {
        const b = (e.target as Element).closest?.("[data-hop]");
        if (!b || gsap.isTweening(b)) return;
        gsap.timeline().to(b, { scaleY: 0.86, transformOrigin: "50% 100%", duration: 0.12 }).to(b, { scaleY: 1.14, duration: 0.2, ease: "power2.out" }).to(b, { scaleY: 1, duration: 0.7, ease: "elastic.out(1.1,.4)" });
      };
      let timer: gsap.core.Tween;
      const blink = () => {
        const faces = [...document.querySelectorAll("[data-face], [data-class]")].filter((f) => { const r = f.getBoundingClientRect(); return r.bottom > 0 && r.top < innerHeight; });
        if (faces.length) gsap.fromTo(gsap.utils.random(faces).querySelectorAll("[data-lid]"), { scaleY: 1 }, { scaleY: 0.08, transformOrigin: "50% 50%", duration: 0.07, yoyo: true, repeat: 1 });
        timer = gsap.delayedCall(gsap.utils.random(0.4, 1.4), blink);
      };
      blink();
      addEventListener("pointermove", look, { passive: true });
      document.addEventListener("pointerover", hop);
      document.addEventListener("click", hop);
      return () => { timer.kill(); removeEventListener("pointermove", look); document.removeEventListener("pointerover", hop); document.removeEventListener("click", hop); };
    });
  });
}

let visited = "";
/** Motion for the page being shown. The idea is always the same: things grow from the ground and settle. */
export function usePageMotion(main: RefObject<HTMLElement | null>, wipe: RefObject<HTMLElement | null>, page: string) {
  useGSAP(() => {
    gsap.matchMedia().add(still, () => {
      const all = <T extends Element>(s: string) => gsap.utils.toArray<T>(s, main.current);

      // After a page change, five blocks drop out of the way. They never block a click.
      if (wipe.current && visited && visited !== page) {
        gsap.set(wipe.current, { display: "grid" });
        gsap.fromTo(wipe.current.children, { yPercent: 0 }, { yPercent: 105, duration: 0.6, ease: "power3.in", stagger: 0.06, onComplete: () => { gsap.set(wipe.current, { display: "none" }); } });
      }
      const wait = visited && visited !== page ? 0.45 : 0.05;
      visited = page;

      // Headings: words hop up one after another. Headings that change on click are marked data-still.
      all<HTMLElement>("h1:not([data-still]), h2:not([data-still])").forEach((h) => {
        const top = h.tagName === "H1", split = SplitText.create(h, { type: "words" });
        gsap.from(split.words, { yPercent: 60, scaleY: 0.6, autoAlpha: 0, transformOrigin: "50% 100%", duration: 0.65, ease: "back.out(2)", stagger: 0.05, delay: top ? wait : 0, scrollTrigger: top ? undefined : { trigger: h, start: "top 88%" }, onComplete: () => split.revert() });
      });
      all("[data-pop]").forEach((d, i) => gsap.from(d, { scale: 0.86, rotation: i % 2 ? 3 : -3, duration: 0.8, ease: "back.out(1.8)", scrollTrigger: { trigger: d, start: "top 92%" } }));
      all("[data-turn]").forEach((g) => gsap.from(g, { rotation: -90, scale: 0.5, duration: 0.9, ease: "back.out(1.6)", scrollTrigger: { trigger: g, start: "top 88%" } }));
      all("[data-crowd]").forEach((c) => gsap.from(c.children, { yPercent: 112, duration: 1, stagger: 0.07, delay: c.closest("[data-first]") ? wait : 0, ease: "back.out(1.4)", scrollTrigger: { trigger: c, start: "top 96%" } }));
      all("[data-grow]").forEach((g) => gsap.from(g.children, { scaleY: 0, transformOrigin: "50% 100%", stagger: 0.12, duration: 0.9, ease: "back.out(1.7)", scrollTrigger: { trigger: g, start: "top 82%" } }));
      all("[data-needle]").forEach((g) => gsap.from(g, { rotation: -80, svgOrigin: "154 180", duration: 1.4, ease: "elastic.out(1,.45)", scrollTrigger: { trigger: g, start: "top 82%" } }));
      all<SVGPathElement>("[data-draw]").forEach((p) => gsap.fromTo(p, { strokeDasharray: 1, strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut", scrollTrigger: { trigger: p, start: "top 82%" } }));
      all("[data-class]").forEach((s) => {
        gsap.timeline({ scrollTrigger: { trigger: s, start: "top 70%" } }).from(s.querySelectorAll("[data-line]"), { autoAlpha: 0, x: -18, duration: 0.45, stagger: 0.4 }).from(s.querySelector("[data-under]"), { strokeDashoffset: 1, duration: 0.5 });
        gsap.to(s.querySelector("[data-wave]"), { rotation: 14, svgOrigin: "716 540", repeat: -1, yoyo: true, duration: 0.5, ease: "sine.inOut", scrollTrigger: { trigger: s, toggleActions: "play pause resume pause" } });
      });
    });
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }, { dependencies: [page], revertOnUpdate: true });
}

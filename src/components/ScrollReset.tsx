import { useLayoutEffect } from "react";
import { useLocation, useNavigationType } from "react-router";

const seen = new Map<string, number>();

/**
 * Sets the scroll position for each page: the top, the #target, or where the visitor was if they went back.
 * Render it before the page, so the position is right before any scroll animation is set up.
 */
export function ScrollReset() {
  const { key, pathname, hash } = useLocation();
  const type = useNavigationType();

  useLayoutEffect(() => {
    const back = type === "POP" ? seen.get(key) : undefined;
    const target = hash ? document.getElementById(hash.slice(1)) : null;
    if (back !== undefined) window.scrollTo(0, back);
    else if (type !== "POP" && !hash) window.scrollTo(0, 0);
    // The page itself mounts just after this, so a #target on a new page is found on the next frame.
    else if (target) target.scrollIntoView();
    else if (hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView());
  }, [key, pathname, hash, type]);

  // A layout effect, so it stops listening before the shorter next page can move the scroll position.
  useLayoutEffect(() => {
    const save = () => seen.set(key, window.scrollY);
    save();
    window.addEventListener("scroll", save, { passive: true });
    return () => window.removeEventListener("scroll", save);
  }, [key]);
  return null;
}

import { createContext, useContext, useEffect, useState } from "react";

export const SiteCtx = createContext({ lenis: null, ready: false });
export const useSite = () => useContext(SiteCtx);

export function useMedia(query) {
  const [m, setM] = useState(() => (typeof window !== "undefined" ? window.matchMedia(query).matches : false));
  useEffect(() => {
    const mq = window.matchMedia(query);
    const on = () => setM(mq.matches);
    on(); mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, [query]);
  return m;
}

// Smooth-scroll to an in-page anchor, through Lenis when it's running
export function scrollToId(lenis, id) {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, duration: 1.4 });
  else el.scrollIntoView({ behavior: "smooth" });
}

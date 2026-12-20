import { createContext, useContext, useEffect, useState } from "react";

export const SiteCtx = createContext({ lenis: null });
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
  const el = id === "top" ? 0 : document.getElementById(id);
  if (el == null) return;
  if (lenis) lenis.scrollTo(el, { offset: id === "top" ? 0 : -64, duration: 1.2 });
  else if (el === 0) window.scrollTo({ top: 0, behavior: "smooth" });
  else el.scrollIntoView({ behavior: "smooth" });
}

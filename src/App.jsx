import { useCallback, useEffect, useState } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import Lenis from "lenis";
import { SiteCtx, useMedia } from "./hooks/useSite";
import Preloader from "./components/Preloader";
import Cursor from "./components/Cursor";
import { TopNav, MobileDock } from "./components/Nav";
import Hero from "./components/Hero";
import Ticker from "./components/Ticker";
import Statement from "./components/Statement";
import Work from "./components/Work";
import CaseView from "./components/CaseView";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

const seen = () => { try { return sessionStorage.getItem("aw-seen") === "1"; } catch { return false; } };
const rectOf = (el) => { const r = el.getBoundingClientRect(); return { top: r.top, left: r.left, width: r.width, height: r.height }; };

export default function App() {
  const mobile = useMedia("(max-width: 760px)");
  const fine = useMedia("(hover: hover) and (pointer: fine)");
  const reduce = useReducedMotion();
  const [loaded, setLoaded] = useState(() => seen() || !!reduce);
  const [lenis, setLenis] = useState(null);
  const [open, setOpen] = useState({ id: null, rect: null, exit: null });

  // smooth scrolling
  useEffect(() => {
    if (reduce) return;
    const l = new Lenis({ lerp: 0.09, smoothWheel: true, syncTouch: false });
    let raf;
    const loop = (t) => { l.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    setLenis(l);
    return () => { cancelAnimationFrame(raf); l.destroy(); setLenis(null); };
  }, [reduce]);

  useEffect(() => { if (loaded) { try { sessionStorage.setItem("aw-seen", "1"); } catch { /* private mode */ } } }, [loaded]);

  // lock the page while the preloader or a case view is up
  useEffect(() => {
    const lock = !loaded || !!open.id;
    if (lenis) lock ? lenis.stop() : lenis.start();
    document.documentElement.classList.toggle("is-locked", lock);
  }, [loaded, open.id, lenis]);

  const onOpen = useCallback((id, el) => setOpen({ id, rect: rectOf(el), exit: null }), []);
  const onClose = useCallback(() => {
    setOpen((o) => {
      // shrink back into the card of whichever build is showing, if it's on screen
      const el = document.querySelector(`[data-card="${o.id}"]`);
      let exit = o.rect;
      if (el) {
        const r = rectOf(el);
        if (r.left < window.innerWidth && r.left + r.width > 0 && r.top < window.innerHeight && r.top + r.height > 0) exit = r;
      }
      return { id: null, rect: o.rect, exit };
    });
  }, []);
  const onSwitch = useCallback((id) => setOpen((o) => ({ ...o, id })), []);

  return (
    <SiteCtx.Provider value={{ lenis, ready: loaded }}>
      <MotionConfig reducedMotion="user">
        {!loaded && <Preloader onDone={() => setLoaded(true)} />}
        {fine && !mobile && <Cursor />}
        {mobile ? <MobileDock /> : <TopNav />}
        <main>
          <Hero ready={loaded} mobile={mobile} />
          <Ticker />
          <Statement />
          <Work mobile={mobile} onOpen={onOpen} />
          <Experience />
          <Contact />
        </main>
        <CaseView openId={open.id} origin={open.rect} exitTo={open.exit} onClose={onClose} onSwitch={onSwitch} mobile={mobile} />
      </MotionConfig>
    </SiteCtx.Provider>
  );
}

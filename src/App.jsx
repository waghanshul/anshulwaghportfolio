import { useCallback, useEffect, useState } from "react";
import { MotionConfig, useReducedMotion } from "motion/react";
import Lenis from "lenis";
import { SiteCtx, useMedia } from "./hooks/useSite";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Morph from "./components/Morph";
import Slogan from "./components/Slogan";
import Work from "./components/Work";
import CaseView from "./components/CaseView";
import Experience from "./components/Experience";
import Contact from "./components/Contact";

export default function App() {
  const mobile = useMedia("(max-width: 760px)");
  const reduce = useReducedMotion();
  const [lenis, setLenis] = useState(null);
  const [openId, setOpenId] = useState(null);

  // smooth scrolling
  useEffect(() => {
    if (reduce) return;
    const l = new Lenis({ lerp: 0.085, smoothWheel: true, syncTouch: false });
    let raf;
    const loop = (t) => { l.raf(t); raf = requestAnimationFrame(loop); };
    raf = requestAnimationFrame(loop);
    setLenis(l);
    return () => { cancelAnimationFrame(raf); l.destroy(); setLenis(null); };
  }, [reduce]);

  // lock the page while a project is open
  useEffect(() => {
    if (lenis) openId ? lenis.stop() : lenis.start();
    document.documentElement.classList.toggle("is-locked", !!openId);
  }, [openId, lenis]);

  const onClose = useCallback(() => setOpenId(null), []);

  return (
    <SiteCtx.Provider value={{ lenis }}>
      <MotionConfig reducedMotion="user">
        <Nav mobile={mobile} />
        <main>
          <Hero />
          <Morph mobile={mobile} />
          <Work mobile={mobile} onOpen={setOpenId} />
          <Slogan />
          <Experience />
          <Contact />
        </main>
        <CaseView openId={openId} onClose={onClose} onSwitch={setOpenId} mobile={mobile} />
      </MotionConfig>
    </SiteCtx.Provider>
  );
}

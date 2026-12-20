import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react";
import { useSite, scrollToId } from "../hooks/useSite";
import { CONTACT } from "../data/projects";

const LINKS = [["work", "Work"], ["experience", "Experience"], ["contact", "Contact"]];
const EASE = [0.22, 1, 0.36, 1];

function useActive() {
  const [active, setActive] = useState(null);
  useEffect(() => {
    const els = LINKS.map(([id]) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) setActive(en.target.id); });
    }, { rootMargin: "-45% 0px -50% 0px" });
    els.forEach((e) => io.observe(e));
    return () => io.disconnect();
  }, []);
  return active;
}

// A quiet top bar. It steps out of the way when you scroll down and comes back when you scroll up.
export default function Nav({ mobile }) {
  const { lenis } = useSite();
  const active = useActive();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  const [menu, setMenu] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 480 && !menu);
    setSolid(v > 8);
  });
  const go = (id) => (e) => { e.preventDefault(); setMenu(false); scrollToId(lenis, id); };

  return (
    <motion.header
      className={`nav ${solid || menu ? "is-solid" : ""} ${menu ? "is-open" : ""}`}
      animate={{ y: hidden ? "-100%" : "0%" }}
      transition={{ duration: 0.4, ease: EASE }}
    >
      <div className="nav-bar">
        <a className="nav-name" href="#top" onClick={go("top")}>Anshul Wagh</a>
        {!mobile && (
          <nav className="nav-links" aria-label="Sections">
            {LINKS.map(([id, label]) => (
              <a key={id} href={`#${id}`} className={active === id ? "is-active" : ""} onClick={go(id)}>
                {active === id && <motion.i layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                <span>{label}</span>
              </a>
            ))}
          </nav>
        )}
        {mobile ? (
          <button className="nav-menu" onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="nav-sheet">
            {menu ? "Close" : "Menu"}
          </button>
        ) : (
          <a className="btn btn-small" href={CONTACT.resume} target="_blank" rel="noopener">Resume</a>
        )}
      </div>

      <AnimatePresence>
        {mobile && menu && (
          <motion.nav
            id="nav-sheet"
            className="nav-sheet"
            aria-label="Sections"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
          >
            <div className="nav-sheet-inner">
              {LINKS.map(([id, label]) => <a key={id} href={`#${id}`} onClick={go(id)}>{label}</a>)}
              <a href={CONTACT.resume} target="_blank" rel="noopener">Resume</a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}

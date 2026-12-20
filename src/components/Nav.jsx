import { useEffect, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "motion/react";
import { Layers, Briefcase, Send, FileText } from "lucide-react";
import { useSite, scrollToId } from "../hooks/useSite";
import { CONTACT } from "../data/projects";
import Magnetic from "./Magnetic";

const LINKS = [["work", "Work"], ["experience", "Experience"], ["contact", "Contact"]];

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

function PuneClock() {
  const fmt = () => new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: false, timeZone: "Asia/Kolkata" }).format(new Date());
  const [t, setT] = useState(fmt);
  useEffect(() => { const i = setInterval(() => setT(fmt()), 15000); return () => clearInterval(i); }, []);
  return <span className="clock"><i className="live" />Pune <span className="tnum">{t}</span> IST</span>;
}

// Desktop: a top bar that hides on scroll down and returns on scroll up.
export function TopNav() {
  const { lenis } = useSite();
  const active = useActive();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [solid, setSolid] = useState(false);
  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 400);
    setSolid(v > 40);
  });
  return (
    <motion.header className={`topnav ${solid ? "is-solid" : ""}`} animate={{ y: hidden ? "-110%" : "0%" }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
      <a className="brand" href="#top" onClick={(e) => { e.preventDefault(); lenis ? lenis.scrollTo(0, { duration: 1.4 }) : window.scrollTo({ top: 0, behavior: "smooth" }); }}>
        <span className="brand-mark">AW</span><span className="brand-name">Anshul Wagh</span>
      </a>
      <nav aria-label="Sections">
        {LINKS.map(([id, label]) => (
          <a key={id} href={`#${id}`} className={active === id ? "is-active" : ""} onClick={(e) => { e.preventDefault(); scrollToId(lenis, id); }}>
            {label}
            {active === id && <motion.i layoutId="nav-pill" className="nav-pill" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
          </a>
        ))}
      </nav>
      <div className="topnav-right">
        <PuneClock />
        <Magnetic><a className="btn btn-ghost-light" href={CONTACT.resume} target="_blank" rel="noopener">Resume</a></Magnetic>
      </div>
    </motion.header>
  );
}

// Mobile: a floating dock in thumb reach, with a sliding highlight.
export function MobileDock() {
  const { lenis } = useSite();
  const active = useActive();
  const items = [["work", "Work", Layers], ["experience", "Experience", Briefcase], ["contact", "Contact", Send]];
  return (
    <motion.nav className="dock" aria-label="Sections" initial={{ y: 120 }} animate={{ y: 0 }} transition={{ delay: 0.6, type: "spring", stiffness: 260, damping: 26 }}>
      {items.map(([id, label, Icon]) => (
        <a key={id} href={`#${id}`} className={active === id ? "is-active" : ""} onClick={(e) => { e.preventDefault(); scrollToId(lenis, id); }}>
          {active === id && <motion.i layoutId="dock-pill" className="dock-pill" transition={{ type: "spring", stiffness: 420, damping: 32 }} />}
          <Icon size={18} strokeWidth={1.8} /><span>{label}</span>
        </a>
      ))}
      <a href={CONTACT.resume} target="_blank" rel="noopener"><FileText size={18} strokeWidth={1.8} /><span>Resume</span></a>
    </motion.nav>
  );
}

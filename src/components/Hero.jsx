import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate, useReducedMotion } from "motion/react";
import { useSite, scrollToId } from "../hooks/useSite";
import { CONTACT, STATS } from "../data/projects";

const EASE = [0.22, 1, 0.36, 1];
const item = { h: { opacity: 0, y: 18 }, s: { opacity: 1, y: 0, transition: { duration: 0.9, ease: EASE } } };

// Counts up once, the first time it scrolls into view
function Counter({ value, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduce = useReducedMotion();
  const [n, setN] = useState(reduce ? value : 0);
  useEffect(() => {
    if (!inView || reduce) return;
    const c = animate(0, value, { duration: 1.6, ease: [0.16, 1, 0.3, 1], onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, value, reduce]);
  return <span ref={ref} className="tnum">{n.toLocaleString("en-US")}{suffix}</span>;
}

export default function Hero() {
  const { lenis } = useSite();
  return (
    <section className="hero" id="top">
      <motion.div className="hero-text" initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } } }}>
        <motion.p className="hero-role" variants={item}>Associate Product Manager at InCred Money, Pune</motion.p>
        <motion.h1 variants={item}>Anshul Wagh</motion.h1>
        <motion.p className="hero-lede" variants={item}>
          I build fintech products across KYC, wealth, lending and payments. Before I write the PRD, I usually build a working version to test the idea.
        </motion.p>
        <motion.div className="hero-cta" variants={item}>
          <a className="btn btn-dark" href="#work" onClick={(e) => { e.preventDefault(); scrollToId(lenis, "work"); }}>See my work</a>
          <a className="btn btn-line" href={CONTACT.resume} target="_blank" rel="noopener">Download resume</a>
        </motion.div>
      </motion.div>

      <motion.figure
        className="hero-photo"
        initial={{ opacity: 0, scale: 1.04 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.1 }}
      >
        <img src="/assets/portrait.webp" alt="Anshul Wagh" width="731" height="585" fetchpriority="high" />
      </motion.figure>

      <ul className="stats" aria-label="Highlights">
        {STATS.map((s) => (
          <li key={s.label}>
            <b><Counter value={s.value} suffix={s.suffix} /></b>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

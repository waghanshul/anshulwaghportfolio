import { useEffect, useRef, useState } from "react";
import { motion, useInView, animate, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ShieldCheck, Landmark, CreditCard, LineChart } from "lucide-react";
import { useSite, scrollToId } from "../hooks/useSite";
import { CONTACT, STATS } from "../data/projects";

const EASE = [0.22, 1, 0.36, 1];
const item = { h: { opacity: 0, y: 22 }, s: { opacity: 1, y: 0, transition: { duration: 1, ease: EASE } } };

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

// Small circles that pop in around the portrait, then drift at their own speed as you scroll
const BUBBLES = [
  { label: "KYC", Icon: ShieldCheck, cls: "b1", speed: -90, delay: 0.7 },
  { label: "Payments", Icon: CreditCard, cls: "b2", speed: -160, delay: 0.82 },
  { label: "Lending", Icon: Landmark, cls: "b3", speed: -40, delay: 0.94 },
  { label: "Wealth", Icon: LineChart, cls: "b4", speed: -120, delay: 1.06 },
];

function Bubble({ b, scrollY }) {
  const y = useTransform(scrollY, [0, 700], [0, b.speed]);
  return (
    <motion.div className={`bubble ${b.cls}`} style={{ y }}>
      <motion.div
        className="bubble-in"
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 18, delay: b.delay }}
      >
        <b.Icon size={22} strokeWidth={1.8} aria-hidden="true" />
        <span>{b.label}</span>
      </motion.div>
    </motion.div>
  );
}

export default function Hero() {
  const { lenis } = useSite();
  const { scrollY } = useScroll();
  const discY = useTransform(scrollY, [0, 700], [0, 70]);

  return (
    <section className="hero" id="top">
      <motion.div className="hero-text" initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } } }}>
        <motion.p className="pill-label" variants={item}>Open to product roles in fintech</motion.p>
        <motion.h1 variants={item}>Anshul Wagh</motion.h1>
        <motion.p className="hero-role" variants={item}>Associate Product Manager at InCred Money, Pune</motion.p>
        <motion.p className="hero-lede" variants={item}>
          I build fintech products across KYC, wealth, lending and payments. Before I write the PRD, I usually build a working version to test the idea.
        </motion.p>
        <motion.div className="hero-cta" variants={item}>
          <a className="btn btn-dark" href="#work" onClick={(e) => { e.preventDefault(); scrollToId(lenis, "work"); }}>See my work</a>
          <a className="btn btn-line" href={CONTACT.resume} target="_blank" rel="noopener">Download resume</a>
        </motion.div>
      </motion.div>

      <div className="portrait" aria-label="Portrait of Anshul Wagh" role="img">
        <motion.div className="portrait-group" style={{ y: discY }}>
          <motion.div
            className="portrait-disc"
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.3, ease: EASE, delay: 0.1 }}
          />
          {/* the same photo twice: one clipped by the disc, one showing only the head above it */}
          <motion.div className="portrait-photo" initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1.2, ease: EASE, delay: 0.4 }}>
            <div className="portrait-in-disc"><img src="/assets/portrait.webp" alt="" width="731" height="585" fetchpriority="high" /></div>
            <div className="portrait-above"><img src="/assets/portrait.webp" alt="" width="731" height="585" /></div>
          </motion.div>
        </motion.div>
        {BUBBLES.map((b) => <Bubble key={b.label} b={b} scrollY={scrollY} />)}
      </div>

      <ul className="stats" aria-label="Highlights">
        {STATS.map((s) => (
          <li key={s.label}>
            <b><i className="stat-pill" aria-hidden="true" /><Counter value={s.value} suffix={s.suffix} /></b>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { ArrowDownRight, Mail } from "lucide-react";
import FlowField from "./FlowField";
import Magnetic from "./Magnetic";
import { useSite, scrollToId } from "../hooks/useSite";
import { CONTACT } from "../data/projects";

const EASE = [0.22, 1, 0.36, 1];

// One word of the name. Letters rise from a mask and stretch from condensed to extended;
// hovering a letter squashes it and lets it spring back.
function KineticWord({ word, delay = 0, ready, className = "", wdth }) {
  return (
    <motion.span className={`kword ${className}`} style={{ "--wdth": wdth }} aria-hidden="true">
      {word.split("").map((ch, i) => (
        <span className="kmask" key={i}>
          <motion.span
            className="kletter"
            initial={{ y: "105%", "--l": 62 }}
            animate={ready ? { y: "0%", "--l": 125 } : {}}
            transition={{ y: { duration: 1, ease: EASE, delay: delay + i * 0.06 }, "--l": { duration: 1.6, ease: EASE, delay: delay + 0.25 + i * 0.06 } }}
            whileHover={{ "--l": 62, transition: { type: "spring", stiffness: 500, damping: 12 } }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export default function Hero({ ready, mobile }) {
  const { lenis } = useSite();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 24, mass: 0.3 });
  const y1 = useTransform(p, [0, 1], ["0%", "-40%"]);
  const y2 = useTransform(p, [0, 1], ["0%", "-12%"]);
  const photoY = useTransform(p, [0, 1], ["0%", "-22%"]);
  const photoS = useTransform(p, [0, 1], [1, 1.08]);
  const fade = useTransform(p, [0, 0.6], [1, 0]);
  const squeeze = useTransform(p, [0, 0.8], [1, 0.82]); // the name compresses as you leave

  return (
    <section className="hero" ref={ref} id="top">
      <FlowField />
      <div className="hero-grain" aria-hidden="true" />

      <motion.div className="hero-meta" style={{ opacity: fade }}>
        <motion.span initial={{ opacity: 0, y: 12 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.9, duration: 0.6, ease: EASE }}>
          Associate Product Manager at InCred Money
        </motion.span>
        <motion.span initial={{ opacity: 0, y: 12 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1, duration: 0.6, ease: EASE }}>
          KYC, wealth, lending and payments
        </motion.span>
      </motion.div>

      <h1 className="hero-name" aria-label="Anshul Wagh">
        <motion.span className="line line-1" style={{ y: y1, scaleX: squeeze }}>
          <KineticWord word="ANSHUL" ready={ready} delay={0.05} />
        </motion.span>
        <motion.span className="line line-2" style={{ y: y2, scaleX: squeeze }}>
          <KineticWord word="WAGH" ready={ready} delay={0.25} />
        </motion.span>
      </h1>

      <motion.div className="hero-photo" style={{ y: photoY, scale: photoS }}>
        <motion.span className="sun" initial={{ scale: 0 }} animate={ready ? { scale: 1 } : {}} transition={{ delay: 0.6, type: "spring", stiffness: 120, damping: 16 }} />
        <motion.img
          src="/assets/photo.webp" alt="Anshul Wagh" width="731" height="854"
          initial={{ opacity: 0, y: 60 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 0.45, duration: 1.1, ease: EASE }}
        />
      </motion.div>

      <motion.div className="hero-foot" style={{ opacity: fade }}>
        <motion.p className="hero-tag" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.1, duration: 0.8, ease: EASE }}>
          Fintech PM who builds the proof, not just the PRD.
        </motion.p>
        <motion.div className="hero-cta" initial={{ opacity: 0, y: 20 }} animate={ready ? { opacity: 1, y: 0 } : {}} transition={{ delay: 1.25, duration: 0.8, ease: EASE }}>
          <Magnetic><a className="btn btn-orange" href="#work" onClick={(e) => { e.preventDefault(); scrollToId(lenis, "work"); }}>See the work <ArrowDownRight size={18} /></a></Magnetic>
          <Magnetic><a className="btn btn-ghost-light" href={`mailto:${CONTACT.email}`}>Email me <Mail size={16} /></a></Magnetic>
        </motion.div>
      </motion.div>

      {!mobile && (
        <motion.div className="scroll-cue" style={{ opacity: fade }} aria-hidden="true">
          <motion.i animate={{ y: ["-100%", "100%"] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }} />
        </motion.div>
      )}
    </section>
  );
}

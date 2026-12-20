import { useEffect, useRef, useState } from "react";
import { motion, animate } from "motion/react";

// First visit per session: a settlement counter (PDNG → ACSC, the ISO 20022 statuses
// for "pending" and "settled"), then a curtain lifts. Skipped on repeat visits and for reduced motion.
export default function Preloader({ onDone }) {
  const [status, setStatus] = useState("PDNG");
  const [leaving, setLeaving] = useState(false);
  const num = useRef(null);

  useEffect(() => {
    const c = animate(0, 100, {
      duration: 1.5,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => { if (num.current) num.current.textContent = String(Math.round(v)).padStart(3, "0"); },
      onComplete: () => {
        setStatus("ACSC");
        setTimeout(() => { setLeaving(true); }, 380);
      },
    });
    return () => c.stop();
  }, []);

  return (
    <motion.div
      className="preloader"
      initial={{ clipPath: "inset(0 0 0% 0)" }}
      animate={leaving ? { clipPath: "inset(0 0 100% 0)" } : {}}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      onAnimationComplete={() => leaving && onDone()}
    >
      <div className="pre-top">
        <span>Anshul Wagh</span>
        <span>Fintech product manager</span>
      </div>
      <div className="pre-count">
        <span ref={num} className="tnum">000</span>
      </div>
      <div className="pre-status">
        <motion.span key={status} initial={{ y: "100%" }} animate={{ y: "0%" }} transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }} className={status === "ACSC" ? "ok" : ""}>
          {status === "ACSC" ? "ACSC · settled" : "PDNG · settling"}
        </motion.span>
      </div>
    </motion.div>
  );
}

import { useEffect, useRef } from "react";
import { motion, AnimatePresence, useDragControls } from "motion/react";
import { X, ArrowUpRight, ArrowRight } from "lucide-react";
import { PROJECTS } from "../data/projects";
import Explainer from "./explainer/Explainer";

const EASE = [0.76, 0, 0.24, 1];

function Body({ p, i, onNext, onClose }) {
  const next = PROJECTS[(i + 1) % PROJECTS.length];
  return (
    <div className="case-inner">
      <header className="case-head">
        <span className="case-num tnum">{String(i + 1).padStart(2, "0")} / {String(PROJECTS.length).padStart(2, "0")}</span>
        <span className="case-meta">{p.kind}, {p.domain}</span>
        <button className="case-close" onClick={onClose} aria-label="Close" data-cursor="Close"><X size={22} /></button>
      </header>

      <div className="case-grid">
        <motion.div className="case-title" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <h2>{p.name}</h2>
          <p>{p.line}</p>
          <span className="metric metric-lg">{p.metric}</span>
        </motion.div>

        <motion.div className="case-explainer" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
          <Explainer key={p.id} id={p.id} steps={p.steps} />
        </motion.div>

        <motion.dl className="case-story" initial="h" animate="s" variants={{ s: { transition: { staggerChildren: 0.08, delayChildren: 0.6 } } }}>
          {[["Problem", p.problem], ["What I did", p.did], ["Result", p.result]].map(([k, v]) => (
            <motion.div key={k} variants={{ h: { opacity: 0, y: 20 }, s: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}>
              <dt>{k}</dt><dd>{v}</dd>
            </motion.div>
          ))}
          <motion.div className="case-tags" variants={{ h: { opacity: 0 }, s: { opacity: 1 } }}>
            {p.tags.map((t) => <span key={t}>{t}</span>)}
          </motion.div>
          {p.link && (
            <motion.a variants={{ h: { opacity: 0 }, s: { opacity: 1 } }} className="btn btn-orange" href={p.link.href} target="_blank" rel="noopener">
              {p.link.label} <ArrowUpRight size={18} />
            </motion.a>
          )}
        </motion.dl>
      </div>

      <button className="case-next" onClick={onNext} data-cursor="Next">
        <span>Next build</span>
        <b>{next.name}</b>
        <ArrowRight size={28} />
      </button>
    </div>
  );
}

// Desktop: the case view grows out of the clicked card (a clip-path reveal from the card's box).
// Mobile: a bottom sheet you can drag down to close.
export default function CaseView({ openId, origin, exitTo, onClose, onSwitch, mobile }) {
  const i = PROJECTS.findIndex((x) => x.id === openId);
  const p = PROJECTS[i];
  const scroller = useRef(null);
  const drag = useDragControls();

  useEffect(() => {
    if (!p) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [p, onClose]);
  useEffect(() => { scroller.current?.scrollTo({ top: 0 }); }, [openId]);

  const fallback = { top: window.innerHeight * 0.3, left: window.innerWidth * 0.3, width: window.innerWidth * 0.4, height: window.innerHeight * 0.4 };
  const toInset = (r) => `inset(${r.top}px ${window.innerWidth - r.left - r.width}px ${window.innerHeight - r.top - r.height}px ${r.left}px round 28px)`;
  const inset = toInset(origin || fallback);
  const exitInset = toInset(exitTo || origin || fallback);
  const next = () => onSwitch(PROJECTS[(i + 1) % PROJECTS.length].id);

  return (
    <AnimatePresence custom={exitInset}>
      {p && !mobile && (
        <motion.div
          key="case"
          className="case"
          role="dialog" aria-modal="true" aria-label={p.name}
          custom={exitInset}
          variants={{ exit: (c) => ({ clipPath: c, transition: { duration: 0.7, ease: EASE } }) }}
          initial={{ clipPath: inset }}
          animate={{ clipPath: "inset(0px 0px 0px 0px round 0px)" }}
          exit="exit"
          transition={{ duration: 0.85, ease: EASE }}
          ref={scroller}
          data-lenis-prevent
        >
          <AnimatePresence mode="wait">
            <motion.div key={p.id} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}>
              <Body p={p} i={i} onNext={next} onClose={onClose} />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      )}

      {p && mobile && (
        <motion.div key="sheet-wrap" className="sheet-wrap" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <div className="sheet-backdrop" onClick={onClose} />
          <motion.div
            className="sheet"
            role="dialog" aria-modal="true" aria-label={p.name}
            initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
            transition={{ type: "spring", stiffness: 300, damping: 34 }}
            drag="y" dragControls={drag} dragListener={false}
            dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }}
            onDragEnd={(_, info) => { if (info.offset.y > 120 || info.velocity.y > 600) onClose(); }}
          >
            <div className="sheet-grab" onPointerDown={(e) => drag.start(e)} aria-hidden="true"><i /></div>
            <div className="sheet-scroll" ref={scroller} data-lenis-prevent>
              <AnimatePresence mode="wait">
                <motion.div key={p.id} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.35 }}>
                  <Body p={p} i={i} onNext={next} onClose={onClose} />
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

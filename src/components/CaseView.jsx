import { useEffect, useRef } from "react";
import { motion, AnimatePresence, useDragControls } from "motion/react";
import { X, ArrowUpRight } from "lucide-react";
import { PROJECTS, GROUPS } from "../data/projects";
import Explainer from "./explainer/Explainer";

const EASE = [0.22, 1, 0.36, 1];
const ORDER = GROUPS.flatMap((g) => g.ids);
const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

function Body({ p, onNext, onClose }) {
  const i = ORDER.indexOf(p.id);
  const next = byId[ORDER[(i + 1) % ORDER.length]];
  return (
    <div className="case-inner">
      <header className="case-head">
        <p className="case-meta"><span>{p.domain}</span><span>{p.kind}</span></p>
        <button className="case-close" onClick={onClose} aria-label="Close"><X size={20} /></button>
      </header>

      <div className="case-intro">
        <h2>{p.name}</h2>
        <p>{p.line}</p>
      </div>

      <Explainer key={p.id} id={p.id} steps={p.steps} />

      <dl className="case-story">
        <div><dt>Problem</dt><dd>{p.problem}</dd></div>
        <div><dt>What I did</dt><dd>{p.did}</dd></div>
        <div><dt>Result</dt><dd>{p.result}</dd></div>
      </dl>

      <div className="case-extra">
        <ul className="tags" aria-label="Topics">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        {p.link && <a className="btn btn-line btn-small" href={p.link.href} target="_blank" rel="noopener">{p.link.label} <ArrowUpRight size={16} /></a>}
      </div>

      <button className="case-next" onClick={onNext}>
        <span>Next project</span>
        <b>{next.name}</b>
      </button>
    </div>
  );
}

// Desktop: a panel that rises over a dimmed page. Mobile: a bottom sheet you can drag down to close.
export default function CaseView({ openId, onClose, onSwitch, mobile }) {
  const p = byId[openId];
  const scroller = useRef(null);
  const drag = useDragControls();

  useEffect(() => {
    if (!p) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [p, onClose]);
  useEffect(() => { scroller.current?.scrollTo({ top: 0, behavior: "smooth" }); }, [openId]);

  const next = () => onSwitch(ORDER[(ORDER.indexOf(openId) + 1) % ORDER.length]);
  const content = p && (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
        <Body p={p} onNext={next} onClose={onClose} />
      </motion.div>
    </AnimatePresence>
  );

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          key="overlay"
          className={mobile ? "sheet-wrap" : "modal-wrap"}
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="backdrop" onClick={onClose} />
          {mobile ? (
            <motion.div
              className="sheet"
              role="dialog" aria-modal="true" aria-label={p.name}
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 36 }}
              drag="y" dragControls={drag} dragListener={false}
              dragConstraints={{ top: 0, bottom: 0 }} dragElastic={{ top: 0, bottom: 0.6 }}
              onDragEnd={(_, info) => { if (info.offset.y > 120 || info.velocity.y > 600) onClose(); }}
            >
              <div className="sheet-grab" onPointerDown={(e) => drag.start(e)} aria-hidden="true"><i /></div>
              <div className="sheet-scroll" ref={scroller} data-lenis-prevent>{content}</div>
            </motion.div>
          ) : (
            <motion.div
              className="modal"
              role="dialog" aria-modal="true" aria-label={p.name}
              ref={scroller} data-lenis-prevent
              initial={{ opacity: 0, y: 40, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24, scale: 0.98, transition: { duration: 0.25, ease: EASE } }}
              transition={{ duration: 0.55, ease: EASE }}
            >
              {content}
            </motion.div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

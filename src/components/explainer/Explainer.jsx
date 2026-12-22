import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "motion/react";
import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { LiveCtx } from "./kit";
import TransactIQ from "./scenes/TransactIQ";
import Unibo from "./scenes/Unibo";
import Bullion from "./scenes/Bullion";
import IFSL from "./scenes/IFSL";
import Analytics from "./scenes/Analytics";
import Indus from "./scenes/Indus";
import PledgeAlpha from "./scenes/PledgeAlpha";
import BearPrint from "./scenes/BearPrint";
import Tradeo from "./scenes/Tradeo";

export const SCENES = { transactiq: TransactIQ, unibo: Unibo, bullion: Bullion, ifsl: IFSL, analytics: Analytics, indus: Indus, pledgealpha: PledgeAlpha, bearprint: BearPrint, tradeo: Tradeo };
const DUR = 3800; // ms per scene

/**
 * Plays a project's explainer scene by scene.
 * compact: card preview (no controls, plays only while `playing`).
 */
export default function Explainer({ id, steps, playing = true, compact = false, initialStep = 0 }) {
  const Scene = SCENES[id];
  const reduce = useReducedMotion();
  const [step, setStep] = useState(initialStep);
  const [paused, setPaused] = useState(false);
  const [cycle, setCycle] = useState(0); // restarts the progress bar
  const n = steps.length;
  const auto = playing && !paused && !(reduce && !compact);

  useEffect(() => {
    if (!auto) return;
    const t = setTimeout(() => { setStep((s) => (s + 1) % n); setCycle((c) => c + 1); }, DUR);
    return () => clearTimeout(t);
  }, [auto, step, n, cycle]);

  // when a card stops playing, rest on its most telling scene
  useEffect(() => { if (compact && !playing) setStep(initialStep); }, [compact, playing, initialStep]);

  const go = (d) => { setStep((s) => (s + d + n) % n); setCycle((c) => c + 1); };
  const root = useRef(null);

  if (compact) {
    return (
      <div className="explainer is-compact" aria-hidden="true">
        <LiveCtx.Provider value={!compact || playing}><Scene step={step} key={`${id}-${playing ? "p" : "s"}`} /></LiveCtx.Provider>
      </div>
    );
  }

  return (
    <div
      ref={root}
      className="explainer"
      tabIndex={0}
      aria-roledescription="animated explainer"
      aria-label={`How ${id} works`}
      onKeyDown={(e) => { if (e.key === "ArrowRight") go(1); if (e.key === "ArrowLeft") go(-1); if (e.key === " ") { e.preventDefault(); setPaused((p) => !p); } }}
    >
      <div className="bars" aria-hidden="true">
        {steps.map((_, i) => (
          <span key={i} className="bar" onClick={() => { setStep(i); setCycle((c) => c + 1); }}>
            {i < step && <i style={{ width: "100%" }} />}
            {i === step && (
              <motion.i
                key={cycle}
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: auto ? DUR / 1000 : 0, ease: "linear" }}
              />
            )}
          </span>
        ))}
      </div>

      <Scene step={step} />

      <div className="explainer-foot">
        <div className="caption" aria-live="polite">
          <span className="caption-n tnum">{String(step + 1).padStart(2, "0")}/{String(n).padStart(2, "0")}</span>
          <AnimatePresence mode="wait">
            <motion.p key={step} initial={{ opacity: 0, y: 8, filter: "blur(4px)" }} animate={{ opacity: 1, y: 0, filter: "blur(0px)" }} exit={{ opacity: 0, y: -6, filter: "blur(4px)" }} transition={{ duration: 0.35 }}>
              {steps[step]}
            </motion.p>
          </AnimatePresence>
        </div>
        <div className="controls">
          <button type="button" onClick={() => go(-1)} aria-label="Previous scene"><ChevronLeft size={18} /></button>
          <button type="button" onClick={() => setPaused((p) => !p)} aria-label={paused ? "Play" : "Pause"}>{paused ? <Play size={16} /> : <Pause size={16} />}</button>
          <button type="button" onClick={() => go(1)} aria-label="Next scene"><ChevronRight size={18} /></button>
        </div>
      </div>
    </div>
  );
}

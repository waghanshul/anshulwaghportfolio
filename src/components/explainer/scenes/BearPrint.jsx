import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Stage, At, Reveal, Count, EASE } from "../kit";

const COLS = 10, ROWS = 5;
function useHeat(active, bias) {
  const [cells, setCells] = useState(() => Array.from({ length: COLS * ROWS }, () => Math.random() < 0.5));
  useEffect(() => {
    if (!active) return;
    const t = setInterval(() => setCells((c) => c.map(() => Math.random() < bias)), 700);
    return () => clearInterval(t);
  }, [active, bias]);
  return cells;
}

// % of stocks that fell each day: rising breadth weakness
const SERIES = [38, 42, 35, 47, 44, 52, 49, 58, 61, 57, 66, 72];
const W = 100, H = 50, TH = 65;
const pt = (v, i) => [(i / (SERIES.length - 1)) * W, H - (v / 100) * H];
const PATH = SERIES.map((v, i) => `${i ? "L" : "M"}${pt(v, i).join(" ")}`).join(" ");

export default function BearPrint({ step }) {
  const cells = useHeat(step === 0, 0.55);
  const fear = step >= 1;
  return (
    <Stage>
      {/* market heatmap */}
      <At x={4} y={8} w={40} h={40} className="panel">
        <div className="panel-head">Today’s market</div>
        <div className="heat">
          {cells.map((down, i) => (
            <motion.i key={i} animate={{ backgroundColor: (step >= 2 ? i % 10 < 7 : down) ? "#DE6E68" : "#4EBA87" }} transition={{ duration: 0.4 }} />
          ))}
        </div>
      </At>

      {/* fear & greed */}
      <At x={4} y={54} w={40} h={38} className="panel">
        <div className="panel-head">Fear and greed</div>
        <div className="fg">
          <svg viewBox="0 0 100 52">
            <defs><linearGradient id="fg" x1="0" x2="1"><stop offset="0" stopColor="#DE6E68" /><stop offset=".5" stopColor="#D6A652" /><stop offset="1" stopColor="#4EBA87" /></linearGradient></defs>
            <path d="M10 48 A40 40 0 0 1 90 48" fill="none" stroke="url(#fg)" strokeWidth="7" strokeLinecap="round" />
          </svg>
          <motion.i className="needle" initial={false} animate={{ rotate: fear ? (step >= 2 ? -62 : -35) : 10 }} transition={{ type: "spring", stiffness: 120, damping: 12 }} />
          <b>{step >= 2 ? "Extreme fear" : fear ? "Fear" : "Neutral"}</b>
        </div>
      </At>

      {/* index chart */}
      <At x={50} y={8} w={46} h={50} className="panel">
        <div className="panel-head">BearPrint Index, % of stocks down</div>
        <svg viewBox={`0 0 ${W} ${H}`} className="chart" preserveAspectRatio="none">
          <line x1="0" x2={W} y1={H - (TH / 100) * H} y2={H - (TH / 100) * H} stroke="#DE6E68" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" opacity={step >= 2 ? 1 : 0.35} />
          <motion.path d={PATH} fill="none" stroke="var(--orange)" strokeWidth="1.4" strokeLinejoin="round" strokeLinecap="round" initial={false}
            animate={{ pathLength: fear ? (step >= 2 ? 1 : 0.62) : 0 }} transition={{ duration: 1.2, ease: EASE }} />
        </svg>
        <span className="th-label">alert line, 65%</span>
      </At>

      <AnimatePresence mode="wait">
        {step === 2 && (
          <motion.div key="alert" className="at alert" style={{ left: "50%", top: "64%", width: "46%" }}
            initial={{ opacity: 0, y: 16, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }} transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.6 }}>
            <b>Breadth weakening</b>
            <span><Count to={72} dur={0.8} />% of stocks fell today. Above your alert line.</span>
          </motion.div>
        )}
        {step === 3 && (
          <motion.div key="hedge" className="at col" style={{ left: "50%", top: "62%", width: "46%" }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {["Buy index puts", "Trim high-beta holdings", "Move part to cash or debt"].map((h, i) => (
              <Reveal key={h} show delay={0.15 * i} className="chip chip-hedge">{h}</Reveal>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </Stage>
  );
}

import { motion, AnimatePresence } from "motion/react";
import { Stage, At, Reveal, EASE } from "../kit";

const STRATS = [
  ["Momentum", "M0 30 L15 26 L30 28 L45 18 L60 20 L75 10 L100 6"],
  ["Mean reversion", "M0 18 L15 26 L30 14 L45 24 L60 12 L75 20 L100 10"],
  ["Breakout", "M0 26 L20 25 L40 27 L55 24 L65 12 L80 9 L100 4"],
];
const ORDERS = [["BUY", "RELIANCE", 1], ["SELL", "INFY", 0], ["BUY", "HDFCBANK", 1], ["SELL", "TCS", 0]];
const LIMITS = [["Capital", "₹2,00,000", 0.62], ["Max loss a day", "₹4,000", 0.3], ["Open trades", "3", 0.45]];

export default function Tradeo({ step }) {
  const picked = step >= 1;
  return (
    <Stage>
      {/* marketplace */}
      {STRATS.map(([name, d], i) => {
        const chosen = i === 0;
        return (
          <At key={name} x={4 + i * 0} y={8 + i * 29} w={30} h={25}
            className={`panel strat-card ${picked && chosen ? "is-picked" : ""}`}
            initial={false}
            animate={{ opacity: picked && !chosen ? 0.3 : 1, scale: picked && chosen ? 1.03 : 1 }}
            transition={{ duration: 0.4, ease: EASE }}>
            <b>{name}</b>
            <svg viewBox="0 0 100 34" className="spark"><motion.path d={d} fill="none" stroke="var(--ok)" strokeWidth="2" vectorEffect="non-scaling-stroke" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.2, delay: i * 0.2 }} /></svg>
            <small>backtest</small>
          </At>
        );
      })}

      {/* risk limits */}
      <At x={38} y={8} w={26} h={84} className="panel">
        <div className="panel-head">Your risk limits</div>
        {LIMITS.map(([k, v, f], i) => (
          <div key={k} className="limit">
            <span>{k}</span><b className="tnum">{v}</b>
            <div className="slider"><motion.i initial={false} animate={{ width: picked ? `${f * 100}%` : "0%" }} transition={{ duration: 0.8, delay: 0.2 + i * 0.2, ease: EASE }} /></div>
          </div>
        ))}
        <Reveal show={picked} delay={0.9} className="chip chip-ok">Strategy armed</Reveal>
      </At>

      {/* execution */}
      <At x={68} y={8} w={28} h={84} className="panel">
        <div className="panel-head">Live orders</div>
        <svg viewBox="0 0 100 40" className="chart chart-sm" preserveAspectRatio="none">
          <motion.path d="M0 30 L12 26 L24 28 L36 20 L48 22 L60 14 L72 18 L84 26 L100 34" fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="1.2" strokeLinejoin="round"
            initial={false} animate={{ pathLength: step >= 2 ? 1 : 0 }} transition={{ duration: 1.6, ease: "linear" }} />
          {step >= 3 && <line x1="0" x2="100" y1="32" y2="32" stroke="#DE6E68" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />}
        </svg>
        <div className="orders">
          {ORDERS.map(([side, sym, up], i) => (
            <Reveal key={sym} show={step >= 2} delay={0.35 * i} className={`order ${up ? "buy" : "sell"}`}>
              <b>{side}</b><span>{sym}</span>
            </Reveal>
          ))}
        </div>
        <AnimatePresence>
          {step >= 3 && (
            <motion.div className="guard" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ type: "spring", stiffness: 300, damping: 18, delay: 0.4 }}>
              <b>Risk guard</b><span>Daily loss limit hit. Trading paused.</span>
            </motion.div>
          )}
        </AnimatePresence>
      </At>
    </Stage>
  );
}

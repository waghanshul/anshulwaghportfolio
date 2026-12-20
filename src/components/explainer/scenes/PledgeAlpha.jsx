import { motion, AnimatePresence } from "motion/react";
import { Stage, At, Reveal, Count, EASE } from "../kit";

// value in ₹ lakh, haircut share
const FUNDS = [["Flexi cap fund", 2.4, 0.5], ["Nifty 50 index fund", 1.8, 0.5], ["Short-term debt fund", 1.0, 0.1]];
const MAX = 2.4;

function Payoff({ d, delay = 0 }) {
  return (
    <svg viewBox="0 0 100 50" className="payoff">
      <line x1="0" y1="25" x2="100" y2="25" stroke="rgba(255,255,255,.18)" strokeDasharray="2 2" vectorEffect="non-scaling-stroke" />
      <motion.path d={d} fill="none" stroke="var(--orange)" strokeWidth="2.4" strokeLinejoin="round" vectorEffect="non-scaling-stroke"
        initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, delay, ease: EASE }} />
    </svg>
  );
}

export default function PledgeAlpha({ step }) {
  const pledged = step >= 1;
  const margin = FUNDS.reduce((s, [, v, h]) => s + v * (1 - h), 0);
  const risk = step >= 2 ? 1 : 0; // 0 low, 1 medium, 2 high
  return (
    <Stage>
      <At x={4} y={8} w={44} h={60} className="panel">
        <div className="panel-head">Your mutual funds {pledged && <span className="lock">pledged</span>}</div>
        {FUNDS.map(([name, v, h], i) => (
          <div key={name} className="fund">
            <span>{name}</span>
            <div className="fund-bar">
              <motion.i className="usable" initial={{ width: 0 }} animate={{ width: `${((pledged ? v * (1 - h) : v) / MAX) * 100}%` }} transition={{ duration: 0.8, ease: EASE, delay: i * 0.12 }} />
              <motion.i className="haircut" initial={false} animate={{ width: pledged ? `${((v * h) / MAX) * 100}%` : "0%", opacity: pledged ? 1 : 0 }} transition={{ duration: 0.8, ease: EASE, delay: 0.3 + i * 0.12 }} />
            </div>
            <span className="tnum">₹{v.toFixed(1)}L</span>
          </div>
        ))}
        <div className="legend"><span><i className="usable" />Margin</span><span><i className="haircut" />Haircut</span></div>
      </At>

      <At x={4} y={74} w={44} h={18} className="big-note row">
        <small>Trading margin</small>
        <b>₹<Count to={pledged ? margin : 0} format={(n) => n.toFixed(2)} />L</b>
      </At>

      {/* risk appetite */}
      <At x={54} y={8} w={42} h={20} className="panel">
        <div className="panel-head">Risk appetite</div>
        <div className="risk">
          {["Low", "Medium", "High"].map((r, i) => <span key={r} className={risk === i && step >= 2 ? "on" : ""}>{r}</span>)}
          <motion.i className="knob" initial={false} animate={{ left: step >= 2 ? "50%" : "16.6%" }} transition={{ type: "spring", stiffness: 200, damping: 18, delay: 0.3 }} />
        </div>
      </At>

      <AnimatePresence>
        {step >= 3 && (
          <>
            <At key="s1" x={54} y={34} w={20} h={58} className="panel strat" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <b>Bull put spread</b><small>mild upside view</small>
              <Payoff d="M0 40 L35 40 L60 12 L100 12" delay={0.3} />
            </At>
            <At key="s2" x={76} y={34} w={20} h={58} className="panel strat" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE, delay: 0.2 }}>
              <b>Iron condor</b><small>range-bound view</small>
              <Payoff d="M0 42 L20 42 L38 12 L62 12 L80 42 L100 42" delay={0.5} />
            </At>
          </>
        )}
      </AnimatePresence>
    </Stage>
  );
}

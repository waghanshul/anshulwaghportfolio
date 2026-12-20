import { motion } from "motion/react";
import { Stage, At, Reveal, Count, Wires, Wire, EASE } from "../kit";

// Illustrative example: a Bhojpuri phrase, "I am going", shown in transliteration
const INPUT = [["ham", "dialect"], ["jaat", "dialect"], ["baani", "dialect"]];
const WRONG = [["main", "ok"], ["jaat", "bad"], ["paani", "bad"]];
const NORM = [["main", "ok"], ["ja raha", "ok"], ["hoon", "ok"]];

function Tokens({ items, show = true, delay = 0 }) {
  return (
    <div className="tokens">
      {items.map(([t, kind], i) => (
        <Reveal key={t + i} show={show} delay={delay + i * 0.12} className={`token is-${kind}`}>{t}</Reveal>
      ))}
    </div>
  );
}

function Gauge({ value }) {
  const r = 40, c = Math.PI * r;
  return (
    <div className="gauge">
      <svg viewBox="0 0 100 56">
        <path d="M10 50 A40 40 0 0 1 90 50" fill="none" stroke="rgba(255,255,255,.12)" strokeWidth="8" strokeLinecap="round" />
        <motion.path
          d="M10 50 A40 40 0 0 1 90 50" fill="none" stroke={value > 95 ? "var(--ok)" : "var(--orange)"} strokeWidth="8" strokeLinecap="round"
          strokeDasharray={c} initial={false} animate={{ strokeDashoffset: c * (1 - value / 100) }} transition={{ duration: 1.2, ease: EASE }}
        />
      </svg>
      <b><Count to={value} dur={1.2} />%</b>
      <small>translation accuracy</small>
    </div>
  );
}

export default function Indus({ step }) {
  return (
    <Stage>
      <At x={4} y={8} w={30} h={30} className="panel">
        <div className="panel-head">Example input, Bhojpuri</div>
        <Tokens items={INPUT} />
        <small className="gloss">“I am going”</small>
      </At>

      {/* old path */}
      <At x={4} y={48} w={30} h={44} className="panel" initial={false} animate={{ opacity: step === 1 ? 1 : step > 1 ? 0.35 : 0 }}>
        <div className="panel-head">Old logic, word by word</div>
        <Tokens items={WRONG} show={step >= 1} delay={0.2} />
        <small className="gloss bad">“I jaat water” ✗</small>
      </At>

      {/* new pipeline */}
      <At x={40} y={8} w={28} h={84} className="pipeline">
        {["Detect dialect", "Normalise words", "Translate"].map((s, i) => (
          <Reveal key={s} show={step >= 2} delay={0.25 * i} className="pipe-step"><span className="n tnum">{i + 1}</span>{s}</Reveal>
        ))}
        <Reveal show={step >= 2} delay={0.8} className="panel">
          <div className="panel-head">Normalised</div>
          <Tokens items={NORM} show={step >= 2} delay={0.9} />
          <small className="gloss ok">“I am going” ✓</small>
        </Reveal>
      </At>
      <Wires>
        <Wire show={step >= 2} d="M34 14.4 L40 14.4" />
        <Wire show={step >= 2} d="M68 31.25 L74 31.25" delay={0.6} />
      </Wires>

      <At x={74} y={22} w={23} h={56} initial={false} animate={{ opacity: step >= 1 ? 1 : 0.15 }} transition={{ duration: 0.5 }}>
        <Gauge value={step >= 3 ? 98 : step >= 1 ? 89 : 0} />
      </At>
    </Stage>
  );
}

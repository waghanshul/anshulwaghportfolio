import { motion } from "motion/react";
import { Stage, At, Reveal, Check, Wires, Wire, EASE, useLive } from "../kit";

const PRODUCTS = ["Bonds", "Unlisted equity", "Commodities", "Indian stocks", "US stocks"];
const FLOW = ["PAN", "Aadhaar eKYC", "Bank account", "Selfie + liveness", "Risk profile"];

export default function Unibo({ step }) {
  const merged = step >= 1;
  const live = useLive();
  return (
    <Stage>
      {/* products */}
      {PRODUCTS.map((p, i) => (
        <At key={p} x={3} y={8 + i * 17.5} w={22} h={13} className={`node ${step >= 3 ? "is-ok" : ""}`}>
          <span>{p}</span>
          <Check on={step >= 3} delay={0.15 * i} />
        </At>
      ))}

      {/* each product's own KYC forms, which fly into the engine */}
      {PRODUCTS.map((p, i) =>
        [0, 1, 2].map((k) => (
          <motion.div
            key={`${p}-${k}`}
            className="form-sheet"
            initial={false}
            animate={
              merged
                ? { left: "45%", top: "44%", rotate: 0, opacity: 0, scale: 0.4 }
                : { left: `${27 + k * 3}%`, top: `${9 + i * 17.5 + k * 1.2}%`, rotate: (k - 1) * 6 + (i % 2 ? 4 : -4), opacity: 1, scale: 1 }
            }
            transition={{ duration: 0.8, ease: EASE, delay: merged ? 0.05 * (i * 3 + k) : 0 }}
          >
            <i /><i /><i />
          </motion.div>
        ))
      )}
      <Reveal show={step === 0} className="at caption-tag" style={{ left: "27%", top: "92%" }}>5 separate KYC forms</Reveal>

      {/* engine */}
      <At x={40} y={36} w={18} h={28} className="engine" initial={false}
        animate={merged ? { opacity: 1, scale: 1 } : { opacity: 0.25, scale: 0.9 }} transition={{ duration: 0.6, ease: EASE }}>
        <motion.span className="engine-ring" animate={merged && live ? { rotate: 360 } : { rotate: 0 }} transition={merged && live ? { duration: 8, repeat: Infinity, ease: "linear" } : { duration: 0 }} />
        <b>Unibo</b><small>KYC service</small>
      </At>

      {/* dynamic flow */}
      <At x={64} y={8} w={33} h={84} className="flow">
        {FLOW.map((f, i) => (
          <Reveal key={f} show={step >= 2} delay={0.15 * i} className="flow-step">
            <span className="n tnum">{i + 1}</span>{f}<Check on={step >= 3} delay={0.1 * i} />
          </Reveal>
        ))}
        <Reveal show={step >= 2} delay={0.95} className="flow-step is-extra">
          <span className="n">+</span>W-8BEN, only for US stocks
        </Reveal>
      </At>

      <Wires>
        <Wire show={merged} d="M58 31.25 L64 31.25" />
        {PRODUCTS.map((p, i) => (
          <Wire key={p} show={step >= 3} delay={0.1 * i} color="rgba(61,220,151,.55)" d={`M40 31.25 C34 31.25 30 ${(14.5 + i * 17.5) * 0.625} 25 ${(14.5 + i * 17.5) * 0.625}`} />
        ))}
      </Wires>
    </Stage>
  );
}

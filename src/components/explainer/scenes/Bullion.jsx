import { motion, AnimatePresence } from "motion/react";
import { Stage, At, Reveal, Check, Count, Wires, Wire, Packet, EASE } from "../kit";

const LEDGER = [
  ["ORD-8841", "₹5,000", "Matched", "ok"],
  ["ORD-8842", "₹2,500", "Matched", "ok"],
  ["ORD-8843", "₹1,000", "Failed, refunded", "refund"],
];

export default function Bullion({ step }) {
  return (
    <Stage>
      {/* phone */}
      <At x={4} y={6} w={26} h={88} className="phone">
        <div className="phone-notch" />
        <div className="seg">
          <span className="seg-on">Gold</span><span>Silver</span>
        </div>
        <div className="price">
          <small>Live price, 24K</small>
          <svg viewBox="0 0 100 30" className="spark"><motion.path d="M0 22 L12 18 L24 20 L36 12 L48 15 L60 9 L72 11 L84 6 L100 8" fill="none" stroke="var(--gold)" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.4, ease: EASE }} vectorEffect="non-scaling-stroke" /></svg>
        </div>
        <div className="amount"><span>₹5,000</span><small>≈ <Count to={step >= 1 ? 0.37 : 0} format={(n) => n.toFixed(2)} /> g</small></div>
        <motion.div className="buy" animate={step === 0 ? { scale: [1, 0.96, 1] } : { scale: 1 }} transition={{ duration: 1.2, repeat: step === 0 ? Infinity : 0 }}>
          {step >= 3 ? "Sell to bank" : step >= 2 ? "SIP on, monthly" : "Buy gold"}
        </motion.div>
      </At>

      <AnimatePresence mode="wait">
        {step <= 1 && (
          <motion.div key="pay" className="layer" exit={{ opacity: 0 }} transition={{ duration: 0.3 }}>
            <At x={40} y={22} w={20} h={18} className="node node-blue"><b>Cashfree</b><small>payment</small></At>
            <At x={70} y={14} w={26} h={44} className="vault">
              <b>MMTC vault</b>
              <div className="vault-fill"><motion.i initial={false} animate={{ height: step >= 1 ? "62%" : "18%" }} transition={{ duration: 1.2, ease: EASE, delay: 0.6 }} /></div>
              <small>grams held for you</small>
            </At>
            <Wires>
              <Wire show d="M30 19.4 L40 19.4" />
              <Wire show={step >= 1} d="M60 19.4 L70 19.4" />
            </Wires>
            <Packet from={[30, 31]} to={[40, 31]} on dur={1.1} />
            {step >= 1 && <Packet from={[60, 31]} to={[70, 31]} dur={1.1} delay={0.4} color="var(--gold)" />}
            <Reveal show={step >= 1} delay={0.9} className="at chip chip-ok" style={{ left: "40%", top: "52%" }}><Check on /> 0.37 g credited</Reveal>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="sip" className="layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <At x={38} y={14} w={58} h={72} className="panel">
              <div className="panel-head">Monthly SIP, ₹2,500</div>
              <div className="months">
                {["Jan", "Feb", "Mar", "Apr", "May", "Jun"].map((m, i) => (
                  <div key={m} className="month">
                    <motion.i initial={{ height: 0 }} animate={{ height: `${18 + i * 13}%` }} transition={{ delay: 0.2 + i * 0.25, duration: 0.6, ease: EASE }} />
                    <span>{m}</span>
                  </div>
                ))}
              </div>
              <div className="muted-line">Grams build up on their own every month</div>
            </At>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div key="recon" className="layer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <At x={38} y={10} w={58} h={52} className="panel ledger">
              <div className="panel-head">Reconciliation</div>
              {LEDGER.map(([id, amt, st, kind], i) => (
                <Reveal key={id} show delay={0.2 + i * 0.25} className={`ledger-row is-${kind}`}>
                  <span className="mono">{id}</span><span className="tnum">{amt}</span><span className="st"><Check on delay={0.4 + i * 0.25} />{st}</span>
                </Reveal>
              ))}
            </At>
            <At x={38} y={68} w={26} h={20} className="node"><b>Sell 1.2 g</b><small>redemption</small></At>
            <At x={70} y={68} w={26} h={20} className="node node-blue"><b>Bank account</b><small>payout</small></At>
            <Wires><Wire show d="M64 48.75 L70 48.75" /></Wires>
            <Packet from={[64, 78]} to={[70, 78]} dur={1} color="var(--ok)" />
          </motion.div>
        )}
      </AnimatePresence>
    </Stage>
  );
}

import { motion } from "motion/react";
import { Stage, At, Reveal, Check, Count, Wires, Wire, Packet, EASE } from "../kit";

export default function IFSL({ step }) {
  return (
    <Stage>
      {/* app */}
      <At x={4} y={6} w={28} h={88} className="phone">
        <div className="phone-notch" />
        <div className="app-title">Investments</div>
        <div className="pf"><small>Portfolio</small><b className="tnum">₹4,20,500</b></div>
        <div className="tiles">
          {["Bonds", "Gold", "Stocks"].map((t) => <span key={t}>{t}</span>)}
          <motion.span
            className="tile-loan"
            initial={false}
            animate={step >= 1 ? { scale: [1, 1.08, 1], backgroundColor: "#8CA0FF", color: "#0D0F1E" } : { scale: 1 }}
            transition={{ duration: 0.6 }}
          >Loan</motion.span>
        </div>
      </At>

      {/* background checks */}
      <At x={40} y={8} w={26} h={40} className="col">
        <Reveal show={step >= 1} className="chip"><Check on={step >= 1} delay={0.4} /> Eligibility</Reveal>
        <Reveal show={step >= 1} delay={0.3} className="chip"><Check on={step >= 1} delay={0.7} /> Credit check</Reveal>
        <Reveal show={step >= 1} delay={0.6} className="chip"><Check on={step >= 1} delay={1} /> Offer ready</Reveal>
      </At>

      {/* KYC reuse + e-sign */}
      <At x={40} y={54} w={26} h={38} className="panel">
        <Reveal show={step >= 2} className="kyc-card"><Check on={step >= 2} delay={0.3} /><span><b>KYC on file</b><small>reused, no new forms</small></span></Reveal>
        <Reveal show={step >= 2} delay={0.4} className="sign">
          <small>e-sign</small>
          <svg viewBox="0 0 120 30"><motion.path d="M4 22 C14 4 22 4 24 18 C26 30 34 6 42 14 C48 20 52 22 60 12 C66 6 72 26 80 16 C86 10 96 14 116 12" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" initial={false} animate={{ pathLength: step >= 2 ? 1 : 0 }} transition={{ duration: 1.2, delay: 0.6, ease: EASE }} vectorEffect="non-scaling-stroke" /></svg>
        </Reveal>
      </At>

      {/* disbursal */}
      <At x={72} y={14} w={24} h={20} className="node node-blue"><b>IFSL</b><small>lender</small></At>
      <At x={72} y={56} w={24} h={20} className={`node ${step >= 3 ? "is-ok" : ""}`}><b>Bank account</b><small>{step >= 3 ? "funds received" : "waiting"}</small><Check on={step >= 3} delay={1} /></At>
      <Wires>
        <Wire show={step >= 3} d="M84 21.25 L84 35" color="rgba(61,220,151,.6)" />
      </Wires>
      {step >= 3 && <Packet from={[84, 34]} to={[84, 56]} dur={1} color="var(--ok)" />}
      <Reveal show={step >= 3} delay={0.8} className="at big-note" style={{ left: "70%", top: "80%", width: "28%" }}>
        <b><Count to={step >= 3 ? 450000 : 0} dur={1.4} />+</b><small>users on the platform</small>
      </Reveal>
    </Stage>
  );
}

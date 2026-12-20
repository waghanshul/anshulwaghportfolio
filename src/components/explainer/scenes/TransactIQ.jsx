import { motion, AnimatePresence } from "motion/react";
import { Stage, At, Reveal, Count, Check, EASE, Wires, Wire, Packet } from "../kit";

const XML = [
  ["<GrpHdr><MsgId>", "INV-24117", "</MsgId>", ""],
  ["<IntrBkSttlmAmt Ccy=\"USD\">", "48,250.00", "", ""],
  ["<CdtrAgt><BICFI>", "HSBCSGSG", "</BICFI>", ""],
  ["<Cdtr><Nm>", "Harbour Freight Pte", "</Nm>", ""],
  ["<PstlAdr><AdrLine>", "Unit 4, 22 Harbour Rd, Singapore 018989", "</AdrLine>", "bad"],
  ["<ChrgBr>", "—", "</ChrgBr>", "warn"],
  ["<RmtInf><Ustrd>", "INV 24117", "</Ustrd>", ""],
];

const FIX = [["StrtNm", "Harbour Rd"], ["BldgNb", "22"], ["Room", "Unit 4"], ["PstCd", "018989"], ["TwnNm", "Singapore"], ["Ctry", "SG"]];

export default function TransactIQ({ step }) {
  const flagged = step >= 1;
  return (
    <Stage>
      {/* the payment message */}
      <At x={4} y={8} w={50} h={84} className="panel mono-panel">
        <div className="panel-head"><span className="dot-row"><i /><i /><i /></span>pacs.008.001.08</div>
        <div className="xml">
          {XML.map(([open, val, close, flag], i) => (
            <motion.div
              key={i}
              className={`xml-line ${flagged && flag ? `is-${flag}` : ""}`}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.08 * i, duration: 0.4, ease: EASE }}
            >
              <span className="tag">{open}</span><span className="val">{val}</span><span className="tag">{close}</span>
            </motion.div>
          ))}
        </div>
        {/* scanner sweep */}
        <motion.div
          className="scanbar"
          initial={false}
          animate={step === 0 ? { top: ["16%", "92%"], opacity: [0, 1, 1, 0] } : { opacity: 0 }}
          transition={step === 0 ? { duration: 1.6, repeat: Infinity, ease: "linear" } : { duration: 0.2 }}
        />
      </At>

      {/* right column changes per step */}
      <At x={58} y={8} w={38} h={84}>
        <AnimatePresence mode="wait">
          {step <= 1 && (
            <motion.div key="rules" className="col" exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
              <div className="big-stat">
                {step >= 1 ? <><Count to={22} dur={1.2} /><span>rules checked</span></> : <span className="scanning">Scanning every field<motion.i animate={{ opacity: [0.2, 1, 0.2] }} transition={{ duration: 1.2, repeat: Infinity }}>…</motion.i></span>}
              </div>
              <Reveal show={step >= 1} delay={0.5} className="flag flag-bad">
                <b>Unstructured address</b><span>Rejected under Swift CBPR+</span>
              </Reveal>
              <Reveal show={step >= 1} delay={0.75} className="flag flag-warn">
                <b>Charge bearer missing</b><span>Who pays the fees is unset</span>
              </Reveal>
              <Reveal show={step >= 1} delay={1} className="muted-line">2 of 9 failure types found</Reveal>
            </motion.div>
          )}
          {step === 2 && (
            <motion.div key="fix" className="col" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.4, ease: EASE }}>
              <p className="explain">The address is one free-text line. CBPR+ needs it split into structured fields.</p>
              <div className="fix-grid">
                {FIX.map(([k, v], i) => (
                  <motion.div key={k} className="fix" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: 0.25 + i * 0.12, duration: 0.35, ease: EASE }}>
                    <span className="k">{k}</span><span className="v">{v}</span>
                  </motion.div>
                ))}
              </div>
              <Reveal show delay={1.1} className="flag flag-ok"><b>ChrgBr = SHAR</b><span>Fees shared, the market default</span></Reveal>
            </motion.div>
          )}
          {step === 3 && (
            <motion.div key="mc" className="col" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
              <div className="mc-row">
                <Reveal show className="person"><span className="avatar">M</span><b>Maker</b><small>submits fix</small><Check on delay={0.5} /></Reveal>
                <Reveal show delay={0.6} className="person"><span className="avatar a2">C</span><b>Checker</b><small>approves</small><Check on delay={1.1} /></Reveal>
              </div>
              <Reveal show delay={1.4} className="released">
                <Check on delay={1.6} /> Released to Swift
              </Reveal>
            </motion.div>
          )}
        </AnimatePresence>
      </At>
      {step === 3 && <Packet from={[60, 86]} to={[98, 86]} dur={1.1} delay={1.6} />}
    </Stage>
  );
}

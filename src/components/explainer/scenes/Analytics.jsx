import { motion } from "motion/react";
import { Stage, At, Reveal, Count, Packet, Wires, Wire, EASE } from "../kit";

const PLATFORMS = ["Android", "iOS", "Web", "Mobile web"];
// relative widths of each funnel step, before and after the fixes
const STEPS = [
  ["Sign up", 100, 100, false],
  ["Mobile OTP", 88, 90, false],
  ["PAN", 58, 76, true],
  ["Aadhaar", 52, 70, false],
  ["Bank", 34, 52, true],
  ["First investment", 22, 36, true],
];

export default function Analytics({ step }) {
  const funnel = step >= 1;
  return (
    <Stage>
      {PLATFORMS.map((p, i) => (
        <At key={p} x={3} y={10 + i * 21} w={16} h={14} className="node"><span>{p}</span></At>
      ))}
      <At x={24} y={36} w={14} h={28} className="engine engine-sm" initial={false} animate={{ opacity: 1 }}>
        <b>CleverTap</b>
        <small><Count to={step >= 0 ? 500 : 0} dur={2} />+ events</small>
      </At>
      {PLATFORMS.map((p, i) => (
        <Packet key={p} from={[19, 17 + i * 21]} to={[24, 50]} dur={1.2} delay={i * 0.3} size={1} />
      ))}
      <Wires>
        <Wire show={funnel} d="M38 31.25 L44 31.25" />
      </Wires>

      {/* funnel */}
      <At x={44} y={6} w={53} h={88} className="funnel">
        {STEPS.map(([label, before, after, leak], i) => {
          const w = step >= 3 ? after : before;
          return (
            <div key={label} className="funnel-row">
              <span className="funnel-label">{label}</span>
              <div className="funnel-track">
                <motion.i
                  className={step >= 2 && leak ? (step >= 3 ? "is-fixed" : "is-leak") : ""}
                  initial={{ width: 0 }}
                  animate={{ width: funnel ? `${w}%` : "0%" }}
                  transition={{ duration: 0.8, ease: EASE, delay: funnel && step === 1 ? i * 0.12 : 0 }}
                />
                {step === 2 && leak && (
                  <motion.span className="leak-tag" initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 + i * 0.1 }}>drop-off</motion.span>
                )}
              </div>
            </div>
          );
        })}
        <Reveal show={step >= 3} delay={0.6} className="lift">+10% completion</Reveal>
      </At>
    </Stage>
  );
}

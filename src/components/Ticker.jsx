import { useRef } from "react";
import { motion, useScroll, useVelocity, useSpring, useTransform, useMotionValue, useAnimationFrame, wrap } from "motion/react";
import { TICKER } from "../data/projects";

// A market-ticker band of real results. It drifts on its own, speeds up and skews
// with scroll velocity, and reverses direction when you scroll back up.
export default function Ticker() {
  const base = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useVelocity(scrollY);
  const smooth = useSpring(vel, { damping: 50, stiffness: 400 });
  const factor = useTransform(smooth, [-2000, 0, 2000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(smooth, [-2000, 2000], [8, -8]);
  const dir = useRef(1);
  const x = useTransform(base, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    let move = dir.current * -2.2 * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1; else if (f > 0) dir.current = 1;
    move += move * Math.abs(f);
    base.set(base.get() + move);
  });

  const row = [...TICKER, ...TICKER];
  return (
    <div className="ticker" aria-label="Results at a glance">
      <motion.div className="ticker-track" style={{ x, skewX: skew }}>
        {[0, 1].map((k) => (
          <div className="ticker-set" key={k} aria-hidden={k === 1}>
            {row.map(([name, val], i) => (
              <span className="tick" key={`${k}-${i}`}>
                <b>{name}</b><span>{val}</span><i className="up" aria-hidden="true">▲</i>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}

import { motion, animate } from "motion/react";
import { useEffect, useRef } from "react";

// A 16:10 stage. Everything inside is positioned in % and sized in container units (cqw),
// so an explainer looks identical in a small card and in the full-screen case view.
export function Stage({ children, className = "" }) {
  return <div className={`stage ${className}`}>{children}</div>;
}

export const EASE = [0.22, 1, 0.36, 1];
export const spring = { type: "spring", stiffness: 260, damping: 26 };

// Absolutely positioned box: x, y, w, h in % of the stage
export function At({ x, y, w, h, z, className = "", style, children, ...rest }) {
  return (
    <motion.div
      className={`at ${className}`}
      style={{ left: `${x}%`, top: `${y}%`, width: w != null ? `${w}%` : undefined, height: h != null ? `${h}%` : undefined, zIndex: z, ...style }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

// Fade + rise when `show` is true
export function Reveal({ show, delay = 0, children, className = "", ...rest }) {
  return (
    <motion.div
      className={className}
      initial={false}
      animate={show ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: "1.2cqw", scale: 0.98 }}
      transition={{ duration: 0.5, ease: EASE, delay: show ? delay : 0 }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

// SVG overlay sharing the stage's 100 x 62.5 coordinate space
export function Wires({ children }) {
  return (
    <svg className="wires" viewBox="0 0 100 62.5" preserveAspectRatio="none" aria-hidden="true">
      {children}
    </svg>
  );
}

export function Wire({ d, show = true, delay = 0, color = "rgba(255,255,255,.35)", dash, width = 1.5 }) {
  return (
    <motion.path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeDasharray={dash}
      vectorEffect="non-scaling-stroke"
      strokeLinecap="round"
      initial={false}
      animate={{ pathLength: show ? 1 : 0, opacity: show ? 1 : 0 }}
      transition={{ duration: 0.8, ease: EASE, delay: show ? delay : 0 }}
    />
  );
}

// A dot that travels along a straight path, looping while `on`
export function Packet({ from, to, on = true, delay = 0, dur = 1.4, color = "var(--orange)", size = 1.4, repeat = Infinity }) {
  return (
    <motion.span
      className="packet"
      style={{ width: `${size}cqw`, height: `${size}cqw`, background: color }}
      initial={false}
      animate={
        on
          ? { left: [`${from[0]}%`, `${to[0]}%`], top: [`${from[1]}%`, `${to[1]}%`], opacity: [0, 1, 1, 0] }
          : { opacity: 0 }
      }
      transition={on ? { duration: dur, delay, repeat, ease: "easeInOut", times: [0, 0.15, 0.85, 1] } : { duration: 0.2 }}
    />
  );
}

export function Check({ on, delay = 0 }) {
  return (
    <motion.span
      className="check"
      initial={false}
      animate={on ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }}
      transition={{ ...spring, delay: on ? delay : 0 }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 16 16"><path d="M3.5 8.5l3 3 6-7" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </motion.span>
  );
}

// Number that tweens to `to` whenever it changes
export function Count({ to, from = 0, format = (n) => Math.round(n).toLocaleString("en-US"), dur = 1 }) {
  const ref = useRef(null);
  const last = useRef(from);
  useEffect(() => {
    const c = animate(last.current, to, {
      duration: dur,
      ease: EASE,
      onUpdate: (v) => { if (ref.current) ref.current.textContent = format(v); },
    });
    last.current = to;
    return () => c.stop();
  }, [to]); // eslint-disable-line react-hooks/exhaustive-deps
  return <span ref={ref} className="tnum">{format(from)}</span>;
}

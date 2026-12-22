import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

// A giant title that slides sideways as you scroll. The middle of the screen
// shows it solid and the edges show it as an outline, so letters change as
// they cross the boundary.
export default function Marquee({ text, id }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const x = useTransform(scrollYProgress, [0, 1], ["-6%", "-38%"]);
  const items = Array.from({ length: 6 });
  const Track = () => (
    <motion.div className="mq-track" style={{ x }}>
      {items.map((_, i) => (
        <span className="mq-item" key={i}>{text}<i className="mq-pill" /></span>
      ))}
    </motion.div>
  );
  return (
    <div className="mq" ref={ref} id={id}>
      <h2 className="sr-only">{text}</h2>
      <div className="mq-outline" aria-hidden="true"><Track /></div>
      <div className="mq-solid" aria-hidden="true"><Track /></div>
    </div>
  );
}

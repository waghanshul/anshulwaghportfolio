import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

// A huge white circle that grows up from behind a section as it arrives.
export default function Dome({ children, className = "", id }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.15"] });
  const scale = useTransform(scrollYProgress, [0, 1], [0.5, 1]);
  return (
    <div className={`dome-wrap ${className}`} ref={ref} id={id}>
      <motion.div className="dome" style={{ scale }} aria-hidden="true" />
      <div className="dome-rest" aria-hidden="true" />
      <div className="dome-content">{children}</div>
    </div>
  );
}

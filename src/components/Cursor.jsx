import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "motion/react";

// Desktop-only cursor: a dot plus a ring that trails it. Over a project card the ring
// grows into a label ("Open"); over links and buttons it swells slightly.
export default function Cursor() {
  const x = useMotionValue(-100), y = useMotionValue(-100);
  const rx = useSpring(x, { stiffness: 400, damping: 36, mass: 0.6 });
  const ry = useSpring(y, { stiffness: 400, damping: 36, mass: 0.6 });
  const [mode, setMode] = useState(null); // null | "link" | label string
  const [down, setDown] = useState(false);

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX); y.set(e.clientY);
      const t = e.target.closest?.("[data-cursor], a, button");
      if (!t) setMode(null);
      else setMode(t.dataset.cursor || "link");
    };
    const dn = () => setDown(true), up = () => setDown(false);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", dn); window.addEventListener("pointerup", up);
    document.documentElement.classList.add("has-cursor");
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", dn); window.removeEventListener("pointerup", up);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [x, y]);

  const label = mode && mode !== "link" ? mode : null;
  return (
    <>
      <motion.div className="cursor-dot" style={{ x, y }} animate={{ scale: label ? 0 : down ? 0.6 : 1 }} />
      <motion.div
        className={`cursor-ring ${label ? "has-label" : ""}`}
        style={{ x: rx, y: ry }}
        animate={{ width: label ? 92 : mode === "link" ? 52 : 34, height: label ? 92 : mode === "link" ? 52 : 34, scale: down ? 0.9 : 1 }}
        transition={{ type: "spring", stiffness: 300, damping: 24 }}
      >
        {label && <motion.span initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }}>{label}</motion.span>}
      </motion.div>
    </>
  );
}

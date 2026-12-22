import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useSite, scrollToId } from "../hooks/useSite";

// A full-screen payment visual that shrinks into a circle as you scroll,
// while the "how I work" text arrives beside it.
function PaymentScene() {
  return (
    <div className="pay">
      <div className="pay-glow" />
      <div className="pay-phone">
        <div className="pay-notch" />
        <div className="pay-screen">
          <div className="pay-check">
            <i className="pay-ring pay-ring-2" /><i className="pay-ring" />
            <span className="pay-core">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 12.5l4 4 8-9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </span>
          </div>
          <p className="pay-title">Payment released</p>
          <p className="pay-amt tnum">USD 48,250.00</p>
          <ul className="pay-list">
            <li><span>Format</span><b>pacs.008</b></li>
            <li><span>Rules checked</span><b>22 of 22</b></li>
            <li><span>Approval</span><b>Maker-checker</b></li>
          </ul>
        </div>
      </div>
      <div className="pay-chip pay-chip-a"><i />Address structured</div>
      <div className="pay-chip pay-chip-b"><i />Charges set to SHAR</div>
    </div>
  );
}

function useViewport() {
  const read = () => ({ w: window.innerWidth, h: Math.max(window.innerHeight, document.documentElement.clientHeight) });
  const [vp, setVp] = useState(() => (typeof window !== "undefined" ? read() : { w: 1440, h: 900 }));
  useEffect(() => {
    // on phones, ignore height-only changes (Safari's toolbar) so nothing jumps
    const on = () => setVp((prev) => {
      const next = read();
      if (Math.abs(prev.w - next.w) < 2 && (next.w < 761 || Math.abs(prev.h - next.h) < 2)) return prev;
      return next;
    });
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  return vp;
}

/*
  How the circle works without repainting every frame:
  a round window of the final size is scaled up to cover the screen and shrinks back to 1.
  The scene inside gets the opposite scale and shift, so it stays put on screen.
  Both are plain transforms, which the graphics chip moves without redrawing pixels.
*/
export default function Morph({ mobile }) {
  const ref = useRef(null);
  const { lenis } = useSite();
  const { w, h } = useViewport();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const R = mobile ? Math.round(w * 0.38) : Math.round(Math.hypot(w, h) * 0.255); // final radius
  const C = mobile ? { x: w / 2, y: R + 32 } : { x: w * 0.24, y: h / 2 };          // final centre
  const S = { x: w / 2, y: h / 2 };                                                // start centre
  const far = Math.hypot(w / 2, h / 2);                                            // covers the screen
  const s0 = (far / R) * 1.04;

  const s = useTransform(p, [0, 0.6], [s0, 1]);
  const tx = useTransform(p, [0, 0.6], [S.x - C.x, 0]);
  const ty = useTransform(p, [0, 0.6], [S.y - C.y, 0]);
  const zoom = useTransform(p, [0, 0.6], [1.12, 1]);
  // the scene counter-moves so it stays fixed on screen
  const ix = useTransform(() => -tx.get() / s.get());
  const iy = useTransform(() => -ty.get() / s.get());
  const is = useTransform(() => zoom.get() / s.get());

  const textO = useTransform(p, mobile ? [0.62, 0.8] : [0.57, 0.75], [0, 1]);
  const textY = useTransform(p, mobile ? [0.62, 0.82] : [0.57, 0.78], [30, 0]);

  return (
    <section className="morph" ref={ref} aria-label="How I work">
      <div className="morph-sticky" style={{ "--cy": `${C.y}px`, "--cx": `${C.x}px` }}>
        <motion.div
          className="morph-window"
          style={{ left: C.x - R, top: C.y - R, width: R * 2, height: R * 2, x: tx, y: ty, scale: s }}
        >
          <motion.div
            className="morph-scene"
            style={{ left: -(C.x - R), top: -(C.y - R), width: w, height: h, x: ix, y: iy, scale: is, transformOrigin: `${C.x}px ${C.y}px` }}
          >
            <PaymentScene />
          </motion.div>
        </motion.div>
        <motion.div className="morph-text" style={{ opacity: textO, y: textY, ...(mobile ? { top: C.y + R + 28 } : {}) }}>
          <p className="pill-label">How I work</p>
          <h2>Fintech moves fast. So I build to learn.</h2>
          <p>
            Payment repair for ISO 20022, trading margin from pledged mutual funds, an early warning for market crashes.
            Each one started as a question and ended as something you can click.
          </p>
          <a className="btn btn-line" href="#work" onClick={(e) => { e.preventDefault(); scrollToId(lenis, "work"); }}>See the projects</a>
        </motion.div>
      </div>
    </section>
  );
}

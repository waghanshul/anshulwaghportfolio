import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionTemplate } from "motion/react";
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

export default function Morph({ mobile }) {
  const ref = useRef(null);
  const { lenis } = useSite();
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start start", "end end"] });

  // circle radius and centre, in viewport units
  const r = useTransform(p, [0, 0.6], mobile ? [120, 33] : [110, 30]);
  const cx = useTransform(p, [0, 0.6], mobile ? [50, 50] : [50, 24]);
  const cy = useTransform(p, [0, 0.6], mobile ? [50, 27] : [50, 50]);
  const clipPath = useMotionTemplate`circle(${r}vmax at ${cx}% ${cy}%)`;
  const scale = useTransform(p, [0, 0.6], [1.12, 1]);
  const textO = useTransform(p, [0.57, 0.75], [0, 1]);
  const textY = useTransform(p, [0.57, 0.78], [40, 0]);

  return (
    <section className="morph" ref={ref} aria-label="How I work">
      <div className="morph-sticky">
        <motion.div className="morph-media" style={{ clipPath }}>
          <motion.div className="morph-scale" style={{ scale }}><PaymentScene /></motion.div>
        </motion.div>
        <motion.div className="morph-text" style={{ opacity: textO, y: textY }}>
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

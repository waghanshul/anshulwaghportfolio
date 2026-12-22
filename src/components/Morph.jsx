import { useEffect, useRef, useState } from "react";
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
  // Phones: size the final circle from the screen width (stable while Safari's toolbar
  // shows or hides) and put the text right under it. Desktop: % of the panel.
  const [w, setW] = useState(typeof window !== "undefined" ? window.innerWidth : 390);
  useEffect(() => {
    const on = () => setW((prev) => (Math.abs(prev - window.innerWidth) > 1 ? window.innerWidth : prev));
    window.addEventListener("resize", on);
    return () => window.removeEventListener("resize", on);
  }, []);
  const mR = Math.round(w * 0.38);          // final radius, px
  const mCy = mR + 32;                      // final centre from the top, px
  const r = useTransform(p, [0, 0.6], mobile ? [w * 2.4, mR] : [135, 36]);
  const cx = useTransform(p, [0, 0.6], mobile ? [50, 50] : [50, 24]);
  const cy = useTransform(p, [0, 0.6], mobile ? [mCy, mCy] : [50, 50]);
  const clipPath = mobile
    ? useMotionTemplate`circle(${r}px at ${cx}% ${cy}px)`
    : useMotionTemplate`circle(${r}% at ${cx}% ${cy}%)`;
  const scale = useTransform(p, [0, 0.6], [1.12, 1]);
  const textO = useTransform(p, mobile ? [0.62, 0.8] : [0.57, 0.75], [0, 1]);
  const textY = useTransform(p, mobile ? [0.62, 0.82] : [0.57, 0.78], [30, 0]);

  return (
    <section className="morph" ref={ref} aria-label="How I work">
      <div className="morph-sticky" style={mobile ? { "--cy": `${mCy}px`, "--r": `${mR}px` } : undefined}>
        <motion.div className="morph-media" style={{ clipPath }}>
          <motion.div className="morph-scale" style={{ scale }}><PaymentScene /></motion.div>
        </motion.div>
        <motion.div className="morph-text" style={{ opacity: textO, y: textY, ...(mobile ? { top: mCy + mR + 28 } : {}) }}>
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

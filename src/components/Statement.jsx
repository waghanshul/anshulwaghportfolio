import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

// Words light up one by one as you scroll through the paragraph
// (pattern from Magic UI's Text Reveal on 21st.dev, MIT).
const TEXT =
  "I ship KYC, wealth and lending products on a platform used by 450,000+ investors. And I learn every new corner of finance by building in it: payment repair for ISO 20022, margin from pledged mutual funds, a crash early-warning index.";
const HIGHLIGHT = new Set(["450,000+", "building", "ISO", "20022,"]);

function Word({ children, range, progress, hl }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [6, 0]);
  return (
    <>
      <span className="sw"><motion.span style={{ opacity, y }} className={hl ? "hl" : ""}>{children}</motion.span></span>{" "}
    </>
  );
}

export default function Statement() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = TEXT.split(" ");
  return (
    <section className="statement" ref={ref} aria-label="About">
      <p className="statement-kicker">What I do</p>
      <p className="statement-text">
        {words.map((w, i) => {
          const start = i / words.length;
          return <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]} hl={HIGHLIGHT.has(w)}>{w}</Word>;
        })}
      </p>
    </section>
  );
}

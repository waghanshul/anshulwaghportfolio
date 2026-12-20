import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";

// Words brighten one by one as you scroll through the paragraph
// (pattern from Magic UI's Text Reveal on 21st.dev, MIT).
const TEXT =
  "I learn a new corner of finance by building in it. Payment repair for ISO 20022, trading margin from pledged mutual funds, an early warning for market crashes. Each one started as a question and ended as something you can click.";

function Word({ children, range, progress }) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  return <><motion.span style={{ opacity }}>{children}</motion.span>{" "}</>;
}

export default function Statement() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.5"] });
  const words = TEXT.split(" ");
  return (
    <section className="statement" ref={ref} aria-label="How I work">
      <p className="statement-text">
        {words.map((w, i) => {
          const start = i / words.length;
          return <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>{w}</Word>;
        })}
      </p>
    </section>
  );
}

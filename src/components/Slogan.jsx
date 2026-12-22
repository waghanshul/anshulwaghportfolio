import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { CONTACT } from "../data/projects";

// Two big lines that slide at different speeds and darken as they arrive.
export default function Slogan() {
  const ref = useRef(null);
  const { scrollYProgress: p } = useScroll({ target: ref, offset: ["start end", "center 0.45"] });
  const x1 = useTransform(p, [0, 1], ["14%", "0%"]);
  const x2 = useTransform(p, [0, 1], ["-12%", "2%"]);
  const color = useTransform(p, [0.2, 1], ["#C4CCE6", "#2D47D6"]);
  return (
    <section className="slogan" ref={ref}>
      <h2 className="slogan-lines">
        <motion.span style={{ x: x1, color }}>Build the proof.</motion.span>
        <motion.span style={{ x: x2, color }}><i className="slogan-pill" aria-hidden="true" />Then write the PRD.</motion.span>
      </h2>
      <div className="slogan-foot">
        <p className="pill-label">My approach</p>
        <p>A clickable version gets the team arguing about the real thing instead of a document. It also tells me early whether the idea holds up.</p>
        <a className="btn btn-line" href={CONTACT.notion} target="_blank" rel="noopener">See my proof of work</a>
      </div>
    </section>
  );
}

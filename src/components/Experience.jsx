import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { GraduationCap, Code2 } from "lucide-react";
import { EXPERIENCE } from "../data/projects";

const EASE = [0.22, 1, 0.36, 1];

function Role({ r, i }) {
  return (
    <motion.li className="role" initial="h" whileInView="s" viewport={{ once: true, amount: 0.4 }} variants={{ s: { transition: { staggerChildren: 0.07 } } }}>
      <motion.span className="role-dot" variants={{ h: { scale: 0 }, s: { scale: 1, transition: { type: "spring", stiffness: 300, damping: 18 } } }} />
      <motion.p className="role-when tnum" variants={{ h: { opacity: 0, x: -20 }, s: { opacity: 1, x: 0, transition: { duration: 0.6, ease: EASE } } }}>{r.when}</motion.p>
      <h3 className="role-org"><span className="kmask"><motion.span variants={{ h: { y: "105%" }, s: { y: "0%", transition: { duration: 0.8, ease: EASE } } }}>{r.org}</motion.span></span></h3>
      <motion.p className="role-title" variants={{ h: { opacity: 0, y: 14 }, s: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}>{r.role}</motion.p>
      <motion.p className="role-text" variants={{ h: { opacity: 0, y: 14 }, s: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } }}>{r.text}</motion.p>
    </motion.li>
  );
}

export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.6", "end 0.7"] });
  const line = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const bigY = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  return (
    <section className="experience" id="experience" ref={ref}>
      <div className="exp-side">
        <motion.h2 className="section-title dark" style={{ y: bigY }}>
          <motion.span className="kmask" initial="h" whileInView="s" viewport={{ once: true }}><motion.span style={{ display: "inline-block" }} variants={{ h: { y: "100%" }, s: { y: "0%", transition: { duration: 0.9, ease: EASE } } }}>Where I’ve</motion.span></motion.span>
          <motion.span className="kmask" initial="h" whileInView="s" viewport={{ once: true }}><motion.span style={{ display: "inline-block" }} variants={{ h: { y: "100%" }, s: { y: "0%", transition: { duration: 0.9, ease: EASE, delay: 0.08 } } }}>shipped</motion.span></motion.span>
        </motion.h2>
      </div>
      <div className="exp-main">
        <div className="exp-line" aria-hidden="true"><motion.i style={{ scaleY: line }} /></div>
        <ol className="roles">{EXPERIENCE.map((r, i) => <Role key={r.org} r={r} i={i} />)}</ol>
        <motion.div className="edu" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.4 }} transition={{ duration: 0.8, ease: EASE }}>
          <div className="edu-card"><GraduationCap size={22} /><div><b>IIM Tiruchirappalli</b><span>AI Product Management certification, grade A+</span></div></div>
          <div className="edu-card"><Code2 size={22} /><div><b>Computer Science Engineering</b><span>B.E. Also certified in Google Business Intelligence, Google Project Management, and AWS Cloud and ML</span></div></div>
        </motion.div>
      </div>
    </section>
  );
}

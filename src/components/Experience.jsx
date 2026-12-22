import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { EXPERIENCE } from "../data/projects";
import Marquee from "./motion/Marquee";
import Dome from "./motion/Dome";

// The thin line beside the roles fills in as you read down them.
export default function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const fill = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <Dome className="dome-exp" id="experience">
    <Marquee text="Experience" />
    <section className="experience">
      <header className="section-head section-head-sm">
        <p>Product roles in wealth, lending and payments, an AI internship, and a startup I co-founded.</p>
      </header>

      <div className="roles-wrap" ref={ref}>
        <div className="roles-line" aria-hidden="true"><motion.i style={{ scaleY: fill }} /></div>
        <ol className="roles">
          {EXPERIENCE.map((r) => (
            <li className="role" key={r.org}>
              <p className="role-when tnum">{r.when}</p>
              <div>
                <h3>{r.org}</h3>
                <p className="role-title">{r.role}</p>
                <p className="role-text">{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="edu">
        <h3>Education</h3>
        <dl>
          <div><dt>Computer Science Engineering</dt><dd>Bachelor of Engineering</dd></div>
          <div><dt>IIM Tiruchirappalli</dt><dd>AI Product Management certification, grade A+</dd></div>
          <div><dt>Certifications</dt><dd>Google Business Intelligence, Google Project Management, AWS Cloud and ML</dd></div>
        </dl>
      </div>
    </section>
    </Dome>
  );
}

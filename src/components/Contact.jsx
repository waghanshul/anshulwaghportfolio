import { useState } from "react";
import { motion } from "motion/react";
import { Phone, Copy, Check, FileDown, NotebookText, ArrowUp } from "lucide-react";

const Linkedin = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>
);
const Github = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z"/></svg>
);
import Magnetic from "./Magnetic";
import { CONTACT } from "../data/projects";
import { useSite } from "../hooks/useSite";

const EASE = [0.22, 1, 0.36, 1];

function BigLine({ text, delay = 0 }) {
  // trigger from the whole line: each letter starts hidden inside its mask,
  // so it can never be "in view" on its own
  return (
    <motion.span className="big-line" aria-hidden="true" initial="h" whileInView="s" viewport={{ once: true, amount: 0.3 }}>
      {text.split("").map((ch, i) => (
        <span className="kmask" key={i}>
          <motion.span
            className="kletter"
            variants={{ h: { y: "105%" }, s: { y: "0%", transition: { duration: 0.9, ease: EASE, delay: delay + i * 0.035 } } }}
            whileHover={{ "--l": 62, transition: { type: "spring", stiffness: 500, damping: 12 } }}
          >
            {ch === " " ? "\u00A0" : ch}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}

export default function Contact() {
  const { lenis } = useSite();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(CONTACT.email); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { /* ignore */ }
  };
  return (
    <section className="contact" id="contact">
      <p className="contact-kicker">Hiring for a payments, wealth or banking product team?</p>
      <h2 className="contact-title" aria-label="Let's talk">
        <BigLine text="LET’S" />
        <BigLine text="TALK" delay={0.15} />
      </h2>

      <div className="contact-row">
        <Magnetic strength={0.5}>
          <a className="orb" href={`mailto:${CONTACT.email}`} data-cursor="Email">
            <motion.span className="orb-ring" animate={{ rotate: 360 }} transition={{ duration: 14, repeat: Infinity, ease: "linear" }}>
              <svg viewBox="0 0 200 200"><defs><path id="c" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
                <text><textPath href="#c">email me · email me · email me · email me ·</textPath></text></svg>
            </motion.span>
            <span className="orb-core">Email me</span>
          </a>
        </Magnetic>

        <ul className="contact-links">
          <li><a href={`tel:${CONTACT.tel}`}><Phone size={18} /> {CONTACT.phone}</a></li>
          <li><button type="button" onClick={copy}>{copied ? <Check size={18} /> : <Copy size={18} />} {copied ? "Email copied" : CONTACT.email}</button></li>
          <li><a href={CONTACT.resume} download><FileDown size={18} /> Download resume</a></li>
          <li><a href={CONTACT.linkedin} target="_blank" rel="noopener"><Linkedin size={18} /> LinkedIn</a></li>
          <li><a href={CONTACT.github} target="_blank" rel="noopener"><Github size={18} /> GitHub</a></li>
          <li><a href={CONTACT.notion} target="_blank" rel="noopener"><NotebookText size={18} /> Proof of work</a></li>
        </ul>
      </div>

      <footer className="footer">
        <span>© {new Date().getFullYear()} Anshul Wagh, Pune. Based in Pune, open to remote roles.</span>
        <button type="button" onClick={() => (lenis ? lenis.scrollTo(0, { duration: 1.8 }) : window.scrollTo({ top: 0, behavior: "smooth" }))}>
          Back to top <ArrowUp size={16} />
        </button>
      </footer>
    </section>
  );
}

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useSite, scrollToId } from "../hooks/useSite";
import { CONTACT } from "../data/projects";
import { ArrowUp } from "lucide-react";

export default function Contact() {
  const { lenis } = useSite();
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try { await navigator.clipboard.writeText(CONTACT.email); setCopied(true); setTimeout(() => setCopied(false), 1800); }
    catch { window.location.href = `mailto:${CONTACT.email}`; }
  };
  const rows = [
    ["Phone", CONTACT.phone, `tel:${CONTACT.tel}`],
    ["LinkedIn", "linkedin.com/in/anshulwagh", CONTACT.linkedin],
    ["GitHub", "github.com/waghanshul", CONTACT.github],
    ["Resume", "Download PDF", CONTACT.resume],
    ["Proof of work", "Notion document", CONTACT.notion],
  ];
  return (
    <section className="contact" id="contact">
      <div className="contact-main">
        <h2>Let’s talk</h2>
        <p>Hiring for a payments, wealth or banking product team? I’d like to hear what you’re building.</p>
        <div className="contact-email">
          <a className="btn btn-dark" href={`mailto:${CONTACT.email}`}>Email me</a>
          <button className="btn btn-line" onClick={copy} aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={copied ? "y" : "n"} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.2 }}>
                {copied ? "Copied" : "Copy email address"}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
        <p className="contact-addr">{CONTACT.email}</p>
      </div>

      <dl className="contact-list">
        {rows.map(([k, v, href]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd><a href={href} target={href.startsWith("http") || href.endsWith(".pdf") ? "_blank" : undefined} rel="noopener">{v}</a></dd>
          </div>
        ))}
      </dl>

      <footer className="foot">
        <span>© 2026 Anshul Wagh</span>
        <a className="to-top" href="#top" onClick={(e) => { e.preventDefault(); scrollToId(lenis, "top"); }} aria-label="Back to top"><ArrowUp size={20} /></a>
      </footer>
    </section>
  );
}

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useInView } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/projects";
import Explainer from "./explainer/Explainer";

const EASE = [0.22, 1, 0.36, 1];
const num = (i) => String(i + 1).padStart(2, "0");

function Card({ p, i, onOpen, mobile, active }) {
  const ref = useRef(null);
  const [hover, setHover] = useState(false);
  const inView = useInView(ref, { amount: 0.6 });
  const playing = mobile ? inView : hover || active;
  // cursor-follow tilt (desktop)
  const rx = useSpring(0, { stiffness: 200, damping: 20 }), ry = useSpring(0, { stiffness: 200, damping: 20 });
  const move = (e) => {
    if (mobile || e.pointerType !== "mouse") return;
    const r = ref.current.getBoundingClientRect();
    ry.set(((e.clientX - r.left) / r.width - 0.5) * 8);
    rx.set(-((e.clientY - r.top) / r.height - 0.5) * 6);
  };
  return (
    <motion.article
      ref={ref}
      className="card"
      data-card={p.id}
      data-cursor="Open"
      style={{ rotateX: rx, rotateY: ry }}
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => { setHover(false); rx.set(0); ry.set(0); }}
      onPointerMove={move}
      onClick={() => onOpen(p.id, ref.current)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), onOpen(p.id, ref.current))}
      tabIndex={0}
      role="button"
      aria-label={`${p.name}: open the animated explainer and details`}
    >
      <div className="card-top">
        <span className="card-num tnum">{num(i)}</span>
        <span className="card-domain">{p.domain}</span>
        <span className="card-kind">{p.kind}</span>
      </div>
      <div className="card-stage">
        <Explainer id={p.id} steps={p.steps} compact playing={playing} initialStep={p.steps.length - 1} />
        <span className="card-play" aria-hidden="true">{playing ? "Playing" : "Hover to play"}</span>
      </div>
      <div className="card-body">
        <h3>{p.name}</h3>
        <p>{p.line}</p>
        <div className="card-foot">
          <span className="metric">{p.metric}</span>
          <span className="card-open">See how it works <ArrowUpRight size={16} /></span>
        </div>
      </div>
    </motion.article>
  );
}

// Desktop: vertical scroll drives a horizontal rail of cards.
function Rail({ onOpen }) {
  const section = useRef(null);
  const track = useRef(null);
  const [dist, setDist] = useState(0);
  useLayoutEffect(() => {
    const measure = () => setDist(Math.max(0, track.current.scrollWidth - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure); ro.observe(track.current);
    window.addEventListener("resize", measure);
    return () => { ro.disconnect(); window.removeEventListener("resize", measure); };
  }, []);
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const x = useTransform(p, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const [activeIdx, setActiveIdx] = useState(-1);
  useEffect(() => scrollYProgress.on("change", (v) => setActiveIdx(Math.min(PROJECTS.length - 1, Math.floor(v * PROJECTS.length)))), [scrollYProgress]);

  return (
    <section className="work" id="work" ref={section} style={{ height: `calc(100vh + ${dist}px)` }}>
      <div className="work-sticky">
        <div className="work-head">
          <h2 className="section-title">
            <motion.span className="kmask" initial="h" whileInView="s" viewport={{ once: true }}><motion.span style={{ display: "inline-block" }} variants={{ h: { y: "100%" }, s: { y: "0%", transition: { duration: 0.9, ease: EASE } } }}>Selected work</motion.span></motion.span>
          </h2>
          <p className="work-sub">Nine builds, each with an animated explainer of how it works. Hover a card to play it, click to open the full story.</p>
        </div>
        <motion.div className="rail" ref={track} style={{ x }}>
          {PROJECTS.map((p, i) => <Card key={p.id} p={p} i={i} onOpen={onOpen} active={i === activeIdx && false} />)}
          <div className="rail-end" aria-hidden="true"><span>That’s the work. Next, where I shipped it.</span></div>
        </motion.div>
        <div className="rail-progress" aria-hidden="true"><motion.i style={{ width: bar }} /></div>
      </div>
    </section>
  );
}

// Mobile: cards stack on top of each other as you scroll, the ones underneath shrinking back.
function Deck({ onOpen }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const n = PROJECTS.length;
  return (
    <section className="work work-mobile" id="work" ref={ref}>
      <div className="work-head">
        <h2 className="section-title">Selected work</h2>
        <p className="work-sub">Nine builds. Each plays its explainer as it reaches you. Tap one for the full story.</p>
      </div>
      {PROJECTS.map((p, i) => <DeckItem key={p.id} p={p} i={i} n={n} progress={scrollYProgress} onOpen={onOpen} />)}
    </section>
  );
}

function DeckItem({ p, i, n, progress, onOpen }) {
  const scale = useTransform(progress, [i / n, 1], [1, 1 - (n - i) * 0.025]);
  const dim = useTransform(progress, [i / n, Math.min(1, (i + 1.2) / n)], [0, 0.35]);
  return (
    <div className="deck-slot" style={{ top: `${72 + i * 10}px` }}>
      <motion.div style={{ scale }} className="deck-card-wrap">
        <Card p={p} i={i} onOpen={onOpen} mobile />
        <motion.i className="deck-dim" style={{ opacity: dim }} />
      </motion.div>
    </div>
  );
}

export default function Work({ mobile, onOpen }) {
  return mobile ? <Deck onOpen={onOpen} /> : <Rail onOpen={onOpen} />;
}

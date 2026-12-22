import { useState } from "react";
import { PROJECTS, GROUPS } from "../data/projects";
import Explainer from "./explainer/Explainer";
import Marquee from "./motion/Marquee";
import Dome from "./motion/Dome";

const byId = Object.fromEntries(PROJECTS.map((p) => [p.id, p]));

// The preview rests on the project's most telling scene and only plays while you hover it.
function Card({ p, onOpen, mobile, wide }) {
  const [hover, setHover] = useState(false);
  const open = () => onOpen(p.id);
  return (
    <article
      className={`card ${wide ? "card-wide" : ""}`}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHover(true)}
      onPointerLeave={() => setHover(false)}
      onClick={open}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), open())}
      tabIndex={0}
      role="button"
      aria-label={`${p.name}: see details`}
    >
      <div className="card-stage">
        <i className="sliver sliver-l" aria-hidden="true" />
        <i className="sliver sliver-r" aria-hidden="true" />
        <Explainer id={p.id} steps={p.steps} compact playing={!mobile && hover} initialStep={p.steps.length - 1} />
      </div>
      <div className="card-body">
        <p className="card-meta"><span>{p.domain}</span><span>{p.kind}</span></p>
        <h3>{p.name}</h3>
        <p className="card-line">{p.line}</p>
        <p className="card-foot">
          <span className="card-metric">{p.metric}</span>
          <span className="card-more">See details</span>
        </p>
      </div>
    </article>
  );
}

export default function Work({ mobile, onOpen }) {
  return (
    <Dome className="dome-work" id="work">
    <Marquee text="Selected work" />
    <section className="work">
      <header className="section-head section-head-sm">
        <p>Nine projects. Each one opens with a short animation of how it works, then the problem, what I did and the result.</p>
      </header>
      {GROUPS.map((g) => (
        <div className="group" key={g.title}>
          <div className="group-head">
            <h3>{g.title}</h3>
            <p>{g.text}</p>
          </div>
          <div className={`grid grid-${g.ids.length}`}>
            {g.ids.map((id, i) => <Card key={id} p={byId[id]} onOpen={onOpen} mobile={mobile} wide={g.ids.length === 5 && i < 2} />)}
          </div>
        </div>
      ))}
    </section>
    </Dome>
  );
}

// The "js" class is set inline in <head> so the hero entrance starts hidden without a flash.
// Polished with unslop by Damir Sokolovsky (@heydamir), CC BY 4.0. Motion patterns adapted from
// 21st.dev: Morph Dialog (DHxWhy, MIT) and Limelight Nav (Hossain Jahed), rebuilt here in plain JS.

/* ---------- Builds (edit here to add or change a card) ---------- */
const BUILDS = [
  {
    id: "unibo", icon: "shield-check", color: "yellow",
    name: "Unibo", meta: "InCred Money, 5+ products",
    desc: "A unified KYC microservice that builds one onboarding flow for bonds, unlisted equities, commodities, and Indian and US stocks.",
    problem: "Each investment product asked users to complete KYC in its own way.",
    did: "Wrote the PRDs and requirements for a unified KYC microservice that builds a single flow dynamically, planned the sprints and worked through onboarding edge cases with engineering.",
    result: "Shipped. One KYC flow now serves 5+ fintech products.",
    tags: ["KYC", "Microservice", "Onboarding"]
  },
  {
    id: "bullion", icon: "coins", color: "mint",
    name: "Bullion", meta: "InCred Money, end to end",
    desc: "Digital gold and silver: KYC, one-time purchases, SIPs, redemptions, refunds, reconciliation and payouts.",
    problem: "InCred Money needed a digital gold and silver product within its alternative investments range.",
    did: "Managed requirements for KYC, one-time purchases, SIPs, redemptions, the Cashfree and MMTC integrations, automated refunds, reconciliation, security validations and payouts.",
    result: "Shipped as InCred Money's digital gold and silver product.",
    tags: ["Wealthtech", "SIPs", "Reconciliation", "Cashfree", "MMTC"]
  },
  {
    id: "ifsl", icon: "landmark", color: "blue",
    name: "IFSL lending", meta: "InCred Money, 450,000+ users",
    desc: "Launched the IFSL lending product, giving loan access inside a platform serving 450,000+ active users.",
    problem: "Users of the investing platform had no way to access a loan in the same app.",
    did: "Launched the IFSL lending product with InCred Money.",
    result: "Loan access is now available on a platform serving 450,000+ active users.",
    tags: ["Lending", "Launch"]
  },
  {
    id: "analytics", icon: "chart-column", color: "pink",
    name: "Onboarding analytics", meta: "InCred Money, +10% completion",
    desc: "500+ CleverTap events across 4 platforms, used to find and fix three onboarding drop-offs.",
    problem: "The team couldn't see where users abandoned onboarding across platforms.",
    did: "Integrated CleverTap across 4 platforms and instrumented 500+ events, then used the funnel data to find 3 onboarding drop-offs and fix them.",
    result: "Onboarding completion improved by 10%.",
    tags: ["CleverTap", "Funnels", "Product analytics"]
  },
  {
    id: "indus", icon: "languages", color: "blue",
    name: "Indus LLM", meta: "Tech Mahindra, 89% to 98% accuracy",
    desc: "Improved the dialect translation logic of Indus, Tech Mahindra's Indic-language LLM.",
    problem: "Indus needed more accurate translation across Indian-language dialects.",
    did: "As an AI/ML developer intern, reworked the model's dialect translation logic.",
    result: "Translation accuracy rose from 89% to 98%.",
    tags: ["LLM", "NLP", "Indic languages"]
  },
  {
    id: "transactiq", icon: "arrow-left-right", color: "mint",
    name: "TransactIQ", meta: "My own build, 22 rules",
    desc: "Catches ISO 20022 payment errors before a payment leaves the bank, explains them and suggests a fix with maker-checker approval.",
    problem: "About 1 in 10 cross-border payments fails first time, and Swift CBPR+ now rejects fully unstructured postal addresses. Analysts still read XML and guess the fix.",
    did: "Built a proof of concept that checks pain.001, pacs.008 and pacs.002 messages against 22 rules across nine failure types, explains each error in plain words, suggests a fix and routes it through maker-checker approval.",
    result: "A working POC on Next.js, Neon Postgres and Vercel, scored against an answer key of seeded errors.",
    tags: ["ISO 20022", "CBPR+", "Maker-checker", "Next.js"],
    link: { href: "https://github.com/waghanshul/transactiq", label: "View on GitHub" }
  },
  {
    id: "pledgealpha", icon: "chart-pie", color: "pink",
    name: "PledgeAlpha", meta: "My own build",
    desc: "Turns pledged mutual fund holdings into trading margin and suggests risk-adjusted options strategies.",
    problem: "Investors with mutual fund holdings leave margin unused when they trade options.",
    did: "Built a tool that converts pledged mutual fund holdings into trading margin and generates risk-adjusted options strategies from the portfolio's composition and the user's risk appetite.",
    result: "A working proof of concept.",
    tags: ["Mutual funds", "Margin", "Options"]
  },
  {
    id: "bearprint", icon: "trending-down", color: "yellow",
    name: "BearPrint Index", meta: "My own build",
    desc: "A daily loss index built on market breadth that warns of a crash early and suggests a hedge.",
    problem: "Most investors only notice a market sell-off once it has already hit their portfolio.",
    did: "Built a market breadth-based loss index that tracks the proportion of losing stocks each day, shows the market's fear, greed and volatility, alerts users early to a possible crash and suggests valid hedges when markets fall.",
    result: "A working proof of concept.",
    tags: ["Market breadth", "Crash alerts", "Hedging"]
  },
  {
    id: "tradeo", icon: "bot", color: "mint",
    name: "Tradeo", meta: "My own build",
    desc: "A marketplace of curated algo trading strategies: pick one, set your risk limits, and it trades for you.",
    problem: "Retail traders want algorithmic strategies but can't build or run them on their own.",
    did: "Built a strategy marketplace where users pick a curated algo trading strategy, set their risk limits, and the platform executes trades automatically on their behalf.",
    result: "A working proof of concept.",
    tags: ["Algo trading", "Marketplace", "Risk limits"]
  }
];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

/* ---------- Static icons in the HTML ---------- */
document.querySelectorAll("[data-icon]").forEach((el) => {
  el.outerHTML = icon(el.dataset.icon, Number(el.dataset.size) || 20);
});

/* ---------- Featured build: TransactIQ ---------- */
const FEATURED = "transactiq";
const fb = BUILDS.find((b) => b.id === FEATURED);
document.getElementById("feature").innerHTML = `
  <div class="feature-copy">
    <span class="tile ${fb.color}">${icon(fb.icon, 20)}</span>
    <h3>${esc(fb.name)}</h3>
    <span class="card-meta">${esc(fb.meta)}</span>
    <p class="desc">${esc(fb.desc)}</p>
    <div class="tags">${fb.tags.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    <div class="actions">
      <a class="btn btn-teal btn-sm" href="${fb.link.href}" target="_blank" rel="noopener">${esc(fb.link.label)} ${icon("external-link", 14)}</a>
      <button class="text-link" type="button" data-id="${fb.id}" aria-haspopup="dialog">See the details ${icon("arrow-right", 15)}</button>
    </div>
  </div>
  <figure class="repair" id="repair" aria-label="TransactIQ preview: an outgoing payment with an unstructured address is repaired and approved">
    <div class="repair-head">
      <span class="repair-id">pacs.008, ref INV-24117</span>
      <span class="status" id="repair-status" data-s="rejected">Rejected by CBPR+</span>
    </div>
    <div class="repair-body">
      <div>
        <p class="repair-label">Creditor address, as sent</p>
        <p class="repair-field bad">&lt;AdrLine&gt;Unit 4, 22 Harbour Rd, Singapore 018989&lt;/AdrLine&gt;</p>
      </div>
      <div>
        <p class="repair-label">Suggested fix, structured</p>
        <div class="repair-fix">
          <p class="repair-field">StrtNm Harbour Rd</p>
          <p class="repair-field">BldgNb 22</p>
          <p class="repair-field">PstCd 018989</p>
          <p class="repair-field">TwnNm Singapore</p>
        </div>
      </div>
      <p class="repair-note">Fully unstructured addresses are rejected under Swift CBPR+. TransactIQ explains the error and proposes the fix.</p>
    </div>
    <div class="repair-foot"><span>Maker <b>Ops analyst</b></span><span id="repair-checker">Checker <b>pending</b></span></div>
  </figure>`;

// Play the repair once when it scrolls into view: rejected, fix suggested, approved.
(function () {
  const box = document.getElementById("repair"), st = document.getElementById("repair-status"), ck = document.getElementById("repair-checker");
  const done = () => { box.classList.add("fixed"); st.dataset.s = "approved"; st.textContent = "Approved, ready to send"; ck.innerHTML = "Checker <b>approved</b>"; };
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return done();
  const io = new IntersectionObserver(([en]) => {
    if (!en.isIntersecting) return;
    io.disconnect();
    setTimeout(() => { box.classList.add("fixed"); st.dataset.s = "suggested"; st.textContent = "Fix suggested"; }, 700);
    setTimeout(done, 1900);
  }, { threshold: 0.6 });
  io.observe(box);
})();

/* ---------- Cards ---------- */
const cards = document.getElementById("cards");
cards.innerHTML = BUILDS.filter((b) => b.id !== FEATURED).map((b) => `
  <button class="card" type="button" data-id="${b.id}" aria-haspopup="dialog">
    <span class="tile ${b.color}">${icon(b.icon, 20)}</span>
    <h3>${esc(b.name)}</h3>
    <span class="card-meta">${esc(b.meta)}</span>
    <p class="desc">${esc(b.desc)}</p>
    <span class="card-link">See the details ${icon("arrow-right", 15)}</span>
  </button>`).join("");

/* ---------- Detail modal that grows out of the card you clicked ---------- */
const modal = document.getElementById("modal");
const sheet = modal.querySelector(".modal-card");
const $ = (id) => document.getElementById(id);
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
let origin = null;

function fill(b) {
  $("modal-tile").className = `tile ${b.color}`;
  $("modal-tile").innerHTML = icon(b.icon, 20);
  $("modal-title").textContent = b.name;
  $("modal-where").textContent = b.meta;
  $("modal-problem").textContent = b.problem;
  $("modal-did").textContent = b.did;
  $("modal-result").textContent = b.result;
  $("modal-tags").innerHTML = b.tags.map((t) => `<span>${esc(t)}</span>`).join("");
  const link = $("modal-link");
  if (b.link) { link.hidden = false; link.href = b.link.href; link.innerHTML = `${esc(b.link.label)} ${icon("external-link", 14)}`; }
  else link.hidden = true;
}

// FLIP: the transform that makes the sheet sit exactly on the trigger's box
function flipFrom(el) {
  const a = el.getBoundingClientRect(), b = sheet.getBoundingClientRect();
  return `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`;
}

function openFrom(trigger, b) {
  origin = trigger.closest(".card") || trigger;
  fill(b);
  modal.classList.add("opening");
  modal.showModal();
  if (reduce()) return;
  const kids = [...sheet.children];
  sheet.animate([{ transform: flipFrom(origin), opacity: 0.6 }, { transform: "none", opacity: 1 }], { duration: 380, easing: EASE });
  kids.forEach((k) => k.animate([{ opacity: 0 }, { opacity: 0, offset: 0.45 }, { opacity: 1 }], { duration: 380, easing: EASE }));
}

function closeToOrigin() {
  if (!modal.open) return;
  if (reduce() || !origin || !document.contains(origin)) { modal.close(); return; }
  [...sheet.children].forEach((k) => k.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, fill: "forwards" }));
  const anim = sheet.animate([{ transform: "none", opacity: 1 }, { transform: flipFrom(origin), opacity: 0.4 }], { duration: 260, easing: EASE, fill: "forwards" });
  anim.onfinish = () => { modal.close(); anim.cancel(); sheet.getAnimations({ subtree: true }).forEach((x) => x.cancel()); };
}

document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-id][aria-haspopup='dialog']");
  if (!t) return;
  openFrom(t, BUILDS.find((x) => x.id === t.dataset.id));
});
modal.querySelector(".modal-close").addEventListener("click", closeToOrigin);
modal.addEventListener("click", (e) => { if (e.target === modal) closeToOrigin(); });
modal.addEventListener("cancel", (e) => { e.preventDefault(); closeToOrigin(); });   // Esc key
modal.addEventListener("close", () => { modal.classList.remove("opening"); origin?.focus(); });

/* ---------- Nav indicator that follows the section you're reading ---------- */
(function () {
  const light = document.querySelector(".nav-light");
  const links = [...document.querySelectorAll('.nav-links a[href^="#"]')];
  if (!light || !links.length) return;
  const sections = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  let current = null;
  function moveTo(a) {
    links.forEach((l) => (l === a ? l.setAttribute("aria-current", "true") : l.removeAttribute("aria-current")));
    current = a;
    if (!a) { light.style.opacity = "0"; return; }
    const nav = light.parentElement.getBoundingClientRect(), r = a.getBoundingClientRect();
    light.style.transform = `translateX(${r.left - nav.left}px) scaleX(${r.width / 100})`;
    light.style.opacity = "1";
  }
  function update() {
    const y = window.innerHeight * 0.35;
    let active = null;
    sections.forEach((sec, i) => { const r = sec.getBoundingClientRect(); if (r.top <= y && r.bottom > y) active = links[i]; });
    if (active !== current) moveTo(active);
  }
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", () => { const c = current; current = null; moveTo(c); });
  update();
})();

/* ---------- Mobile menu ---------- */
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("mobile-menu");
function setMenu(open) {
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Close" : "Menu";
  menu.hidden = !open;
  menu.classList.toggle("open", open);
}
menuBtn.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });

/* ---------- Copy email ---------- */
const copyBtn = document.querySelector(".copy");
const copyStatus = document.querySelector(".copy-status");
copyBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(copyBtn.dataset.email);
    copyStatus.textContent = "Copied";
  } catch {
    copyStatus.textContent = "Copying isn't allowed here";
  }
  setTimeout(() => (copyStatus.textContent = ""), 2500);
});

document.getElementById("year").textContent = new Date().getFullYear();

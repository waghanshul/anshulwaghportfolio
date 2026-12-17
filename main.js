// The "js" class is set inline in <head> so reveal animations start hidden without a flash.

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
    id: "indus", icon: "languages", color: "yellow",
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
    id: "pledgealpha", icon: "chart-pie", color: "blue",
    name: "PledgeAlpha", meta: "My own build",
    desc: "Turns pledged mutual fund holdings into trading margin and suggests risk-adjusted options strategies.",
    problem: "Investors with mutual fund holdings leave margin unused when they trade options.",
    did: "Built a tool that converts pledged mutual fund holdings into trading margin and generates risk-adjusted options strategies from the portfolio's composition and the user's risk appetite.",
    result: "A working proof of concept.",
    tags: ["Mutual funds", "Margin", "Options"]
  },
  {
    id: "bearprint", icon: "trending-down", color: "pink",
    name: "BearPrint Index", meta: "My own build",
    desc: "A daily loss index built on market breadth that warns of a crash early and suggests a hedge.",
    problem: "Most investors only notice a market sell-off once it has already hit their portfolio.",
    did: "Built a market breadth-based loss index that tracks the proportion of losing stocks each day, shows the market's fear, greed and volatility, alerts users early to a possible crash and suggests valid hedges when markets fall.",
    result: "A working proof of concept.",
    tags: ["Market breadth", "Crash alerts", "Hedging"]
  },
  {
    id: "tradeo", icon: "bot", color: "yellow",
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

/* ---------- Cards ---------- */
const cards = document.getElementById("cards");
cards.innerHTML = BUILDS.map((b) => `
  <button class="card reveal" type="button" data-id="${b.id}" aria-haspopup="dialog">
    <span class="tile ${b.color}">${icon(b.icon, 20)}</span>
    <h3>${esc(b.name)}</h3>
    <span class="card-meta">${esc(b.meta)}</span>
    <p class="desc">${esc(b.desc)}</p>
    <span class="card-link">See the details ${icon("arrow-right", 15)}</span>
  </button>`).join("");

/* ---------- Detail modal ---------- */
const modal = document.getElementById("modal");
const $ = (id) => document.getElementById(id);
let lastCard = null;

cards.addEventListener("click", (e) => {
  const card = e.target.closest(".card");
  if (!card) return;
  const b = BUILDS.find((x) => x.id === card.dataset.id);
  lastCard = card;
  $("modal-tile").className = `tile ${b.color}`;
  $("modal-tile").innerHTML = icon(b.icon, 20);
  $("modal-title").textContent = b.name;
  $("modal-where").textContent = b.meta;
  $("modal-problem").textContent = b.problem;
  $("modal-did").textContent = b.did;
  $("modal-result").textContent = b.result;
  $("modal-tags").innerHTML = b.tags.map((t) => `<span>${esc(t)}</span>`).join("");
  const link = $("modal-link");
  if (b.link) {
    link.hidden = false;
    link.href = b.link.href;
    link.innerHTML = `${esc(b.link.label)} ${icon("external-link", 14)}`;
  } else {
    link.hidden = true;
  }
  modal.showModal();
});
modal.querySelector(".modal-close").addEventListener("click", () => modal.close());
modal.addEventListener("click", (e) => { if (e.target === modal) modal.close(); });
modal.addEventListener("close", () => lastCard?.focus());

/* ---------- Mobile menu ---------- */
const menuBtn = document.querySelector(".menu-btn");
const menu = document.getElementById("mobile-menu");
menuBtn.addEventListener("click", () => {
  const open = menuBtn.getAttribute("aria-expanded") !== "true";
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.textContent = open ? "Close" : "Menu";
  menu.hidden = !open;
});
menu.addEventListener("click", (e) => {
  if (e.target.closest("a")) { menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); menuBtn.textContent = "Menu"; }
});

/* ---------- Reveal on scroll ---------- */
const reveals = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const el = en.target;
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains("reveal"));
      el.style.transitionDelay = `${Math.min(siblings.indexOf(el), 6) * 70}ms`;
      el.classList.add("in");
      io.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  reveals.forEach((el) => io.observe(el));
} else {
  reveals.forEach((el) => el.classList.add("in"));
}
// Once an element has appeared, drop the reveal styles so hover presses stay instant
document.addEventListener("transitionend", (e) => {
  const el = e.target;
  if (el.classList?.contains("in") && e.propertyName === "opacity") {
    el.classList.remove("reveal", "in");
    el.style.transitionDelay = "";
  }
});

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

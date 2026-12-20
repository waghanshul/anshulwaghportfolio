// Every build on the site. `steps` are the captions for each scene of its animated explainer.
// Edit text here; the explainer animations live in src/components/explainer/scenes.

export const PROJECTS = [
  {
    id: "transactiq",
    name: "TransactIQ",
    kind: "Own build",
    domain: "Payments",
    metric: "22 rules",
    line: "Catches ISO 20022 payment errors before a payment leaves the bank, explains them, and suggests the fix.",
    problem:
      "About 1 in 10 cross-border payments fails first time, and Swift CBPR+ now rejects fully unstructured postal addresses. Operations analysts still read raw XML and guess the fix.",
    did:
      "Built a proof of concept that checks pain.001, pacs.008 and pacs.002 messages against 22 rules across nine failure types, explains each error in plain words, suggests a fix and routes it through maker-checker approval.",
    result: "A working POC on Next.js, Neon Postgres and Vercel, scored against an answer key of seeded errors.",
    tags: ["ISO 20022", "CBPR+", "Maker-checker", "Next.js"],
    link: { href: "https://github.com/waghanshul/transactiq", label: "View on GitHub" },
    steps: [
      "A pacs.008 payment message arrives and TransactIQ scans every field",
      "22 rules flag what would fail, grouped into nine failure types",
      "Each error is explained in plain words, with a structured fix",
      "A maker submits, a checker approves, and the payment goes out clean",
    ],
  },
  {
    id: "unibo",
    name: "Unibo",
    kind: "InCred Money",
    domain: "KYC",
    metric: "5+ products",
    line: "A unified KYC microservice that builds one onboarding flow for every investment product.",
    problem:
      "Bonds, unlisted equities, commodities, Indian stocks and US stocks each asked users to complete KYC in their own way.",
    did:
      "Wrote the PRDs and requirements for a unified KYC microservice that builds a single flow dynamically, planned the sprints and worked through onboarding edge cases with engineering.",
    result: "Shipped. One KYC flow now serves 5+ fintech products.",
    tags: ["KYC", "Microservice", "Onboarding"],
    steps: [
      "Five products, five separate KYC journeys for the same investor",
      "Unibo pulls them into one service",
      "It builds a single flow, adding only the steps a product needs",
      "Verify once, and every product is unlocked",
    ],
  },
  {
    id: "bullion",
    name: "Bullion",
    kind: "InCred Money",
    domain: "Wealth",
    metric: "End to end",
    line: "Digital gold and silver, from KYC and purchase to SIPs, redemptions, refunds and payouts.",
    problem: "InCred Money needed a digital gold and silver product within its alternative investments range.",
    did:
      "Managed requirements for KYC, one-time purchases, SIPs, redemptions, the Cashfree and MMTC integrations, automated refunds, reconciliation, security validations and payouts.",
    result: "Shipped as InCred Money's digital gold and silver product.",
    tags: ["Wealthtech", "SIPs", "Reconciliation", "Cashfree", "MMTC"],
    steps: [
      "Pick gold or silver at the live price",
      "Pay through Cashfree, and grams are credited from the MMTC vault",
      "A monthly SIP keeps buying grams automatically",
      "Sell back to your bank, while every rupee reconciles and failed payments refund themselves",
    ],
  },
  {
    id: "ifsl",
    name: "IFSL lending",
    kind: "InCred Money",
    domain: "Lending",
    metric: "450,000+ users",
    line: "Loan access launched inside an investing app used by 450,000+ active users.",
    problem: "Users of the investing platform had no way to access a loan in the same app.",
    did: "Launched the IFSL lending product with InCred Money.",
    result: "Loan access is now available on a platform serving 450,000+ active users.",
    tags: ["Lending", "Launch"],
    steps: [
      "An investor opens the InCred Money app",
      "A loan entry point checks eligibility in the background",
      "KYC is reused, so applying takes a few taps",
      "Funds reach the bank account, on a platform of 450,000+ users",
    ],
  },
  {
    id: "analytics",
    name: "Onboarding analytics",
    kind: "InCred Money",
    domain: "Analytics",
    metric: "+10% completion",
    line: "500+ CleverTap events across four platforms, used to find and fix three onboarding drop-offs.",
    problem: "The team couldn't see where users abandoned onboarding across platforms.",
    did:
      "Integrated CleverTap across 4 platforms and instrumented 500+ events, then used the funnel data to find 3 onboarding drop-offs and fix them.",
    result: "Onboarding completion improved by 10%.",
    tags: ["CleverTap", "Funnels", "Product analytics"],
    steps: [
      "Four platforms start sending events to CleverTap",
      "500+ events turn into one onboarding funnel",
      "Three steps lose far more users than the rest",
      "Fixing them lifts onboarding completion by 10%",
    ],
  },
  {
    id: "indus",
    name: "Indus LLM",
    kind: "Tech Mahindra",
    domain: "AI / NLP",
    metric: "89% → 98%",
    line: "Improved the dialect translation logic of Indus, Tech Mahindra's Indic-language LLM.",
    problem: "Indus needed more accurate translation across Indian-language dialects.",
    did: "As an AI/ML developer intern, reworked the model's dialect translation logic.",
    result: "Translation accuracy rose from 89% to 98%.",
    tags: ["LLM", "NLP", "Indic languages"],
    steps: [
      "A sentence in a regional dialect comes in",
      "The old logic maps some dialect words wrongly: 89% accurate",
      "The new logic detects the dialect, normalises words, then translates",
      "Accuracy rises from 89% to 98%",
    ],
  },
  {
    id: "pledgealpha",
    name: "PledgeAlpha",
    kind: "Own build",
    domain: "Trading",
    metric: "MF → margin",
    line: "Turns pledged mutual fund holdings into trading margin and suggests risk-adjusted options strategies.",
    problem: "Investors with mutual fund holdings leave margin unused when they trade options.",
    did:
      "Built a tool that converts pledged mutual fund holdings into trading margin and generates risk-adjusted options strategies from the portfolio's composition and the user's risk appetite.",
    result: "A working proof of concept.",
    tags: ["Mutual funds", "Margin", "Options"],
    steps: [
      "Start with the mutual funds you already hold",
      "Pledge them: after the haircut, the rest becomes trading margin",
      "Choose how much risk you're comfortable with",
      "Get options strategies that fit, with their payoff",
    ],
  },
  {
    id: "bearprint",
    name: "BearPrint Index",
    kind: "Own build",
    domain: "Markets",
    metric: "Early alerts",
    line: "A daily loss index built on market breadth that warns of a crash early and suggests a hedge.",
    problem: "Most investors only notice a market sell-off once it has already hit their portfolio.",
    did:
      "Built a market breadth-based loss index that tracks the proportion of losing stocks each day, shows the market's fear, greed and volatility, alerts users early to a possible crash and suggests valid hedges when markets fall.",
    result: "A working proof of concept.",
    tags: ["Market breadth", "Crash alerts", "Hedging"],
    steps: [
      "Every day, each stock closes up or down",
      "The share of losing stocks becomes the BearPrint Index, with a fear and greed reading",
      "When breadth weakens past the threshold, you get an early alert",
      "It suggests hedges before the fall reaches your portfolio",
    ],
  },
  {
    id: "tradeo",
    name: "Tradeo",
    kind: "Own build",
    domain: "Algo trading",
    metric: "Auto-execution",
    line: "A marketplace of curated algo trading strategies: pick one, set your risk limits, and it trades for you.",
    problem: "Retail traders want algorithmic strategies but can't build or run them on their own.",
    did:
      "Built a strategy marketplace where users pick a curated algo trading strategy, set their risk limits, and the platform executes trades automatically on their behalf.",
    result: "A working proof of concept.",
    tags: ["Algo trading", "Marketplace", "Risk limits"],
    steps: [
      "Browse curated strategies with their track record",
      "Pick one and set your own risk limits",
      "The platform places trades for you automatically",
      "If a limit is hit, the risk guard stops trading",
    ],
  },
];

export const EXPERIENCE = [
  {
    when: "Jan 2026 – now",
    org: "InCred Money",
    role: "Associate Product Manager, Bullion, KYC and analytics",
    text:
      "Own the Jira backlog for KYC and onboarding: user stories, acceptance criteria, sprint planning, UAT sign-off and releases. Shipped Unibo and Bullion, launched IFSL lending, and coordinated the Stocko trading integration.",
  },
  {
    when: "Aug – Dec 2025",
    org: "SpaceBasic",
    role: "Product Analyst Intern, payments and reimbursement",
    text:
      "Integrated payment gateways and event tracking into SpaceBasic Pay, and built the monitoring, escalation matrix and refund workflows that cut refund time by 70%.",
  },
  {
    when: "May – Aug 2025",
    org: "Tech Mahindra",
    role: "AI/ML Developer Intern, Project Indus",
    text:
      "Improved the dialect translation logic for Indus, Tech Mahindra's Indic-language LLM, raising translation accuracy from 89% to 98%.",
  },
  {
    when: "Jan 2024 – Jan 2025",
    org: "QuickVerse",
    role: "Co-founder",
    text: "Co-founded a campus quick-commerce drone delivery startup and scaled it to 20+ campuses and 10,000+ users.",
  },
];

// The four numbers under the hero
export const STATS = [
  { value: 450000, suffix: "+", label: "active users on the platform where I launched lending" },
  { value: 5, suffix: "+", label: "investment products served by one KYC flow I specified" },
  { value: 70, suffix: "%", label: "faster refunds from the workflows I built at SpaceBasic" },
  { value: 98, suffix: "%", label: "translation accuracy at Tech Mahindra, up from 89%" },
];

// Work is shown in two groups
export const GROUPS = [
  { title: "Shipped at work", text: "Products I owned or delivered at InCred Money and Tech Mahindra.", ids: ["unibo", "bullion", "ifsl", "analytics", "indus"] },
  { title: "Built on my own", text: "Proofs of concept I designed and coded to learn a new corner of finance.", ids: ["transactiq", "pledgealpha", "bearprint", "tradeo"] },
];

export const CONTACT = {
  email: "anshulsanjaywagh@gmail.com",
  phone: "+91 86004 56711",
  tel: "+918600456711",
  linkedin: "https://www.linkedin.com/in/anshulwagh",
  github: "https://github.com/waghanshul",
  notion: "https://www.notion.so/Anshul-Wagh-Proof-of-Work-Annexure-Document-218ab169f2bc8067b541e5a36125403b",
  resume: "/assets/Anshul_Wagh_Resume.pdf",
};

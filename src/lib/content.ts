export type Project = {
  slug: string;
  index: string;
  status: string;
  title: string;
  oneLiner: string;
  description: string;
  tags: string[];
  year: string;
  category: string;
  role: string;
  result?: string;
  caseStudy?: string;
  visual: "ironstamp" | "atlas" | "transfer" | "consensus" | "fomohouse" | "clocka";
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "ironstamp",
    index: "01",
    status: "Active MVP",
    title: "IronStamp",
    oneLiner: "Inspection-ready compliance tracking for HVAC teams.",
    description:
      "A focused platform for Massachusetts HVAC businesses to track certifications, license expirations, SMS and email reminders, document storage, and one-click PDF compliance reports.",
    tags: ["SaaS", "Compliance", "HVAC", "SMS", "Founder-Led"],
    year: "2024–2026",
    category: "SaaS / Compliance",
    role: "Founder / Product / Build / Strategy",
    result: "Active MVP",
    caseStudy: "ironstamp",
    visual: "ironstamp",
    featured: true,
  },
  {
    slug: "atlas",
    index: "02",
    status: "Hackathon Winner",
    title: "ATLAS",
    oneLiner: "A Polkadot travel passport for verifiable memories.",
    description:
      "A location-verified travel product that turns real-world check-ins into collectible NFT passport stamps, overlooked destinations, and on-chain proof of exploration. Won 1st place in the No-Code Track at Harvard x EasyA.",
    tags: ["Hackathon", "No-Code", "Polkadot", "Travel", "1st Place"],
    year: "2025",
    category: "Web3 / Travel",
    role: "Product / Strategy / No-Code Build",
    result: "1st Place — No-Code Track",
    caseStudy: "atlas",
    visual: "atlas",
    featured: true,
  },
  {
    slug: "transfer-fellowship",
    index: "03",
    status: "Hackathon Winner",
    title: "Honors-to-Elite Transfer Fellowship",
    oneLiner:
      "A platform helping ambitious community college students transfer to elite universities.",
    description:
      "Built at HackBHCC25, the MVP combined elite transfer resources, essay strategy, application timelines, alumni mentorship, and structured guidance for high-achieving BHCC students. Won 3rd place.",
    tags: ["Education", "Transfer", "Resources", "Mentorship", "3rd Place"],
    year: "2025",
    category: "Education",
    role: "Product / Strategy / Team Collaboration",
    result: "3rd Place — HackBHCC25",
    caseStudy: "transfer-fellowship",
    visual: "transfer",
    featured: true,
  },
  {
    slug: "consensus2025",
    index: "04",
    status: "Submitted Build",
    title: "Crona",
    oneLiner:
      "A Stellar micro-subscription product for pay-per-use premium content.",
    description:
      "Submitted at the Consensus 2025 Hackathon: a decentralized micro-subscription platform for unlocking articles, videos, and courses on demand from as little as $0.05, with passkey wallet creation and Stellar SDK work pushed through under extreme deadline pressure.",
    tags: ["Stellar", "Passkeys", "Payments", "Hackathon"],
    year: "2025",
    category: "Blockchain / Payments",
    role: "Founder / Product / Solo Build",
    result: "Submitted at Consensus2025, Toronto",
    caseStudy: "consensus2025",
    visual: "consensus",
    featured: true,
  },
  {
    slug: "fomohouse",
    index: "05",
    status: "Experiment / Working Product",
    title: "FomoHouse",
    oneLiner: "Real-time voice rooms for traders, organized by ticker.",
    description:
      "A trading voice chat experiment where traders can jump into live rooms organized by stock, crypto, or market topic and talk through real-time moves with shared context.",
    tags: ["Social", "Voice", "Markets", "Experiment"],
    year: "2025",
    category: "Consumer / Markets",
    role: "Founder / Product / Build",
    visual: "fomohouse",
    featured: false,
  },
  {
    slug: "clocka-ai",
    index: "06",
    status: "Experiment / Concept",
    title: "Clocka AI",
    oneLiner: "An AI productivity assistant for adaptive scheduling and accountability.",
    description:
      "Most productivity tools are passive. Clocka is designed as an active assistant that decides what to do next, adapts when plans change, and keeps users accountable through the day.",
    tags: ["AI", "Productivity", "Concept"],
    year: "2025",
    category: "AI / Productivity",
    role: "Founder / Product / Concept",
    visual: "clocka",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Case Studies                                                        */
/* ------------------------------------------------------------------ */
export type CaseSection = {
  label: string;
  heading: string;
  body: string[];
};

export type CaseStudy = {
  slug: string;
  index: string;
  project: string;
  title: string;
  subtitle: string;
  meta: { label: string; value: string }[];
  visual: Project["visual"];
  pullQuote: string;
  sections: CaseSection[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "ironstamp",
    index: "01",
    project: "IronStamp",
    title: "From spreadsheet pain to SaaS MVP.",
    subtitle:
      "How IronStamp turned certification tracking into a focused compliance product for HVAC teams.",
    visual: "ironstamp",
    pullQuote:
      "A painful, boring problem is often better than an exciting, vague idea.",
    meta: [
      { label: "Project", value: "IronStamp" },
      { label: "Category", value: "SaaS / Compliance" },
      { label: "Role", value: "Founder" },
      { label: "Status", value: "Active MVP" },
      { label: "Focus", value: "Compliance Tracking" },
    ],
    sections: [
      {
        label: "01 / Problem",
        heading: "The process was manual, fragile, and easy to forget.",
        body: [
          "Small HVAC companies and service businesses often track employee certifications by hand. That works with a few employees, but it becomes risky as the team grows.",
          "Certifications expire. Licenses need renewal. Documents get lost. Reminders are handled from memory. Compliance becomes reactive and stressful because nothing is centralized.",
        ],
      },
      {
        label: "02 / Insight",
        heading: "The opportunity was focus, not feature count.",
        body: [
          "The opening was not to build a complicated enterprise compliance platform. It was to build a simple, focused tool for teams still using spreadsheets and manual follow-up.",
          "Most small businesses do not need more software complexity. They need one clean system that makes deadlines visible and documents easy to find.",
        ],
      },
      {
        label: "03 / Product",
        heading: "One place for credentials, deadlines, and documentation.",
        body: [
          "IronStamp gives teams a central place to manage credentials, expiration dates, reminders, and compliance documentation.",
          "The product is built around practical workflows: add employees, upload credentials, track expiration dates, send reminders, search the document vault, and generate inspection-ready PDF reports when needed.",
        ],
      },
      {
        label: "04 / Build",
        heading: "Built lean, around the real workflow.",
        body: [
          "IronStamp was built as a SaaS product focused on certification tracking, expiration reminders, document storage, and report generation using AI-assisted development and fast validation loops.",
          "Every screen maps to something a manager already does manually, so adoption does not require changing how the team thinks about compliance, only where they do it.",
        ],
      },
      {
        label: "05 / Result",
        heading: "A flagship product and a real test of positioning.",
        body: [
          "IronStamp became my flagship SaaS project and a practical test of product positioning, market research, MVP development, and founder-led validation.",
          "It is the clearest proof of how I move from a painful problem to a working, focused product.",
        ],
      },
      {
        label: "06 / Lessons",
        heading: "Get close enough to understand the current system.",
        body: [
          "Small businesses care about clarity, reliability, and time saved — not features.",
          "The hardest part is not building the dashboard. The hardest part is getting close enough to the customer to understand how they already handle the problem.",
        ],
      },
    ],
  },
  {
    slug: "atlas",
    index: "02",
    project: "ATLAS",
    title: "Winning the Harvard x EasyA No-Code Track.",
    subtitle:
      "How ATLAS was built, positioned, and shipped under hackathon conditions — and won 1st place.",
    visual: "atlas",
    pullQuote:
      "Speed matters, but narrative decides whether a product feels inevitable or forgettable.",
    meta: [
      { label: "Project", value: "ATLAS" },
      { label: "Category", value: "Web3 / Travel" },
      { label: "Role", value: "Product / Strategy" },
      { label: "Result", value: "1st Place" },
      { label: "Event", value: "Harvard x EasyA" },
    ],
    sections: [
      {
        label: "01 / Problem",
        heading: "Travel is meaningful, but its record is scattered.",
        body: [
          "Travel is emotionally meaningful, but the digital record of it is fragmented across photos, social media, maps, and private notes.",
          "There is no simple way to turn places visited into portable, collectible proof with identity, status, and rewards attached.",
        ],
      },
      {
        label: "02 / Insight",
        heading: "Memory, status, proof, and incentives together.",
        body: [
          "A travel product becomes far more interesting when it combines memory, status, proof, and incentives in one place.",
          "People do not just want to visit places. They want to remember them, show them, and sometimes be rewarded for them.",
        ],
      },
      {
        label: "03 / Product",
        heading: "A collectible map of where you have been.",
        body: [
          "ATLAS was built as a travel NFT and rewards product powered by Polkadot. Users could claim GPS-verified NFTs, build a digital travel passport, and create a collectible map of the places they had visited.",
          "The experience turned a private memory into portable, shareable proof.",
        ],
      },
      {
        label: "04 / Build",
        heading: "Shipped no-code, under hackathon time.",
        body: [
          "The product was built in the No-Code Track, which meant the entire concept had to be assembled, demoed, and pitched in a compressed window.",
          "That constraint forced ruthless prioritization: build the smallest thing that makes the idea feel real to a judge in minutes.",
        ],
      },
      {
        label: "05 / Result",
        heading: "1st place, No-Code Track.",
        body: [
          "ATLAS won 1st place in the No-Code Track at the Harvard x EasyA Hackathon.",
          "It was a clean test of moving from concept to a defensible, demo-ready product under real pressure.",
        ],
      },
      {
        label: "06 / Lessons",
        heading: "A strong project needs a story, not just features.",
        body: [
          "Judges need to understand the problem, the user, the product, and the potential within minutes.",
          "A hackathon project lives or dies on narrative clarity. Features support the story; they do not replace it.",
        ],
      },
    ],
  },
  {
    slug: "transfer-fellowship",
    index: "03",
    project: "Transfer Fellowship",
    title: "Building for ambitious transfer students.",
    subtitle:
      "How a hackathon MVP became a platform idea for helping community college students reach elite schools.",
    visual: "transfer",
    pullQuote:
      "When the user pain is personal, the insight is sharper.",
    meta: [
      { label: "Project", value: "Transfer Fellowship" },
      { label: "Category", value: "Education" },
      { label: "Role", value: "Product / Strategy" },
      { label: "Result", value: "3rd Place" },
      { label: "Event", value: "HackBHCC25" },
    ],
    sections: [
      {
        label: "01 / Problem",
        heading: "Talent without access to elite transfer knowledge.",
        body: [
          "Many high-achieving community college students have the talent to transfer to elite schools, but they do not always have access to elite transfer knowledge.",
          "The gap is not just academic. It is informational, strategic, and network-based.",
        ],
      },
      {
        label: "02 / Insight",
        heading: "Motivation is not enough. Students need structure.",
        body: [
          "A transfer student does not only need motivation. They need structure: deadlines, essay help, mentors, examples, and a clear understanding of what elite schools actually evaluate.",
          "The strongest education products combine information, structure, and accountability.",
        ],
      },
      {
        label: "03 / Product",
        heading: "Coaching, essays, deadlines, and mentorship in one place.",
        body: [
          "The platform was designed to support students through transfer resources, essay guidance, application timelines, an alumni mentor directory, curated playbooks, and advising.",
          "It packaged the implicit knowledge of elite transfers into a structured, navigable system.",
        ],
      },
      {
        label: "04 / Build",
        heading: "Designed and pitched in a team, under time.",
        body: [
          "The MVP concept was built collaboratively at HackBHCC25, combining product strategy, user insight, and a focused pitch.",
          "The constraint sharpened the product down to the parts that mattered most for an ambitious transfer applicant.",
        ],
      },
      {
        label: "05 / Result",
        heading: "3rd place at HackBHCC25.",
        body: [
          "The project won 3rd place at HackBHCC25.",
          "It validated that lived-experience problems produce sharper products and clearer pitches.",
        ],
      },
      {
        label: "06 / Lessons",
        heading: "Good products often come from lived experience.",
        body: [
          "When the user pain is personal, the insight is sharper and the product decisions are faster.",
          "Education tools are strongest when they combine information, structure, and accountability rather than content alone.",
        ],
      },
    ],
  },
  {
    slug: "consensus2025",
    index: "04",
    project: "Crona",
    title: "Shipping a Stellar build when the plan fell apart.",
    subtitle:
      "How Crona became a test of grit, passkeys, wallet creation, Stellar SDK debugging, and finishing the submission anyway.",
    visual: "consensus",
    pullQuote:
      "Sometimes the win is not the perfect product. It is refusing to disappear when the work gets uncomfortable.",
    meta: [
      { label: "Project", value: "Crona" },
      { label: "Category", value: "Blockchain / Payments" },
      { label: "Role", value: "Founder / Product / Solo Build" },
      { label: "Status", value: "Submitted Build" },
      { label: "Event", value: "Consensus 2025" },
    ],
    sections: [
      {
        label: "01 / Problem",
        heading: "Subscription fatigue makes premium content feel rigid.",
        body: [
          "Crona was designed around a simple problem: people want individual articles, videos, and courses without being forced into another monthly or annual subscription.",
          "Premium content often sits behind rigid paywalls. The user either commits to the full plan or walks away, even when they only want one piece of content.",
        ],
      },
      {
        label: "02 / Product",
        heading: "Micro-subscriptions for pay-per-use access.",
        body: [
          "The concept was a decentralized micro-subscription platform where users could unlock only the content they wanted, with payments starting as low as $0.05.",
          "The goal was to make premium access feel more flexible: on-demand, small-ticket, and tied to the actual piece of content being unlocked.",
        ],
      },
      {
        label: "03 / Build",
        heading: "A team project became a solo grind by day two.",
        body: [
          "What started as a team project turned into a solo build after both teammates disappeared. I was non-technical, building under pressure, trying to vibe-code my way through Stellar, passkeys, wallet creation, and the submission requirements.",
          "At midnight on the final day, Munk, an AI and full-stack engineer, joined. We stayed up debugging, got wallet creation with passkeys and the Stellar SDK working, and generated and funded a real wallet on-chain.",
        ],
      },
      {
        label: "04 / Tradeoff",
        heading: "The product was alive, but still buggy.",
        body: [
          "The submission worked partially. It was still buggy, but it existed. Near the end, the priority shifted from fixing every issue to finishing the presentation, documentation, technical showcase, and submission materials.",
          "That tradeoff was uncomfortable, but necessary. A hackathon deadline forces a decision between polish and proof.",
        ],
      },
      {
        label: "05 / Result",
        heading: "Submitted at Consensus 2025.",
        body: [
          "Crona was submitted at the Consensus 2025 Hackathon in Toronto as a working technical showcase with Stellar wallet infrastructure, passkeys, and micro-payment flows in progress.",
          "It was not perfect. It was still worth it because it proved I could stay in the problem, ask for help, debug with technical teams, and keep shipping under pressure.",
        ],
      },
      {
        label: "06 / Lesson",
        heading: "Never give up when the work gets hard.",
        body: [
          "The biggest lesson was not a framework or API. It was that showing up when the project gets uncomfortable is part of the work.",
          "Sometimes the win is not the perfect product. It is the lessons, the people you meet, the grit you build, and the decision to keep going.",
        ],
      },
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Field Notes                                                         */
/* ------------------------------------------------------------------ */
export type NoteBlock =
  | { type: "p"; text: string }
  | { type: "quote"; text: string }
  | { type: "h"; text: string };

export type Note = {
  slug: string;
  date: string;
  category: string;
  title: string;
  dek: string;
  readingTime: string;
  body: NoteBlock[];
};

export const notes: Note[] = [
  {
    slug: "first-saas-mvp",
    date: "May 2026",
    category: "SaaS",
    title: "What I Learned Building My First SaaS MVP",
    dek: "The first version of a SaaS product does not need to be impressive. It needs to expose whether the problem is real.",
    readingTime: "4 min read",
    body: [
      { type: "p", text: "The first version of a SaaS product does not need to be impressive. It needs to expose whether the problem is real." },
      { type: "p", text: "When I started IronStamp, the temptation was to build everything: dashboards, integrations, automations, settings. The useful version was much smaller. It only had to make one painful thing — tracking certifications and their expirations — clearly easier than a spreadsheet." },
      { type: "quote", text: "An MVP is not a smaller product. It is a sharper question." },
      { type: "p", text: "Everything I added before talking to the customer was a guess. Everything I added after was a decision. The gap between those two modes is the whole game." },
      { type: "p", text: "The MVP's job is to get you into that second mode as fast as possible — to turn assumptions into evidence so you can stop arguing with yourself and start responding to the market." },
    ],
  },
  {
    slug: "spreadsheets",
    date: "Apr 2026",
    category: "Product",
    title: "Why Small Businesses Still Run on Spreadsheets",
    dek: "A note on why manual systems survive, and what software has to do to replace them.",
    readingTime: "5 min read",
    body: [
      { type: "p", text: "Spreadsheets are not always a sign of incompetence. Often they are the fastest flexible system available." },
      { type: "p", text: "A spreadsheet has no onboarding, no permissions to configure, no vendor to evaluate. It bends to whatever the business actually does, including the parts no software vendor anticipated." },
      { type: "quote", text: "A SaaS product has to be clearly better, not just more modern." },
      { type: "p", text: "If a tool is only marginally better than the spreadsheet, the switching cost wins and the spreadsheet stays. The bar is not 'nicer interface'. The bar is 'removes a real, recurring pain the owner can name'." },
      { type: "p", text: "That is why I look for places where the spreadsheet quietly fails: when deadlines are missed, when documents go missing, when one person becomes the single point of failure. Those are the cracks where focused software earns its place." },
    ],
  },
  {
    slug: "ai-solo-founders",
    date: "Mar 2026",
    category: "AI",
    title: "AI Makes Solo Founders Faster, Not Automatically Better",
    dek: "AI can help one person build more than before — but it does not replace judgment, taste, or distribution.",
    readingTime: "4 min read",
    body: [
      { type: "p", text: "AI can help one person build far more than before. It does not replace judgment, taste, distribution, or customer understanding." },
      { type: "p", text: "What AI compresses is the distance between an idea and a working version of it. What it does not compress is knowing which idea is worth working on, or who it is for." },
      { type: "quote", text: "Leverage multiplies direction. It does not supply it." },
      { type: "p", text: "Used well, AI is leverage on execution. Used poorly, it is a faster way to build the wrong thing with more confidence. The constraint has shifted from 'can I build it' to 'should I, and for whom'." },
    ],
  },
  {
    slug: "hackathons-vs-startups",
    date: "Feb 2026",
    category: "Execution",
    title: "Hackathons Teach Speed, But Startups Require Persistence",
    dek: "A hackathon rewards compressed execution. A startup rewards repeated execution after the excitement is gone.",
    readingTime: "3 min read",
    body: [
      { type: "p", text: "A hackathon rewards compressed execution. A startup rewards repeated execution after the excitement is gone." },
      { type: "p", text: "Winning ATLAS taught me how much can be done in a weekend with a clear story and ruthless prioritization. Building IronStamp taught me what happens after the weekend ends — when there is no audience, no deadline, and no applause." },
      { type: "quote", text: "Momentum from a deadline is borrowed. Momentum from a habit is owned." },
      { type: "p", text: "Both skills matter. The hackathon proves you can move. The startup proves you can keep moving when nobody is watching." },
    ],
  },
  {
    slug: "distribution",
    date: "Jan 2026",
    category: "Strategy",
    title: "Ideas Are Cheap. Distribution Is the Game.",
    dek: "The market does not reward the person with the idea. It rewards the person who can get the product in front of the right people.",
    readingTime: "4 min read",
    body: [
      { type: "p", text: "The market does not reward the person with the idea. It rewards the person who can get the product in front of the right people and keep improving it." },
      { type: "p", text: "Early on I overvalued ideas and undervalued reach. A mediocre product with a clear path to its users beats a beautiful product nobody can find." },
      { type: "quote", text: "Distribution is not a phase that comes after the product. It is part of the product." },
      { type: "p", text: "Now I treat distribution as a design constraint from day one: who is this for, where do they already gather, and how does this reach them without me explaining it in person every time?" },
    ],
  },
];

export function getNote(slug: string) {
  return notes.find((n) => n.slug === slug);
}

export function getAdjacentNotes(slug: string) {
  const i = notes.findIndex((n) => n.slug === slug);
  return {
    prev: i > 0 ? notes[i - 1] : null,
    next: i >= 0 && i < notes.length - 1 ? notes[i + 1] : null,
  };
}

/* ------------------------------------------------------------------ */
/* Resume                                                              */
/* ------------------------------------------------------------------ */
export type TimelineEntry = {
  period: string;
  title: string;
  org: string;
  description: string;
};

export const resume = {
  education: [
    {
      period: "Current",
      title: "Business / Entrepreneurship",
      org: "Babson College",
      description:
        "Studying entrepreneurship with a focus on SaaS, startup execution, and business strategy.",
    },
    {
      period: "Transfer",
      title: "Business Transfer",
      org: "Bunker Hill Community College",
      description:
        "Phi Theta Kappa and Dean's List recognition, with business club involvement, presentations, and student-led workshops.",
    },
  ] as TimelineEntry[],
  founderWork: [
    {
      period: "2024 — Present",
      title: "Founder — IronStamp",
      org: "Compliance SaaS",
      description:
        "Built and launched a SaaS product for HVAC certification and compliance tracking. Owned product strategy, MVP development, positioning, customer discovery, pricing, website, and go-to-market.",
    },
    {
      period: "2025",
      title: "Hackathon Competitor / Builder",
      org: "ATLAS · Transfer Fellowship · Consensus2025",
      description:
        "Built multiple startup and software projects under deadline pressure across no-code, education, Polkadot, Stellar, passkeys, and blockchain payments.",
    },
    {
      period: "Ongoing",
      title: "Business & Finance Club",
      org: "Babson College",
      description:
        "Led presentations and contributed to student business programming focused on entrepreneurship and practical business education.",
    },
    {
      period: "Ongoing",
      title: "Part-Time Work Experience",
      org: "Alongside studies",
      description:
        "Worked part-time while studying and building — developing discipline, reliability, communication, and operational resilience.",
    },
  ] as TimelineEntry[],
  hackathons: [
    {
      period: "2025",
      title: "1st Place — No-Code Track",
      org: "Harvard x EasyA Hackathon",
      description: "Built ATLAS, a travel NFT and rewards product.",
    },
    {
      period: "2025",
      title: "3rd Place",
      org: "HackBHCC25",
      description:
        "Built the Honors-to-Elite Transfer Fellowship platform concept.",
    },
    {
      period: "2025",
      title: "Submitted Build — Crona",
      org: "Consensus2025, Toronto",
      description:
        "Submitted a decentralized micro-subscription platform involving Stellar wallet infrastructure, passkeys, and pay-per-use content payments.",
    },
  ] as TimelineEntry[],
  recognition: [
    { title: "Founder of IronStamp", context: "Active compliance SaaS" },
    { title: "1st Place — Harvard x EasyA", context: "No-Code Track" },
    { title: "3rd Place — HackBHCC25", context: "Transfer Fellowship" },
    { title: "Consensus2025 Submitted Build", context: "Crona / Stellar" },
    { title: "Phi Theta Kappa", context: "Honor society" },
    { title: "Dean's List", context: "Academic recognition" },
  ],
  skills: [
    "Product strategy",
    "SaaS development",
    "AI-assisted coding",
    "React",
    "Next.js",
    "Supabase",
    "Vercel",
    "Stellar",
    "Passkeys",
    "No-code tools",
    "MVP development",
    "Business strategy",
    "Pitching",
    "Market research",
    "Founder-led validation",
    "Startup execution",
  ],
};

/* ------------------------------------------------------------------ */
/* Operating Principles (About)                                        */
/* ------------------------------------------------------------------ */
export const principles = [
  {
    n: "01",
    title: "Build from painful problems.",
    body: "Good products start where something is already broken, boring, or expensive to do by hand.",
  },
  {
    n: "02",
    title: "Ship before it feels perfect.",
    body: "The first version exists to expose whether the problem is real, not to impress anyone.",
  },
  {
    n: "03",
    title: "Learn from the market.",
    body: "Nobody cares about an idea until it solves a real problem for a real person. The market decides.",
  },
  {
    n: "04",
    title: "Use AI as leverage, not a crutch.",
    body: "AI compresses execution. It does not replace judgment, taste, or distribution.",
  },
  {
    n: "05",
    title: "Stay close to execution.",
    body: "The best founders are operators. Direction matters more than motion, but motion is non-negotiable.",
  },
];

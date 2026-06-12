export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  slug: string;
  number: string;
  status: string;
  title: string;
  /** Short display title for dense index rows. */
  shortTitle: string;
  oneLiner: string;
  description: string;
  tags: string[];
  year: string;
  /** Index-table field column, e.g. "SAAS + COMPLIANCE". */
  field: string;
  category: string;
  role: string;
  result: string;
  caseStudy?: string;
  href?: string;
  image?: ProjectImage;
  featured: boolean;
};

export const projects: Project[] = [
  {
    slug: "ironstamp",
    number: "01",
    status: "Active MVP",
    title: "IronStamp",
    shortTitle: "IronStamp",
    oneLiner: "Inspection-ready compliance tracking for HVAC teams.",
    description:
      "A focused platform for Massachusetts HVAC businesses to track certifications, license expirations, SMS and email reminders, document storage, and one-click PDF compliance reports.",
    tags: ["SaaS", "Compliance", "HVAC", "SMS", "Founder-Led"],
    year: "2026",
    field: "SaaS + Compliance",
    category: "SaaS / Compliance",
    role: "Founder / Product / Build / Strategy",
    result: "HVAC compliance tracking",
    caseStudy: "ironstamp",
    image: {
      src: "/image.png",
      alt: "IronStamp compliance dashboard showing certification alerts and expiring licenses",
      width: 2880,
      height: 1366,
    },
    featured: true,
  },
  {
    slug: "atlas",
    number: "02",
    status: "1st Place",
    title: "ATLAS",
    shortTitle: "ATLAS",
    oneLiner: "A Polkadot travel passport for verifiable memories.",
    description:
      "A location-verified travel product that turns real-world check-ins into collectible NFT passport stamps, overlooked destinations, and on-chain proof of exploration. Won 1st place in the No-Code Track at Harvard x EasyA.",
    tags: ["Hackathon", "No-Code", "Polkadot", "Travel", "1st Place"],
    year: "2024",
    field: "Web3 + Travel",
    category: "Web3 / Travel",
    role: "Product / Strategy / No-Code Build",
    result: "Harvard x EasyA",
    caseStudy: "atlas",
    image: {
      src: "/ATLAS.png",
      alt: "ATLAS landing page — Travel the World, Mint Your Story, powered by Polkadot",
      width: 2880,
      height: 1344,
    },
    featured: true,
  },
  {
    slug: "transfer-fellowship",
    number: "03",
    status: "3rd Place",
    title: "Honors-to-Elite Transfer Fellowship",
    shortTitle: "Transfer Fellowship",
    oneLiner:
      "A platform helping ambitious community college students transfer to elite universities.",
    description:
      "Built at HackBHCC25, the MVP combined elite transfer resources, essay strategy, application timelines, alumni mentorship, and structured guidance for high-achieving BHCC students. Won 3rd place.",
    tags: ["Education", "Transfer", "Resources", "Mentorship", "3rd Place"],
    year: "2025",
    field: "Education",
    category: "Education",
    role: "Product / Strategy / Team Collaboration",
    result: "HackBHCC25",
    caseStudy: "transfer-fellowship",
    image: {
      src: "/BHCC.png",
      alt: "Honors-to-Elite Transfer Fellowship landing page — From Bunker Hill to the Ivy League",
      width: 2820,
      height: 1346,
    },
    featured: true,
  },
  {
    slug: "consensus2025",
    number: "04",
    status: "Submitted Build",
    title: "Crona",
    shortTitle: "Crona",
    oneLiner:
      "A Stellar micro-subscription product for pay-per-use premium content.",
    description:
      "Submitted at the Consensus 2025 Hackathon: a decentralized micro-subscription platform for unlocking articles, videos, and courses on demand from as little as $0.05, with passkey wallet creation and Stellar SDK work pushed through under extreme deadline pressure.",
    tags: ["Stellar", "Passkeys", "Payments", "Hackathon"],
    year: "2025",
    field: "Blockchain + Payments",
    category: "Blockchain / Payments",
    role: "Founder / Product / Solo Build",
    result: "Consensus 2025",
    caseStudy: "consensus2025",
    image: {
      src: "/Consensus.jpeg",
      alt: "Riyad Scally at the Consensus 2025 EasyA Hackathon in Toronto",
      width: 1280,
      height: 960,
    },
    featured: true,
  },
  {
    slug: "fomohouse",
    number: "05",
    status: "Experiment",
    title: "FomoHouse",
    shortTitle: "FomoHouse",
    oneLiner: "Real-time voice rooms for traders, organized by ticker.",
    description:
      "A trading voice chat experiment where traders can jump into live rooms organized by stock, crypto, or market topic and talk through real-time moves with shared context.",
    tags: ["Social", "Voice", "Markets", "Experiment"],
    year: "2025",
    field: "Social + Markets",
    category: "Consumer / Markets",
    role: "Founder / Product / Build",
    result: "Live voice rooms",
    href: "https://fomohouse.vercel.app/",
    featured: false,
  },
];

export const featuredProjects = projects.filter((p) => p.featured);

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

/* ------------------------------------------------------------------ */
/* Hackathon / Shipping Archive                                        */
/* ------------------------------------------------------------------ */
export type ArchiveEntry = {
  year: string;
  project: string;
  line: string;
  result: string;
  event: string;
  caseStudy: string;
  image: ProjectImage;
};

export const archive: ArchiveEntry[] = [
  {
    year: "2024",
    project: "ATLAS",
    line: "A Polkadot travel passport for verifiable memories.",
    result: "1st Place",
    event: "Harvard x EasyA",
    caseStudy: "atlas",
    image: {
      src: "/EasyAharvard.jpeg",
      alt: "Riyad Scally at the Harvard x EasyA hackathon beside the EasyA and Polkadot banner",
      width: 1600,
      height: 1200,
    },
  },
  {
    year: "2025",
    project: "Transfer Fellowship",
    line: "Elite transfer resources, essay strategy, timelines, and mentorship.",
    result: "3rd Place",
    event: "HackBHCC25",
    caseStudy: "transfer-fellowship",
    image: {
      src: "/BHCC25.jpeg",
      alt: "Team presenting the Honors-to-Elite Transfer Fellowship at HackBHCC25",
      width: 1280,
      height: 960,
    },
  },
  {
    year: "2025",
    project: "Crona",
    line: "Micro-access for premium content using Stellar payments.",
    result: "Submitted Build",
    event: "Consensus 2025",
    caseStudy: "consensus2025",
    image: {
      src: "/Consensus.jpeg",
      alt: "Riyad Scally at the Consensus 2025 EasyA Hackathon with teammate Mayank Kumar",
      width: 1280,
      height: 960,
    },
  },
];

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
  hero?: ProjectImage;
  pullQuote: string;
  links?: { label: string; href: string }[];
  eventPhoto?: ProjectImage & { caption: string };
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
    hero: {
      src: "/image.png",
      alt: "IronStamp compliance dashboard showing certification alerts and expiring licenses",
      width: 2880,
      height: 1366,
    },
    pullQuote:
      "A painful, boring problem is often better than an exciting, vague idea.",
    meta: [
      { label: "Project", value: "IronStamp" },
      { label: "Category", value: "SaaS / Compliance" },
      { label: "Role", value: "Founder" },
      { label: "Status", value: "Active MVP" },
      { label: "Focus", value: "Compliance Tracking" },
    ],
    links: [
      {
        label: "View Live Demo",
        href: "https://www.ironstamp.app/",
      },
    ],
    sections: [
      {
        label: "Problem",
        heading: "The process was manual, fragile, and easy to forget.",
        body: [
          "Small HVAC companies and service businesses often track employee certifications by hand. That works with a few employees, but it becomes risky as the team grows.",
          "Certifications expire. Licenses need renewal. Documents get lost. Reminders are handled from memory. Compliance becomes reactive and stressful because nothing is centralized.",
        ],
      },
      {
        label: "Insight",
        heading: "The opportunity was focus, not feature count.",
        body: [
          "The opening was not to build a complicated enterprise compliance platform. It was to build a simple, focused tool for teams still using spreadsheets and manual follow-up.",
          "Most small businesses do not need more software complexity. They need one clean system that makes deadlines visible and documents easy to find.",
        ],
      },
      {
        label: "Product",
        heading: "One place for credentials, deadlines, and documentation.",
        body: [
          "IronStamp gives teams a central place to manage credentials, expiration dates, reminders, and compliance documentation.",
          "The product is built around practical workflows: add employees, upload credentials, track expiration dates, send reminders, search the document vault, and generate inspection-ready PDF reports when needed.",
        ],
      },
      {
        label: "Build",
        heading: "Built lean, around the real workflow.",
        body: [
          "IronStamp was built as a SaaS product focused on certification tracking, expiration reminders, document storage, and report generation using AI-assisted development and fast validation loops.",
          "Every screen maps to something a manager already does manually, so adoption does not require changing how the team thinks about compliance, only where they do it.",
        ],
      },
      {
        label: "Result",
        heading: "A flagship product and a real test of positioning.",
        body: [
          "IronStamp became my flagship SaaS project and a practical test of product positioning, market research, MVP development, and founder-led validation.",
          "It is the clearest proof of how I move from a painful problem to a working, focused product.",
        ],
      },
      {
        label: "Lessons",
        heading: "Get close enough to understand the current system.",
        body: [
          "Small businesses care about clarity, reliability, and time saved, not features.",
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
      "How ATLAS was built, positioned, and shipped under hackathon conditions, and won 1st place.",
    hero: {
      src: "/ATLAS.png",
      alt: "ATLAS landing page — Travel the World, Mint Your Story, powered by Polkadot",
      width: 2880,
      height: 1344,
    },
    pullQuote:
      "Speed matters, but narrative decides whether a product feels inevitable or forgettable.",
    links: [
      {
        label: "View Live Demo",
        href: "https://atlas-world-legacy.vercel.app/",
      },
      {
        label: "View Pitch Deck",
        href: "https://canva.link/83q305rrmaaedua",
      },
      {
        label: "EasyA on LinkedIn",
        href: "https://www.linkedin.com/posts/microsoft-facebook-and-stripe-what-do-share-7322710068959879168-GpPU/",
      },
    ],
    eventPhoto: {
      src: "/EasyAharvard.jpeg",
      alt: "Riyad Scally at the Harvard x EasyA hackathon beside the EasyA and Polkadot banner",
      caption: "Harvard x EasyA / 1st Place, No-Code Track",
      width: 1600,
      height: 1200,
    },
    meta: [
      { label: "Project", value: "ATLAS" },
      { label: "Category", value: "Web3 / Travel" },
      { label: "Role", value: "Product / Strategy" },
      { label: "Result", value: "1st Place" },
      { label: "Event", value: "Harvard x EasyA" },
    ],
    sections: [
      {
        label: "Problem",
        heading: "Travel is meaningful, but its record is scattered.",
        body: [
          "Travel is emotionally meaningful, but the digital record of it is fragmented across photos, social media, maps, and private notes.",
          "There is no simple way to turn places visited into portable, collectible proof with identity, status, and rewards attached.",
        ],
      },
      {
        label: "Insight",
        heading: "Memory, status, proof, and incentives together.",
        body: [
          "A travel product becomes far more interesting when it combines memory, status, proof, and incentives in one place.",
          "People do not just want to visit places. They want to remember them, show them, and sometimes be rewarded for them.",
        ],
      },
      {
        label: "Product",
        heading: "A collectible map of where you have been.",
        body: [
          "ATLAS was built as a travel NFT and rewards product powered by Polkadot. Users could claim GPS-verified NFTs, build a digital travel passport, and create a collectible map of the places they had visited.",
          "The experience turned a private memory into portable, shareable proof.",
        ],
      },
      {
        label: "Build",
        heading: "Shipped no-code, under hackathon time.",
        body: [
          "The product was built in the No-Code Track, which meant the entire concept had to be assembled, demoed, and pitched in a compressed window.",
          "That constraint forced ruthless prioritization: build the smallest thing that makes the idea feel real to a judge in minutes.",
        ],
      },
      {
        label: "Result",
        heading: "1st place, No-Code Track.",
        body: [
          "ATLAS won 1st place in the No-Code Track at the Harvard x EasyA Hackathon.",
          "It was a clean test of moving from concept to a defensible, demo-ready product under real pressure.",
        ],
      },
      {
        label: "Lessons",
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
    hero: {
      src: "/BHCC.png",
      alt: "Honors-to-Elite Transfer Fellowship landing page — From Bunker Hill to the Ivy League",
      width: 2820,
      height: 1346,
    },
    pullQuote: "When the user pain is personal, the insight is sharper.",
    links: [
      {
        label: "View Live Demo",
        href: "https://bhcc-hackathon.vercel.app/",
      },
    ],
    eventPhoto: {
      src: "/BHCC25.jpeg",
      alt: "Team presenting the Honors-to-Elite Transfer Fellowship at HackBHCC25",
      caption: "HackBHCC25 / 3rd Place",
      width: 1280,
      height: 960,
    },
    meta: [
      { label: "Project", value: "Transfer Fellowship" },
      { label: "Category", value: "Education" },
      { label: "Role", value: "Product / Strategy" },
      { label: "Result", value: "3rd Place" },
      { label: "Event", value: "HackBHCC25" },
    ],
    sections: [
      {
        label: "Problem",
        heading: "Talent without access to elite transfer knowledge.",
        body: [
          "Many high-achieving community college students have the talent to transfer to elite schools, but they do not always have access to elite transfer knowledge.",
          "The gap is not just academic. It is informational, strategic, and network-based.",
        ],
      },
      {
        label: "Insight",
        heading: "Motivation is not enough. Students need structure.",
        body: [
          "A transfer student does not only need motivation. They need structure: deadlines, essay help, mentors, examples, and a clear understanding of what elite schools actually evaluate.",
          "The strongest education products combine information, structure, and accountability.",
        ],
      },
      {
        label: "Product",
        heading: "Coaching, essays, deadlines, and mentorship in one place.",
        body: [
          "The platform was designed to support students through transfer resources, essay guidance, application timelines, an alumni mentor directory, curated playbooks, and advising.",
          "It packaged the implicit knowledge of elite transfers into a structured, navigable system.",
        ],
      },
      {
        label: "Build",
        heading: "Designed and pitched in a team, under time.",
        body: [
          "The MVP concept was built collaboratively at HackBHCC25, combining product strategy, user insight, and a focused pitch.",
          "The constraint sharpened the product down to the parts that mattered most for an ambitious transfer applicant.",
        ],
      },
      {
        label: "Result",
        heading: "3rd place at HackBHCC25.",
        body: [
          "The project won 3rd place at HackBHCC25.",
          "It validated that lived-experience problems produce sharper products and clearer pitches.",
        ],
      },
      {
        label: "Lessons",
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
    pullQuote:
      "Sometimes the win is not the perfect product. It is refusing to disappear when the work gets uncomfortable.",
    links: [
      {
        label: "View Pitch Deck",
        href: "https://canva.link/b0yejzjmolf8ssp",
      },
    ],
    eventPhoto: {
      src: "/Consensus.jpeg",
      alt: "Riyad Scally at the Consensus EasyA Hackathon with teammate Mayank Kumar",
      caption: "Consensus 2025 / Submitted Build",
      width: 1280,
      height: 960,
    },
    meta: [
      { label: "Project", value: "Crona" },
      { label: "Category", value: "Blockchain / Payments" },
      { label: "Role", value: "Founder / Product / Solo Build" },
      { label: "Status", value: "Submitted Build" },
      { label: "Event", value: "Consensus 2025" },
    ],
    sections: [
      {
        label: "Problem",
        heading: "Subscription fatigue makes premium content feel rigid.",
        body: [
          "Crona was designed around a simple problem: people want individual articles, videos, and courses without being forced into another monthly or annual subscription.",
          "Premium content often sits behind rigid paywalls. The user either commits to the full plan or walks away, even when they only want one piece of content.",
        ],
      },
      {
        label: "Product",
        heading: "Micro-subscriptions for pay-per-use access.",
        body: [
          "The concept was a decentralized micro-subscription platform where users could unlock only the content they wanted, with payments starting as low as $0.05.",
          "The goal was to make premium access feel more flexible: on-demand, small-ticket, and tied to the actual piece of content being unlocked.",
        ],
      },
      {
        label: "Build",
        heading: "A team project became a solo grind by day two.",
        body: [
          "What started as a team project turned into a solo build after both teammates disappeared. I was non-technical, building under pressure, trying to vibe-code my way through Stellar, passkeys, wallet creation, and the submission requirements.",
          "At midnight on the final day, Munk, an AI and full-stack engineer, joined. We stayed up debugging, got wallet creation with passkeys and the Stellar SDK working, and generated and funded a real wallet on-chain.",
        ],
      },
      {
        label: "Tradeoff",
        heading: "The product was alive, but still buggy.",
        body: [
          "The submission worked partially. It was still buggy, but it existed. Near the end, the priority shifted from fixing every issue to finishing the presentation, documentation, technical showcase, and submission materials.",
          "That tradeoff was uncomfortable, but necessary. A hackathon deadline forces a decision between polish and proof.",
        ],
      },
      {
        label: "Result",
        heading: "Submitted at Consensus 2025.",
        body: [
          "Crona was submitted at the Consensus 2025 Hackathon in Toronto as a working technical showcase with Stellar wallet infrastructure, passkeys, and micro-payment flows in progress.",
          "It was not perfect. It was still worth it because it proved I could stay in the problem, ask for help, debug with technical teams, and keep shipping under pressure.",
        ],
      },
      {
        label: "Lesson",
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

export function getAdjacentCaseStudy(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  return caseStudies[(i + 1) % caseStudies.length];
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
    readingTime: "1 min read",
    body: [
      { type: "p", text: "The first version of a SaaS product does not need to be impressive. It needs to expose whether the problem is real." },
      { type: "p", text: "When I started IronStamp, the temptation was to build everything: dashboards, integrations, automations, settings. The useful version was much smaller. It only had to make one painful thing, tracking certifications and their expirations, clearly easier than a spreadsheet." },
      { type: "quote", text: "An MVP is not a smaller product. It is a sharper question." },
      { type: "p", text: "Everything I added before talking to the customer was a guess. Everything I added after was a decision. The gap between those two modes is the whole game." },
      { type: "p", text: "The MVP's job is to get you into that second mode as fast as possible: to turn assumptions into evidence so you can stop arguing with yourself and start responding to the market." },
    ],
  },
  {
    slug: "ai-solo-founders",
    date: "Mar 2026",
    category: "AI",
    title: "AI Makes Solo Founders Faster, Not Automatically Better",
    dek: "AI can help one person build more than before, but it does not replace judgment, taste, or distribution.",
    readingTime: "1 min read",
    body: [
      { type: "p", text: "AI can help one person build far more than before. It does not replace judgment, taste, distribution, or customer understanding." },
      { type: "p", text: "What AI compresses is the distance between an idea and a working version of it. What it does not compress is knowing which idea is worth working on, or who it is for." },
      { type: "quote", text: "Leverage multiplies direction. It does not supply it." },
      { type: "p", text: "Used well, AI is leverage on execution. Used poorly, it is a faster way to build the wrong thing with more confidence. The constraint has shifted from 'can I build it' to 'should I, and for whom'." },
    ],
  },
  {
    slug: "distribution",
    date: "Mar 2026",
    category: "Strategy",
    title: "Ideas Are Cheap. Distribution Is the Game.",
    dek: "The market does not reward the person with the idea. It rewards the person who can get the product in front of the right people.",
    readingTime: "1 min read",
    body: [
      { type: "p", text: "The market does not reward the person with the idea. It rewards the person who can get the product in front of the right people and keep improving it." },
      { type: "p", text: "Early on I overvalued ideas and undervalued reach. A mediocre product with a clear path to its users beats a beautiful product nobody can find." },
      { type: "quote", text: "Distribution is not a phase that comes after the product. It is part of the product." },
      { type: "p", text: "Now I treat distribution as a design constraint from day one: who is this for, where do they already gather, and how does this reach them without me explaining it in person every time?" },
    ],
  },
  {
    slug: "spreadsheets",
    date: "Jul 2025",
    category: "Product",
    title: "Why Small Businesses Still Run on Spreadsheets",
    dek: "A note on why manual systems survive, and what software has to do to replace them.",
    readingTime: "1 min read",
    body: [
      { type: "p", text: "Spreadsheets are not always a sign of incompetence. Often they are the fastest flexible system available." },
      { type: "p", text: "A spreadsheet has no onboarding, no permissions to configure, no vendor to evaluate. It bends to whatever the business actually does, including the parts no software vendor anticipated." },
      { type: "quote", text: "A SaaS product has to be clearly better, not just more modern." },
      { type: "p", text: "If a tool is only marginally better than the spreadsheet, the switching cost wins and the spreadsheet stays. The bar is not 'nicer interface'. The bar is 'removes a real, recurring pain the owner can name'." },
      { type: "p", text: "That is why I look for places where the spreadsheet quietly fails: when deadlines are missed, when documents go missing, when one person becomes the single point of failure. Those are the cracks where focused software earns its place." },
    ],
  },
  {
    slug: "hackathons-vs-startups",
    date: "Apr 2025",
    category: "Execution",
    title: "Hackathons Teach Speed, But Startups Require Persistence",
    dek: "A hackathon rewards compressed execution. A startup rewards repeated execution after the excitement is gone.",
    readingTime: "1 min read",
    body: [
      { type: "p", text: "A hackathon rewards compressed execution. A startup rewards repeated execution after the excitement is gone." },
      { type: "p", text: "Winning ATLAS taught me how much can be done in a weekend with a clear story and ruthless prioritization. Building IronStamp taught me what happens after the weekend ends, when there is no audience, no deadline, and no applause." },
      { type: "quote", text: "Momentum from a deadline is borrowed. Momentum from a habit is owned." },
      { type: "p", text: "Both skills matter. The hackathon proves you can move. The startup proves you can keep moving when nobody is watching." },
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
/* Operating Principles                                                */
/* ------------------------------------------------------------------ */
export type Principle = {
  n: string;
  title: string;
  body: string;
  /** Italic pull line revealed on hover/focus. */
  quote: string;
};

export const principles: Principle[] = [
  {
    n: "01",
    title: "Build from painful problems",
    body: "Good products start where something is already broken, boring, or expensive to do by hand.",
    quote: "Pain is the clearest market signal there is.",
  },
  {
    n: "02",
    title: "Ship before it feels perfect",
    body: "The first version exists to expose whether the problem is real, not to impress anyone.",
    quote: "An MVP is not a smaller product. It is a sharper question.",
  },
  {
    n: "03",
    title: "Learn from the market",
    body: "Nobody cares about an idea until it solves a real problem for a real person. The market decides.",
    quote: "Everything added after talking to a customer is a decision.",
  },
  {
    n: "04",
    title: "Use AI as leverage, not a crutch",
    body: "AI compresses execution. It does not replace judgment, taste, or distribution.",
    quote: "Leverage multiplies direction. It does not supply it.",
  },
  {
    n: "05",
    title: "Stay close to execution",
    body: "The best founders are operators. Direction matters more than motion, but motion is non-negotiable.",
    quote: "The clearest proof is the work.",
  },
];

/* ------------------------------------------------------------------ */
/* About narrative                                                     */
/* ------------------------------------------------------------------ */
export const aboutNarrative = [
  {
    label: "Origin",
    heading: "I started with business, not theory.",
    body: [
      "My path has not been linear. I started with business experiments early: e-commerce, copywriting, agency work, and different startup ideas. Some made money. Some failed. Each one helped me understand another part of the founder skill stack.",
      "Sales taught me that nobody cares about an idea unless it solves a real problem. Failed projects taught me that execution matters more than motivation.",
    ],
  },
  {
    label: "Building",
    heading: "Now I build for practical leverage.",
    body: [
      "I build products because I care about practical leverage: problems where software can remove friction, replace manual work, and help people operate with more clarity.",
      "Hackathons taught me how fast a product can move when the deadline is real. AI taught me that a solo founder can build faster than ever, but only with clear thinking, correct prioritization, and closeness to the market.",
    ],
  },
  {
    label: "Direction",
    heading: "The goal is to be an operator, not an idea person.",
    body: [
      "Today my focus is simple: build useful products, validate them with real users, and keep improving my ability to turn problems into companies.",
      "Good products start with painful problems. Speed matters, but direction matters more. Distribution is not optional. And the best founders are not just idea people; they are operators.",
    ],
  },
];

export const aboutFocus = [
  "Practical SaaS products",
  "AI-assisted development",
  "Startup validation",
  "Business strategy",
  "Product positioning",
  "Automation",
  "Overlooked industries",
  "Founder-led sales",
  "Rapid prototyping",
  "Adaptive systems",
  "Machine learning",
  "Consumer health",
  "Biometrics",
  "Data science",
  "Data analysis",
  "Data visualization",
];

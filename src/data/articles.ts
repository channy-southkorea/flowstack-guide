export type TocItem = { id: string; label: string };

export type Article = {
  slug: string;
  category: string;
  title: string;
  headline: string;
  description: string;
  excerpt: string;
  navTitle: string;
  publishedAt: string;
  updatedAt: string;
  readMinutes: number;
  tools: string[];
  target: "make" | "elevenlabs" | "meetgeek" | "reclaim" | "timedoctor";
  featured?: boolean;
  toc: TocItem[];
};

export const SITE = {
  name: "FlowStack Guide",
  tagline: "Independent B2B SaaS comparisons",
  description:
    "Plan-by-plan comparisons of the B2B and AI tools teams actually buy. Every price is read from the vendor's own pricing page, and every page says when we checked.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://flowstackguide.vercel.app",
  pricingChecked: "December 9, 2026",
};

export const articles: Article[] = [
  {
    slug: "make-vs-zapier",
    navTitle: "Make vs Zapier",
    category: "Automation",
    title: "Make vs Zapier (2026): Pricing, Credits and AI Workflows Compared",
    headline: "Make vs Zapier in 2026: which automation platform actually costs less?",
    description:
      "Make and Zapier bill in different units — credits versus tasks. We compare every published plan, run the same 5,000-run workflow through both, and explain where AI agents change the math.",
    excerpt:
      "One platform counts module actions, the other counts successful steps. That single difference moves a 10,000-run workflow from $16 a month to $129.",
    publishedAt: "2026-12-02",
    updatedAt: "2026-12-09",
    readMinutes: 12,
    tools: ["Make", "Zapier"],
    target: "make",
    featured: true,
    toc: [
      { id: "verdict", label: "The short verdict" },
      { id: "pricing", label: "Pricing, side by side" },
      { id: "billing-units", label: "Credits vs tasks: the only difference that matters" },
      { id: "cost-math", label: "The same workflow, priced on both" },
      { id: "builder", label: "Builder and debugging experience" },
      { id: "ai", label: "AI agents and MCP in 2026" },
      { id: "integrations", label: "Integration coverage" },
      { id: "teams", label: "Teams, governance and scaling" },
      { id: "who", label: "Who should pick which" },
      { id: "faq", label: "FAQ" },
    ],
  },
  {
    slug: "elevenlabs-review-pricing",
    navTitle: "ElevenLabs pricing",
    category: "AI audio",
    title: "ElevenLabs Review 2026: Plans, Credits and the Real Cost per Minute",
    headline: "ElevenLabs review (2026): what each plan really buys you",
    description:
      "Every ElevenLabs plan from Free to Business, the credit cost of text to speech, dubbing and speech to text, and worked examples for creators, agencies and product teams.",
    excerpt:
      "A 30-minute Starter plan sounds generous until you price dubbing by the minute. Here is the credit math behind each tier, and the plan that fits each workload.",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-09",
    readMinutes: 11,
    tools: ["ElevenLabs"],
    target: "elevenlabs",
    toc: [
      { id: "verdict", label: "The short verdict" },
      { id: "what", label: "What ElevenLabs actually is" },
      { id: "pricing", label: "Every plan, priced" },
      { id: "credits", label: "What a credit buys" },
      { id: "workloads", label: "Four workloads, four plans" },
      { id: "fine-print", label: "Fine print that changes the bill" },
      { id: "quality", label: "Voice quality and where it stumbles" },
      { id: "who", label: "Who should pick which plan" },
      { id: "faq", label: "FAQ" },
    ],
  },
  {
    slug: "meetgeek-vs-fireflies",
    navTitle: "MeetGeek vs Fireflies",
    category: "Meetings",
    title: "MeetGeek vs Fireflies.ai (2026): AI Meeting Notes Compared",
    headline: "MeetGeek vs Fireflies.ai: which AI notetaker fits a remote team?",
    description:
      "Both tools record, transcribe and summarise meetings. The difference is how they capture, what the free tier includes, and whether automation after the call is included or extra.",
    excerpt:
      "MeetGeek gives away 3 hours of transcription with summaries. Fireflies gives away unlimited transcription but only 400 stored minutes. The better free plan depends on how you meet.",
    publishedAt: "2026-12-04",
    updatedAt: "2026-12-09",
    readMinutes: 11,
    tools: ["MeetGeek", "Fireflies.ai"],
    target: "meetgeek",
    toc: [
      { id: "verdict", label: "The short verdict" },
      { id: "pricing", label: "Pricing, side by side" },
      { id: "capture", label: "Capture: bot, no bot, in person" },
      { id: "notes", label: "Notes, summaries and search" },
      { id: "automation", label: "What happens after the call" },
      { id: "team", label: "Team features and analytics" },
      { id: "security", label: "Security and data residency" },
      { id: "cost", label: "Cost for a 10-person team" },
      { id: "who", label: "Who should pick which" },
      { id: "faq", label: "FAQ" },
    ],
  },
  {
    slug: "reclaim-ai-review",
    navTitle: "Reclaim.ai review",
    category: "Calendar",
    title: "Reclaim.ai Review 2026: Free Plan, Pricing and Who It Fits",
    headline: "Reclaim.ai review (2026): an AI calendar that defends your focus time",
    description:
      "Reclaim schedules focus blocks, habits and buffers around your real meetings. We break down the free Lite plan, the $10 and $15 seats, and the limits that push teams to upgrade.",
    excerpt:
      "The free plan is genuinely usable for one person. The upgrade decision is really about scheduling range, calendar syncs, and whether your team needs shared policies.",
    publishedAt: "2026-12-05",
    updatedAt: "2026-12-09",
    readMinutes: 10,
    tools: ["Reclaim.ai"],
    target: "reclaim",
    toc: [
      { id: "verdict", label: "The short verdict" },
      { id: "what", label: "What Reclaim does" },
      { id: "pricing", label: "Plans and prices" },
      { id: "lite", label: "How far the free Lite plan goes" },
      { id: "starter-business", label: "Starter vs Business" },
      { id: "math", label: "Cost for a real team" },
      { id: "limits", label: "Where Reclaim gets awkward" },
      { id: "who", label: "Who should use it" },
      { id: "faq", label: "FAQ" },
    ],
  },
  {
    slug: "remote-team-time-tracking",
    navTitle: "Time tracking stack",
    category: "Remote work",
    title: "Time Tracking for Remote Teams (2026): Time Doctor and the Stack Around It",
    headline: "Remote team time tracking in 2026: Time Doctor, and what to put around it",
    description:
      "Time Doctor collapsed its tiers into one $12 plan. We cover what it includes, what the Data & Security add-on costs, and how to build a remote productivity stack people do not resent.",
    excerpt:
      "Time Doctor now sells one plan at $12 per user. The interesting question is no longer which tier — it is what you pair it with, and how you tell your team about it.",
    publishedAt: "2026-12-08",
    updatedAt: "2026-12-09",
    readMinutes: 10,
    tools: ["Time Doctor", "MeetGeek", "Reclaim.ai"],
    target: "timedoctor",
    toc: [
      { id: "verdict", label: "The short verdict" },
      { id: "pricing", label: "Time Doctor pricing in 2026" },
      { id: "what", label: "What you get for $12" },
      { id: "cost", label: "Cost at 10, 25 and 50 people" },
      { id: "stack", label: "The rest of the stack" },
      { id: "rollout", label: "Rolling it out without losing trust" },
      { id: "legal", label: "Monitoring, consent and privacy" },
      { id: "who", label: "Who should buy it" },
      { id: "faq", label: "FAQ" },
    ],
  },
];

export function getArticle(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function sortedArticles(): Article[] {
  return [...articles].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

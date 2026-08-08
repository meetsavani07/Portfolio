import Blog1Image from "../assets/Blog/10 AI Tools Every Designer Should Use in 2025.png";
import Blog2Image from "../assets/Blog/25 Free Design Resources Every Designer Should Bookmark.png";
import Blog3Image from "../assets/Blog/Complete Branding Case Study From Strategy to Launch.png";
import Blog4Image from "../assets/Blog/Design Audit Case Study How a UI Audit Improved Conversion by 32.png";
import Blog5Image from "../assets/Blog/Brand Identity Design Process From Brief to Guidelines.png";
import Blog6Image from "../assets/Blog/Premium Landing Page in Figma A Step-by-Step Tutorial.png";
import Blog7Image from "../assets/Blog/Website Redesign Checklist Everything to Review Before You Rebuild.png";
import Blog8Image from "../assets/Blog/My AI-Powered Graphic Design Workflow.png";



import Blog10Image from "../assets/Blog/Brand Identity vs Logo Design What's the Difference.png";
import Blog9Image from "../assets/Blog/10 UIUX Mistakes That Are Costing Your Website Customers.png";


export type BlogCategory =
  | "Branding"
  | "UI/UX"
  | "Case Study"
  | "Tutorial"
  | "Resources"
  | "Design Audit"
  | "AI Design";

export type Difficulty = "Beginner" | "Intermediate" | "Advanced";

export interface BlogAuthor {
  name: string;
  role: string;
  bio: string;
  avatar: string;
  experienceYears: number;
  expertise: string[];
  projectsCompleted: number;
  location: string;
  availability: string;
  social: {
    twitter?: string;
    linkedin?: string;
    email?: string;
  };
}

export interface BlogTOCItem {
  id: string;
  label: string;
  level: number;
}

export interface BlogFAQ {
  question: string;
  answer: string;
}

export interface BlogBlock {
  type:
    | "paragraph"
    | "heading"
    | "quote"
    | "callout"
    | "code"
    | "list"
    | "pros-cons"
    | "image";
  text?: string;
  level?: number;
  id?: string;
  items?: string[];
  pros?: string[];
  cons?: string[];
  variant?: "info" | "warning" | "success" | "tip";
  language?: string;
  src?: string;
  alt?: string;
}

export interface BlogArticle {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: BlogCategory;
  tags: string[];
  date: string;
  updated?: string;
  author: BlogAuthor;
  coverImage: string;
  featured?: boolean;
  readingTime: number;
  views: number;
  difficulty: Difficulty;
  seoTitle: string;
  seoDescription: string;
  canonical?: string;
  toc: BlogTOCItem[];
  faq: BlogFAQ[];
  content: BlogBlock[];
}

export const BLOG_CATEGORIES: { label: BlogCategory | "All"; icon: string }[] =
  [
    { label: "All", icon: "Grid3x3" },
    { label: "Branding", icon: "Palette" },
    { label: "UI/UX", icon: "Monitor" },
    { label: "Case Study", icon: "FileText" },
    { label: "Tutorial", icon: "BookOpen" },
    { label: "Resources", icon: "Package" },
    { label: "Design Audit", icon: "Search" },
    { label: "AI Design", icon: "Sparkles" },
  ];

export const BLOG_AUTHOR: BlogAuthor = {
  name: "Meet Savani",
  role: "Brand & UI/UX Designer",
  bio: "Freelance brand identity designer and UI/UX designer working with startups and growing companies worldwide. I help founders build cohesive visual identities and conversion-focused digital experiences.",
  avatar: "/none.png",
  experienceYears: 3,
  expertise: ["Branding", "UI/UX Design", "Pitch Decks", "Promotional Design"],
  projectsCompleted: 40,
  location: "Remote — Worldwide",
  availability: "Available for freelance projects",
  social: {
    linkedin: "https://www.linkedin.com/in/meet-savani-30088931b/",
    email: "savanimeet11@gmail.com",
  },
};

export const TRUST_METRICS: { value: string; label: string }[] = [
  { value: "40+", label: "Projects" },
  { value: "8+", label: "Industries" },
  { value: "100+", label: "Design Assets" },
  { value: "6", label: "Core Services" },
];

export const TRUST_SIGNALS: string[] = [
  "Written by Meet Savani",
  "Based on real client projects",
  "Updated regularly",
  "Practical implementation",
  "No recycled content",
];

export const FREE_RESOURCES: {
  title: string;
  description: string;
  icon: string;
}[] = [
  {
    title: "Brand Checklist",
    description:
      "A 20-point checklist to evaluate your brand identity before launch.",
    icon: "CheckSquare",
  },
  {
    title: "UI Audit Checklist",
    description: "Audit any SaaS interface against 20 essential UI points.",
    icon: "Search",
  },
  {
    title: "Typography Guide",
    description:
      "A practical guide to choosing and pairing typefaces for digital products.",
    icon: "Type",
  },
  {
    title: "Pitch Deck Template",
    description: "A proven 10-slide structure for investor pitch decks.",
    icon: "Presentation",
  },
  {
    title: "Website Audit PDF",
    description: "A structured audit template for evaluating any website.",
    icon: "FileText",
  },
  {
    title: "Color System Guide",
    description: "How to build a scalable color system with semantic tokens.",
    icon: "Palette",
  },
];

export const CATEGORY_SERVICE_MAP: Record<
  BlogCategory,
  { label: string; path: string } | null
> = {
  Branding: { label: "Brand Identity Design", path: "/services" },
  "UI/UX": { label: "UI/UX Design", path: "/services" },
  "Case Study": { label: "View Portfolio", path: "/portfolio" },
  Tutorial: null,
  Resources: null,
  "Design Audit": { label: "Design Audit Service", path: "/services" },
  "AI Design": null,
};

export const BLOG_ARTICLES: BlogArticle[] = [
  // Blog 10
  {
    id: "blog-10",
    slug: "brand-identity-vs-logo-design",
    title: "Brand Identity vs Logo Design: What's the Difference?",
    description:
      "A logo is a mark. A brand identity is a system. This guide breaks down the difference, why startups confuse them, and what you actually need at each stage of growth.",
    category: "Branding",
    tags: [
      "brand identity",
      "logo design",
      "startup branding",
      "design system",
    ],
    date: "2025-11-15",
    author: BLOG_AUTHOR,
    coverImage: Blog10Image,
    featured: true,
    readingTime: 6,
    views: 1820,
    difficulty: "Beginner",
    seoTitle: "Brand Identity vs Logo Design: What's the Difference?",
    seoDescription:
      "Understand the difference between a logo and a brand identity system. Learn what startups need at each stage, what a brand identity includes, and why a logo alone isn't enough.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "what-is-logo", label: "What is a logo?", level: 2 },
      {
        id: "what-is-brand-identity",
        label: "What is a brand identity?",
        level: 2,
      },
      { id: "key-differences", label: "Key differences", level: 2 },
      { id: "what-you-need", label: "What do you actually need?", level: 2 },
      { id: "faq", label: "FAQ", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "Is a logo the same as a brand identity?",
        answer:
          "No. A logo is one element within a brand identity. A brand identity includes the logo, color palette, typography, spacing, imagery direction, and usage rules — the full visual system.",
      },
      {
        question: "Should I get a logo or a full brand identity first?",
        answer:
          "If you're pre-launch and testing your idea, a logo may be enough. Once you have product-market fit and are building touchpoints (website, app, social, pitch deck), you need a brand identity system to stay consistent.",
      },
      {
        question: "How much more does a brand identity cost than a logo?",
        answer:
          "A logo design typically costs $200–$800. A full brand identity system ranges from $800–$3,000 because it includes color, typography, spacing rules, variants, and brand guidelines documentation.",
      },
      {
        question:
          "Can I start with just a logo and upgrade to a full brand identity later?",
        answer:
          "Yes. Many startups begin with a logo and add the full identity system once they have product-market fit. Just make sure the logo is designed with the future system in mind — flexible, scalable, and not tied to a single color or layout.",
      },
      {
        question:
          "What files do I get with a brand identity that I don't get with a logo?",
        answer:
          "A logo delivery includes the logo in SVG, PNG, and PDF formats. A brand identity adds a color palette file, typography pairing, spacing rules, logo variants (horizontal, stacked, monochrome), component examples, and a brand guidelines PDF.",
      },
      {
        question: "How do I know if my current brand identity needs an update?",
        answer:
          "If your visuals look inconsistent across touchpoints, your logo feels dated, you've pivoted your positioning, or you're embarrassed to share your website — it's time. A brand audit can tell you exactly what to refresh versus what to rebuild.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text: "Most founders ask for a logo when what they actually need is a brand identity. The two are related but not the same — and confusing them leads to inconsistent visuals, wasted budget, and a brand that breaks as you grow.",
      },
      {
        type: "heading",
        level: 2,
        id: "what-is-logo",
        text: "What is a logo?",
      },
      {
        type: "paragraph",
        text: "A logo is a mark — a symbol, wordmark, or combination — that identifies your business. It is one asset. It goes on your website header, your social profile, your pitch deck cover. But it does not, on its own, define how your brand looks across every touchpoint.",
      },
      {
        type: "heading",
        level: 2,
        id: "what-is-brand-identity",
        text: "What is a brand identity?",
      },
      {
        type: "paragraph",
        text: "A brand identity is the complete visual system: logo variants, color palette, typography scale, spacing rules, imagery direction, component guidelines, and misuse examples. It is the set of rules that makes every screen, slide, and post look like it came from the same company.",
      },
      {
        type: "callout",
        variant: "info",
        text: 'A logo answers "who are you?" A brand identity answers "how do we look, everywhere, consistently?"',
      },
      {
        type: "heading",
        level: 2,
        id: "key-differences",
        text: "Key differences",
      },
      {
        type: "list",
        items: [
          "A logo is one asset; a brand identity is a system of assets",
          "A logo takes days; a brand identity takes weeks",
          "A logo costs hundreds; a brand identity costs thousands",
          "A logo works in isolation; a brand identity works across touchpoints",
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "what-you-need",
        text: "What do you actually need?",
      },
      {
        type: "pros-cons",
        pros: [
          "Pre-product-market fit: a logo is enough",
          "Post-PMF with a website, app, and social: you need a brand identity",
          "Raising a round: a brand identity signals seriousness to investors",
        ],
        cons: [
          "Spending on a full identity before you have a product",
          "Spending on just a logo when you already have a website and social presence",
        ],
      },
      {
        type: "quote",
        text: "A logo gets you recognized. A brand identity gets you trusted.",
      },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      {
        type: "paragraph",
        text: "If you're early, a logo is fine. The moment you have multiple touchpoints — website, app, social, pitch deck — you need a brand identity system to keep them coherent. Knowing the difference saves you money and prevents visual drift.",
      },
    ],
  },
  // Blog 9
  {
    id: "Blog-9",
    slug: "10-ui-ux-mistakes-costing-customers",
    title: "10 UI/UX Mistakes That Are Costing Your Website Customers",
    description:
      "The most common UI/UX mistakes that silently kill conversion — weak hierarchy, poor contrast, missing states, slow feedback — and how to fix each one.",
    category: "UI/UX",
    tags: ["ui ux", "conversion", "website design", "mistakes"],
    date: "2025-11-08",
    author: BLOG_AUTHOR,
    coverImage: Blog9Image,
    readingTime: 8,
    views: 2450,
    difficulty: "Intermediate",
    seoTitle: "10 UI/UX Mistakes Costing Your Website Customers (With Fixes)",
    seoDescription:
      "Ten common UI/UX mistakes that hurt website conversion — weak visual hierarchy, poor contrast, missing states, slow feedback — with practical fixes for each.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "mistake-1", label: "1. Weak visual hierarchy", level: 2 },
      { id: "mistake-2", label: "2. Poor color contrast", level: 2 },
      { id: "mistake-3", label: "3. No empty states", level: 2 },
      { id: "mistake-4", label: "4. Spinners instead of skeletons", level: 2 },
      { id: "mistake-5", label: "5. Vague error messages", level: 2 },
      { id: "mistake-6", label: "6. Inconsistent button styles", level: 2 },
      { id: "mistake-7", label: "7. Forms that validate on submit", level: 2 },
      { id: "mistake-8", label: "8. No hover or focus states", level: 2 },
      { id: "mistake-9", label: "9. Too many type sizes", level: 2 },
      { id: "mistake-10", label: "10. Ignoring mobile tap targets", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "How do UI/UX mistakes affect conversion?",
        answer:
          "Poor visual hierarchy, low contrast, missing states, and slow feedback make a website feel untrustworthy. Users leave before converting because the experience feels broken — even if the product works.",
      },
      {
        question: "What is the most common UI/UX mistake?",
        answer:
          "Weak visual hierarchy. When everything competes for attention, nothing stands out. The primary action on each page should be the most visually dominant element.",
      },
      {
        question: "How do I audit my website for UI/UX mistakes?",
        answer:
          "Run your site against a 20-point UI audit checklist covering hierarchy, spacing, contrast, states, and consistency. Document each issue with a screenshot and a fix.",
      },
      {
        question: "How much can fixing UI/UX mistakes improve conversion?",
        answer:
          "In my experience, fixing the top 10 UI/UX issues on an existing site can improve conversion by 20–35% without a full redesign. Small fixes compound — better contrast, clearer hierarchy, and proper states each remove friction.",
      },
      {
        question: "Should I fix UI/UX issues myself or hire a designer?",
        answer:
          "If you have a clear checklist and basic design sense, you can fix spacing, contrast, and hierarchy issues yourself. For structural problems — navigation, user flows, component systems — a designer will save you weeks of trial and error.",
      },
      {
        question: "What tools do I need to audit my website's UI/UX?",
        answer:
          "You need a contrast checker (WebAIM), a browser inspector for spacing, a mobile device for tap-target testing, and a spreadsheet to document issues. No paid tools required — the audit is about observation, not software.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text: "Most lost customers don't leave because your product is bad. They leave because your website feels off — and they can't articulate why. These are the ten mistakes I find on almost every site I audit.",
      },
      {
        type: "heading",
        level: 2,
        id: "mistake-1",
        text: "1. Weak visual hierarchy",
      },
      {
        type: "paragraph",
        text: "If everything is bold, nothing is. The primary action on each screen should be the most visually dominant element. Use size, weight, and color to guide the eye — not decoration.",
      },
      {
        type: "heading",
        level: 2,
        id: "mistake-2",
        text: "2. Poor color contrast",
      },
      {
        type: "paragraph",
        text: "Text that looks fine on your calibrated monitor fails on a cheap laptop in sunlight. Body text needs 4.5:1 contrast minimum (WCAG AA). Use a contrast checker before shipping.",
      },
      {
        type: "callout",
        variant: "warning",
        text: "Low contrast doesn't just hurt accessibility — it hurts conversion. Users who can't read your copy don't buy.",
      },
      {
        type: "heading",
        level: 2,
        id: "mistake-3",
        text: "3. No empty states",
      },
      {
        type: "paragraph",
        text: "When a list is empty, showing a blank screen makes users think the app is broken. An empty state should explain what happened and tell the user what to do next.",
      },
      {
        type: "heading",
        level: 2,
        id: "mistake-4",
        text: "4. Spinners instead of skeletons",
      },
      {
        type: "paragraph",
        text: "Spinners feel slow because they give no sense of progress. Skeleton screens — grey placeholders shaped like the content — feel faster because they show structure immediately.",
      },
      {
        type: "heading",
        level: 2,
        id: "mistake-5",
        text: "5. Vague error messages",
      },
      {
        type: "paragraph",
        text: '"Something went wrong" is not an error message. Tell the user what happened, why, and what they can do about it. "Your card was declined — try a different payment method" converts better than a generic error.',
      },
      {
        type: "heading",
        level: 2,
        id: "mistake-6",
        text: "6. Inconsistent button styles",
      },
      {
        type: "paragraph",
        text: "If your primary button is blue on one screen and green on another, users hesitate. Define a button system: primary, secondary, ghost — and use it everywhere.",
      },
      {
        type: "heading",
        level: 2,
        id: "mistake-7",
        text: "7. Forms that validate on submit",
      },
      {
        type: "paragraph",
        text: "Validating only after the user hits submit means they see all errors at once, after they think they're done. Inline validation — as the user fills each field — reduces frustration and abandonment.",
      },
      {
        type: "heading",
        level: 2,
        id: "mistake-8",
        text: "8. No hover or focus states",
      },
      {
        type: "paragraph",
        text: 'Interactive elements without hover or focus feedback feel dead. A button that changes on hover tells the user "this is clickable." A focus ring tells keyboard users where they are.',
      },
      {
        type: "heading",
        level: 2,
        id: "mistake-9",
        text: "9. Too many type sizes",
      },
      {
        type: "paragraph",
        text: "If your site uses 14px, 15px, 16px, 17px, and 18px, it looks messy. Use a type scale — 12, 14, 16, 20, 24, 32, 48 — and stick to it. Consistency reads as professionalism.",
      },
      {
        type: "heading",
        level: 2,
        id: "mistake-10",
        text: "10. Ignoring mobile tap targets",
      },
      {
        type: "paragraph",
        text: "Buttons smaller than 44px are hard to tap on mobile. If users have to zoom to tap, they leave. Set a minimum touch target and test on a real phone.",
      },
      {
        type: "quote",
        text: "Users don't leave because your product is bad. They leave because your interface feels broken.",
      },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      {
        type: "paragraph",
        text: "Fix these ten issues and your site will feel more trustworthy, more professional, and more conversion-focused — without a full redesign. Most of these take hours, not weeks.",
      },
    ],
  },
  // Blog 8
  {
    id: "Blog-8",
    slug: "ai-powered-graphic-design-workflow",
    title: "My AI-Powered Graphic Design Workflow",
    description:
      "How I use AI tools — ChatGPT, Midjourney, Photoshop Generative Fill — to move faster without losing craft. The exact workflow from brief to final asset.",
    category: "AI Design",
    tags: ["ai design", "workflow", "tools", "graphic design"],
    date: "2025-10-28",
    author: BLOG_AUTHOR,
    coverImage: Blog8Image,
    readingTime: 7,
    views: 3100,
    difficulty: "Intermediate",
    seoTitle: "My AI-Powered Graphic Design Workflow (2025)",
    seoDescription:
      "A practical AI-powered graphic design workflow using ChatGPT, Midjourney, and Photoshop Generative Fill — from brief to final asset without losing craft.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "phase-1", label: "Phase 1: Brief & research", level: 2 },
      { id: "phase-2", label: "Phase 2: Ideation & mood boards", level: 2 },
      { id: "phase-3", label: "Phase 3: Drafting & generation", level: 2 },
      { id: "phase-4", label: "Phase 4: Refinement & craft", level: 2 },
      { id: "phase-5", label: "Phase 5: Delivery", level: 2 },
      { id: "where-ai-helps", label: "Where AI helps vs. hurts", level: 2 },
      { id: "faq", label: "FAQ", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "Which AI tools do you use for graphic design?",
        answer:
          "I use ChatGPT for briefs, research, and copy ideation; Midjourney for mood boards and visual drafts; and Photoshop's Generative Fill for background extension and cleanup. The final craft is always done manually.",
      },
      {
        question: "Do you ship AI-generated images to clients?",
        answer:
          "Never as final assets. AI output is a starting point — drafts for mood boards and composition. The selection, refinement, color, and context work is done manually in Figma and Photoshop.",
      },
      {
        question: "Does AI make design faster or cheaper?",
        answer:
          "Faster, yes — ideation and variation generation take a fraction of the time. Cheaper, not necessarily — the value is in the judgment and craft, which still takes a designer. Clients pay for the result, not the tool.",
      },
      {
        question: "Can AI design a logo from scratch?",
        answer:
          "AI can generate logo concepts, but they're rarely production-ready. Logos need precision, simplicity, and scalability that AI struggles with. Use AI for exploration, then refine the chosen direction manually in Figma or Illustrator.",
      },
      {
        question: "How do I explain AI usage to clients?",
        answer:
          "Be transparent. Tell clients you use AI for ideation and exploration, but all final deliverables are crafted by hand. Clients care about the result — if the work is good and the process is clear, AI usage is a selling point, not a concern.",
      },
      {
        question: "What's the biggest mistake designers make with AI?",
        answer:
          "Shipping AI output without refinement. AI gives you 60% — the composition, color, and tone. The remaining 40% is craft: adjusting kerning, cleaning edges, fixing color, and adding context. Skip that and the work looks generic.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text: "AI didn't replace my design process — it compressed it. Tasks that used to take hours (mood boards, variations, background cleanup) now take minutes, which means more time for the parts that actually matter: strategy, craft, and judgment. Here's the exact workflow I use on every project.",
      },
      {
        type: "heading",
        level: 2,
        id: "phase-1",
        text: "Phase 1: Brief & research",
      },
      {
        type: "paragraph",
        text: "I start by feeding the client brief into ChatGPT and asking it to generate brand attribute lists, competitor summaries, and audience profiles. The output is never final — it's a structured starting point that I edit and refine with my own judgment.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Treat AI output as a first draft, not a final answer. The value is in the editing, not the generation.",
      },
      {
        type: "heading",
        level: 2,
        id: "phase-2",
        text: "Phase 2: Ideation & mood boards",
      },
      {
        type: "paragraph",
        text: "I use Midjourney to generate 20–30 visual directions for mood boards. I'm not looking for final assets — I'm looking for composition ideas, color combinations, and visual tone. I pick the 5 best and assemble them into a mood board for the client.",
      },
      {
        type: "heading",
        level: 2,
        id: "phase-3",
        text: "Phase 3: Drafting & generation",
      },
      {
        type: "paragraph",
        text: "For brand identity work, I still design logos manually in Figma — AI is not good at the precision and simplicity a logo requires. For promotional design and pitch deck visuals, I use AI to generate background textures and product visualizations, then refine them in Photoshop.",
      },
      {
        type: "heading",
        level: 2,
        id: "phase-4",
        text: "Phase 4: Refinement & craft",
      },
      {
        type: "paragraph",
        text: "This is where the real work happens. I take AI-generated drafts into Photoshop, adjust color, crop, composite, and add typography manually. The AI got me 60% of the way; the last 40% is craft.",
      },
      { type: "heading", level: 2, id: "phase-5", text: "Phase 5: Delivery" },
      {
        type: "paragraph",
        text: "Final assets are exported, organized, and delivered with brand guidelines. No raw AI output ever reaches the client. The deliverable is indistinguishable from work done without AI — it just took less time to get there.",
      },
      {
        type: "heading",
        level: 2,
        id: "where-ai-helps",
        text: "Where AI helps vs. hurts",
      },
      {
        type: "pros-cons",
        pros: [
          "Mood boards and visual exploration",
          "Background extension and cleanup",
          "Generating copy variations and naming ideas",
        ],
        cons: [
          "Logo design — precision matters more than volume",
          "Typography — AI has no sense of kerning or hierarchy",
          "Strategic decisions that need business context",
        ],
      },
      {
        type: "quote",
        text: "AI gives you a hundred options. The designer's job is still to pick the right one.",
      },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      {
        type: "paragraph",
        text: "AI is a speed tool, not a craft tool. Use it to generate more options faster, then apply the judgment clients actually pay for. That combination — speed plus taste — is where the value is.",
      },
    ],
  },
  // Blog 7
  {
    id: "Blog-7",
    slug: "website-redesign-checklist",
    title:
      "Website Redesign Checklist: Everything to Review Before You Rebuild",
    description:
      "A practical website redesign checklist — audit your current site, define goals, map content, plan structure, and avoid the mistakes that make redesigns fail.",
    category: "UI/UX",
    tags: ["website redesign", "checklist", "ui ux", "conversion"],
    date: "2025-10-14",
    author: BLOG_AUTHOR,
    coverImage: Blog7Image,
    readingTime: 7,
    views: 1560,
    difficulty: "Beginner",
    seoTitle: "Website Redesign Checklist: What to Review Before You Rebuild",
    seoDescription:
      "A practical website redesign checklist — audit your current site, define goals, map content, plan structure, and avoid the mistakes that make redesigns fail.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "why-redesigns-fail", label: "Why redesigns fail", level: 2 },
      { id: "phase-1", label: "Phase 1: Audit", level: 2 },
      { id: "phase-2", label: "Phase 2: Strategy", level: 2 },
      { id: "phase-3", label: "Phase 3: Content", level: 2 },
      { id: "phase-4", label: "Phase 4: Structure", level: 2 },
      { id: "phase-5", label: "Phase 5: Design & build", level: 2 },
      { id: "faq", label: "FAQ", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "How often should you redesign a website?",
        answer:
          "Most websites need a redesign every 2–3 years. But the right answer depends on your goals, traffic, and conversion data — not a calendar. If conversion is dropping or your brand has evolved, it's time.",
      },
      {
        question: "How much does a website redesign cost?",
        answer:
          "A website redesign by a professional designer typically ranges from $1,500 to $10,000 depending on the number of pages, complexity, and whether development is included.",
      },
      {
        question: "What should I do before redesigning my website?",
        answer:
          "Audit your current site for issues, define clear goals (conversion, leads, signups), map your content, and plan your page structure. Skipping these steps is why most redesigns fail.",
      },
      {
        question: "Will redesigning my website hurt my SEO?",
        answer:
          "It can if you're not careful. Set up 301 redirects for every changed URL, preserve your meta titles and descriptions, keep your XML sitemap updated, and don't delete high-traffic pages. A redesign with proper SEO planning should maintain or improve rankings.",
      },
      {
        question: "Should I redesign or just iterate on my current site?",
        answer:
          "If your site has structural problems — confusing navigation, poor information architecture, or an outdated brand — redesign. If the structure is sound but visual polish is lacking, iterate. A design audit will tell you which path to take.",
      },
      {
        question: "How do I keep my redesign on budget and on schedule?",
        answer:
          "Define scope before starting: number of pages, deliverables, and revisions. Map content before designing. Approve wireframes before high-fidelity designs. Each of these checkpoints prevents scope creep and keeps the project moving.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text: "Most website redesigns fail because they start in Figma instead of in a spreadsheet. Before you design a single screen, you need to audit what's broken, define what success looks like, and map your content. This checklist walks you through every step.",
      },
      {
        type: "heading",
        level: 2,
        id: "why-redesigns-fail",
        text: "Why redesigns fail",
      },
      {
        type: "list",
        items: [
          'No clear goals — "make it look better" is not a goal',
          "Skipping the audit — you don't know what's broken",
          "Designing before mapping content — structure follows design instead of the other way around",
          "Ignoring SEO — launching a new site that drops your rankings",
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "phase-1",
        text: "Phase 1: Audit your current site",
      },
      {
        type: "paragraph",
        text: "Run your current site through a UI audit checklist. Document what's broken: weak hierarchy, poor contrast, missing states, inconsistent spacing. Check your analytics for pages with high bounce rates — those are your priority.",
      },
      {
        type: "heading",
        level: 2,
        id: "phase-2",
        text: "Phase 2: Define goals",
      },
      {
        type: "callout",
        variant: "info",
        text: 'A redesign without a measurable goal is decoration. Define what "better" means before you start: increase conversion by X%, reduce bounce by Y%, improve lead quality by Z%.',
      },
      {
        type: "paragraph",
        text: "Write down 1–3 measurable goals. Examples: increase demo signups by 20%, reduce bounce rate on the homepage to under 40%, improve mobile conversion to match desktop.",
      },
      {
        type: "heading",
        level: 2,
        id: "phase-3",
        text: "Phase 3: Map content",
      },
      {
        type: "paragraph",
        text: "List every page you need. For each page, list the content: headline, subheadline, body, images, CTAs. This is a spreadsheet, not a design. Content mapping prevents you from designing pages that have nothing to say.",
      },
      {
        type: "heading",
        level: 2,
        id: "phase-4",
        text: "Phase 4: Plan structure",
      },
      {
        type: "paragraph",
        text: "Define your navigation, page hierarchy, and URL structure. Map user flows — how does someone get from the homepage to conversion? Sketch wireframes for each key page before opening Figma.",
      },
      {
        type: "heading",
        level: 2,
        id: "phase-5",
        text: "Phase 5: Design & build",
      },
      {
        type: "paragraph",
        text: "Now you design — with a clear brief, mapped content, and defined structure. Apply your brand identity system. Build, test on real devices, and set up redirects to preserve SEO.",
      },
      {
        type: "quote",
        text: "A redesign without an audit is guesswork. A redesign without goals is decoration.",
      },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      {
        type: "paragraph",
        text: "Follow this checklist and your redesign will be driven by data and goals — not aesthetics. The result is a site that performs better, not just looks better.",
      },
    ],
  },
  // Blog 6
  {
    id: "Blog-6",
    slug: "premium-landing-page-figma",
    title: "Premium Landing Page in Figma: A Step-by-Step Tutorial",
    description:
      "How to design a premium, high-converting landing page in Figma — from grid setup and typography to hero composition, social proof, and CTA design.",
    category: "Tutorial",
    tags: ["figma", "landing page", "tutorial", "ui design"],
    date: "2025-09-30",
    author: BLOG_AUTHOR,
    coverImage: Blog6Image,
    readingTime: 9,
    views: 1980,
    difficulty: "Intermediate",
    seoTitle: "Premium Landing Page in Figma: Step-by-Step Tutorial",
    seoDescription:
      "Learn how to design a premium, high-converting landing page in Figma — grid setup, typography, hero composition, social proof, and CTA design with practical steps.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "setup", label: "Step 1: Canvas & grid setup", level: 2 },
      { id: "typography", label: "Step 2: Typography scale", level: 2 },
      { id: "hero", label: "Step 3: Hero section", level: 2 },
      { id: "social-proof", label: "Step 4: Social proof", level: 2 },
      { id: "features", label: "Step 5: Features section", level: 2 },
      { id: "cta", label: "Step 6: CTA & footer", level: 2 },
      { id: "faq", label: "FAQ", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "What size should a landing page be in Figma?",
        answer:
          "Use a 1440px desktop frame width with a 12-column grid, 1200px max content width, and 24px gutters. For mobile, use a 390px frame with a 4-column grid and 16px margins.",
      },
      {
        question: "How long does it take to design a landing page in Figma?",
        answer:
          "A well-structured landing page takes 4–8 hours to design in Figma if you have a clear brief, content, and brand identity. Without those, it takes significantly longer.",
      },
      {
        question: "What makes a landing page look premium?",
        answer:
          "Generous whitespace, a clear type scale, consistent spacing on an 8px system, restrained color use, and strong visual hierarchy. Premium feels come from restraint, not decoration.",
      },
      {
        question: "Should I design mobile or desktop first in Figma?",
        answer:
          "Design both, but start with desktop for landing pages — the hero section and grid are easier to establish at 1440px. Then adapt to mobile at 390px. For app-heavy products, start mobile-first since that's where most users will be.",
      },
      {
        question: "How many sections should a landing page have?",
        answer:
          "A high-converting landing page typically has 5–7 sections: hero, social proof, features, how-it-works, testimonial, pricing, and CTA. More than 8 sections dilutes focus. Each section should serve one clear purpose.",
      },
      {
        question:
          "What's the best way to hand off a Figma landing page to a developer?",
        answer:
          "Organize your Figma file with clearly named frames for each section, use Figma's dev mode for inspecting spacing and colors, create a style guide frame with all text and color styles, and write a brief annotation document covering interactions and responsive behavior.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text: "A premium landing page isn't about effects — it's about structure. The right grid, a disciplined type scale, and generous whitespace do more for perceived quality than any gradient or animation. Here's how to build one in Figma, step by step.",
      },
      {
        type: "heading",
        level: 2,
        id: "setup",
        text: "Step 1: Canvas & grid setup",
      },
      {
        type: "paragraph",
        text: "Create a 1440px desktop frame. Set up a 12-column grid with 1200px max content width and 24px gutters. Enable 8px baseline grid for vertical alignment. This grid is your foundation — every element snaps to it.",
      },
      {
        type: "callout",
        variant: "tip",
        text: "Turn on Layout Grid in Figma and keep it visible while designing. It keeps your spacing honest.",
      },
      {
        type: "heading",
        level: 2,
        id: "typography",
        text: "Step 2: Typography scale",
      },
      {
        type: "paragraph",
        text: "Define a type scale: 12, 14, 16, 20, 24, 32, 48, 64. Set line heights to 150% for body and 120% for headings. Use 3 weights max: Regular (400), Medium (500), Bold (700). Create text styles in Figma so every text node uses a defined style.",
      },
      { type: "heading", level: 2, id: "hero", text: "Step 3: Hero section" },
      {
        type: "paragraph",
        text: "The hero has three elements: a headline, a subheadline, and a CTA. The headline is the largest text on the page — 48px or larger. The subheadline is 16–20px in a secondary color. The CTA is a solid pill button. Leave 120px+ of padding above and below. Nothing else competes.",
      },
      {
        type: "heading",
        level: 2,
        id: "social-proof",
        text: "Step 4: Social proof",
      },
      {
        type: "paragraph",
        text: "Beneath the CTA, add a row of logos or a star rating with a one-line testimonial. This builds trust immediately. Keep it minimal — grey logos, small text, no boxes or cards.",
      },
      {
        type: "heading",
        level: 2,
        id: "features",
        text: "Step 5: Features section",
      },
      {
        type: "paragraph",
        text: "Use a 3-column grid for features. Each feature has an icon, a title (20px), and a description (14px). Keep descriptions to 2 lines. Consistent card heights, 8px spacing between elements inside each card.",
      },
      { type: "heading", level: 2, id: "cta", text: "Step 6: CTA & footer" },
      {
        type: "paragraph",
        text: "End with a full-width CTA section: a strong headline, a subheadline, and a button. Below it, a minimal footer with links and copyright. The page should feel complete — not cut off.",
      },
      {
        type: "quote",
        text: "Premium isn't more elements. It's fewer, better-placed ones.",
      },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      {
        type: "paragraph",
        text: "A premium landing page is built on discipline: a grid, a type scale, and whitespace. Follow these steps and your Figma file will produce a page that feels expensive — because structure always reads as quality.",
      },
    ],
  },
  // Blog 5
  {
    id: "Blog-5",
    slug: "brand-identity-design-process",
    title: "Brand Identity Design Process: From Brief to Guidelines",
    description:
      "The complete brand identity design process — discovery, strategy, concept exploration, system building, and brand guidelines delivery.",
    category: "Branding",
    tags: ["brand identity", "design process", "branding", "design system"],
    date: "2025-09-18",
    author: BLOG_AUTHOR,
    coverImage: Blog5Image,
    readingTime: 8,
    views: 1340,
    difficulty: "Intermediate",
    seoTitle: "Brand Identity Design Process: From Brief to Guidelines",
    seoDescription:
      "The complete brand identity design process — discovery, strategy, concept exploration, system building, and brand guidelines delivery with real-world steps.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "step-1", label: "01 Discovery", level: 2 },
      { id: "step-2", label: "02 Strategy", level: 2 },
      { id: "step-3", label: "03 Concept exploration", level: 2 },
      { id: "step-4", label: "04 System building", level: 2 },
      { id: "step-5", label: "05 Guidelines", level: 2 },
      { id: "step-6", label: "06 Handoff", level: 2 },
      { id: "faq", label: "FAQ", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "What are the steps in the brand identity design process?",
        answer:
          "The process includes discovery (understanding the business), strategy (positioning and attributes), concept exploration (logo directions), system building (color, type, spacing), guidelines (documentation), and handoff (source files).",
      },
      {
        question: "How long does the brand identity process take?",
        answer:
          "A complete brand identity process takes 3–5 weeks: 1 week for discovery and strategy, 1–2 weeks for concept and system, 1 week for guidelines and handoff.",
      },
      {
        question: "What is delivered at the end of a brand identity project?",
        answer:
          "You receive logo files (all formats and variants), a color palette, typography files, a brand guidelines document, and source files (Figma or Adobe). Everything needed to apply the brand consistently.",
      },
      {
        question: "How many logo concepts should I expect to see?",
        answer:
          "You should see 2–3 distinct logo directions, each with a different visual approach. More than 3 becomes overwhelming and slows decisions. Each concept should include a mockup on a real surface so you can judge it in context.",
      },
      {
        question: "What if I don't like any of the initial logo concepts?",
        answer:
          "A good process includes a revision round. If none of the directions work, the strategy phase likely needs adjustment — not just the visuals. Go back to the brief, realign on brand attributes, and explore a new direction based on the refined strategy.",
      },
      {
        question: "Do I own the brand identity after the project ends?",
        answer:
          "Yes. You should receive full ownership of all final assets, source files, and the right to use them commercially. Confirm this in your contract before starting. The designer retains portfolio rights to show the work, but the brand is yours.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text: "A brand identity isn't designed in an afternoon. It's a process that moves from understanding the business to delivering a system anyone on the team can use. Here's the exact process I follow on every brand identity project.",
      },
      { type: "heading", level: 2, id: "step-1", text: "01 Discovery" },
      {
        type: "paragraph",
        text: "Before designing anything, I need to understand the business. I send a discovery questionnaire covering mission, audience, competitors, tone, and goals. Then a 60-minute call to dig deeper. The output is a one-page brief that guides every decision after.",
      },
      { type: "heading", level: 2, id: "step-2", text: "02 Strategy" },
      {
        type: "paragraph",
        text: "From the brief, I define brand attributes (3–5 words that describe the brand's personality), a positioning statement, and a visual direction. This is where I decide if the brand should feel minimal, editorial, technical, warm, or bold — and why.",
      },
      {
        type: "callout",
        variant: "info",
        text: "Strategy is the part clients don't see but feel. Every visual decision traces back to a strategic choice made here.",
      },
      {
        type: "heading",
        level: 2,
        id: "step-3",
        text: "03 Concept exploration",
      },
      {
        type: "paragraph",
        text: "I present 2–3 logo directions, each with a different visual approach. Each direction includes the logo, a color story, and a mockup on a real surface (business card, website header, social post). The client picks one direction to refine.",
      },
      { type: "heading", level: 2, id: "step-4", text: "04 System building" },
      {
        type: "paragraph",
        text: "Once the logo direction is approved, I build the full system: color palette with hex/RGB/HSL values, typography scale, spacing rules, logo variants (primary, stacked, monochrome), and component examples. This is where the brand becomes a system, not just a mark.",
      },
      { type: "heading", level: 2, id: "step-5", text: "05 Guidelines" },
      {
        type: "paragraph",
        text: "I document every rule in a brand guidelines document: how to use the logo, what not to do, which colors to use where, how to set type, and how to compose layouts. This document is what keeps the brand consistent after I'm gone.",
      },
      { type: "heading", level: 2, id: "step-6", text: "06 Handoff" },
      {
        type: "paragraph",
        text: "I deliver all source files (Figma, Adobe), exported assets (SVG, PNG, PDF), font files, and the guidelines document. The client has everything they need to apply the brand — or hand it to a developer or marketer.",
      },
      {
        type: "quote",
        text: "A brand identity is not what you design. It's the rules you leave behind.",
      },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      {
        type: "paragraph",
        text: "This process takes 3–5 weeks, and every step exists for a reason. Skip discovery and you design for yourself. Skip guidelines and the brand drifts. Follow the process and the result is a system that holds up as the company grows.",
      },
    ],
  },
  // Blog 4
  {
    id: "Blog-4",
    slug: "design-audit-case-study",
    title: "Design Audit Case Study: How a UI Audit Improved Conversion by 32%",
    description:
      "A real design audit case study — how a systematic UI review of a SaaS landing page identified 23 issues and improved conversion by 32% in six weeks.",
    category: "Design Audit",
    tags: ["design audit", "case study", "conversion", "saas"],
    date: "2025-09-02",
    author: BLOG_AUTHOR,
    coverImage: Blog4Image,
    readingTime: 7,
    views: 1100,
    difficulty: "Intermediate",
    seoTitle: "Design Audit Case Study: How a UI Audit Improved Conversion 32%",
    seoDescription:
      "A real design audit case study showing how a systematic UI review of a SaaS landing page found 23 issues and improved conversion by 32% in six weeks.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "context", label: "The context", level: 2 },
      { id: "audit", label: "The audit", level: 2 },
      { id: "findings", label: "Key findings", level: 2 },
      { id: "fixes", label: "The fixes", level: 2 },
      { id: "results", label: "Results", level: 2 },
      { id: "faq", label: "FAQ", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "What is a design audit case study?",
        answer:
          "A design audit case study documents the process of reviewing a product's UI against a checklist, the issues found, the fixes applied, and the measurable results — such as conversion improvement.",
      },
      {
        question: "How much can a UI audit improve conversion?",
        answer:
          "In this case study, a systematic UI audit and targeted fixes improved conversion by 32% in six weeks. Results vary, but most audits surface 15–25 fixable issues that compound.",
      },
      {
        question: "How long does a design audit take?",
        answer:
          "A design audit for a SaaS landing page takes 3–5 business days. Implementation of the fixes takes 2–6 weeks depending on the team.",
      },
      {
        question:
          "What's the difference between a design audit and a redesign?",
        answer:
          "A design audit identifies what's broken on your current site and provides targeted fixes — no rebuild. A redesign starts from scratch with new layouts, structure, and visuals. Audits are faster, cheaper, and often produce better ROI.",
      },
      {
        question: "How do I prioritize which audit findings to fix first?",
        answer:
          "Rank issues by severity: critical (contrast below WCAG, broken CTAs, mobile tap targets), moderate (inconsistent buttons, missing states, generic errors), and minor (spacing, icon alignment). Fix critical issues in week one — they have the biggest immediate impact.",
      },
      {
        question: "Can a design audit help with mobile conversion?",
        answer:
          "Absolutely. Mobile-specific issues — small tap targets, text that's too small, horizontal scroll, missing mobile states — are common audit findings. In this case study, mobile conversion went from half of desktop to matching it after the fixes.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text: "A SaaS startup came to me with a landing page that looked fine but converted at 1.8%. They assumed the copy was the problem. After a systematic UI audit, we found 23 visual and interaction issues. Six weeks after fixing them, conversion rose to 2.4% — a 32% improvement. Here's how.",
      },
      { type: "heading", level: 2, id: "context", text: "The context" },
      {
        type: "paragraph",
        text: "The client was a B2B SaaS tool targeting operations teams. Their landing page had a hero, features section, testimonial, pricing table, and CTA. Traffic was healthy — 12,000 monthly visitors — but conversion had been declining for three months.",
      },
      { type: "heading", level: 2, id: "audit", text: "The audit" },
      {
        type: "paragraph",
        text: "I ran the page through a 20-point UI audit checklist covering visual hierarchy, spacing, color contrast, state coverage, and component consistency. Each issue was documented with a screenshot, severity level (critical, moderate, minor), and recommended fix.",
      },
      { type: "heading", level: 2, id: "findings", text: "Key findings" },
      {
        type: "list",
        items: [
          "Hero CTA was the same weight as secondary links — no visual priority",
          "Body text contrast was 3.2:1 — below WCAG AA minimum",
          "No loading state on the pricing toggle — users clicked twice",
          'Error messages were generic ("Something went wrong")',
          "Mobile tap targets were 36px — below the 44px minimum",
          "6 different button styles across the page",
        ],
      },
      {
        type: "callout",
        variant: "warning",
        text: "The biggest issue wasn't any single element — it was the cumulative effect. Each small inconsistency made the page feel less trustworthy.",
      },
      { type: "heading", level: 2, id: "fixes", text: "The fixes" },
      {
        type: "paragraph",
        text: "We prioritized by severity. Critical fixes (contrast, CTA hierarchy, mobile tap targets) were shipped in week one. Moderate fixes (button system, loading states, error messages) in weeks 2–3. Minor fixes (spacing consistency, icon set) in weeks 4–6.",
      },
      { type: "heading", level: 2, id: "results", text: "Results" },
      {
        type: "paragraph",
        text: "Six weeks after the fixes shipped, conversion rose from 1.8% to 2.4% — a 32% improvement. Bounce rate on the homepage dropped from 58% to 41%. Mobile conversion, which had been half of desktop, matched it.",
      },
      {
        type: "quote",
        text: "The page didn't need a redesign. It needed 23 small fixes applied systematically.",
      },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      {
        type: "paragraph",
        text: "A design audit is the highest-ROI design work you can do. It costs a fraction of a redesign and often produces better results — because you're fixing what's actually broken, not starting from scratch.",
      },
    ],
  },
  // Blog 3
  {
    id: "Blog-3",
    slug: "complete-branding-case-study",
    title: "Complete Branding Case Study: From Strategy to Launch",
    description:
      "A full branding case study — how a startup went from no visual identity to a complete brand system, website, and pitch deck in five weeks.",
    category: "Case Study",
    tags: ["branding", "case study", "brand identity", "startup"],
    date: "2025-08-20",
    author: BLOG_AUTHOR,
    coverImage: Blog3Image,
    readingTime: 8,
    views: 980,
    difficulty: "Intermediate",
    seoTitle: "Complete Branding Case Study: From Strategy to Launch",
    seoDescription:
      "A full branding case study showing how a startup went from no visual identity to a complete brand system, website, and pitch deck in five weeks.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "brief", label: "The brief", level: 2 },
      { id: "strategy", label: "Strategy phase", level: 2 },
      { id: "identity", label: "Identity design", level: 2 },
      { id: "website", label: "Website design", level: 2 },
      { id: "pitch-deck", label: "Pitch deck", level: 2 },
      { id: "results", label: "Results", level: 2 },
      { id: "faq", label: "FAQ", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "What is included in a complete branding project?",
        answer:
          "A complete branding project includes brand strategy, logo design, color palette, typography, brand guidelines, website design, and optionally pitch deck design and social media templates.",
      },
      {
        question: "How long does a complete branding project take?",
        answer:
          "A complete branding project — strategy, identity, website, and pitch deck — takes 4–6 weeks. Strategy and identity take 3 weeks; website and pitch deck take 2–3 weeks.",
      },
      {
        question: "How much does a complete branding package cost?",
        answer:
          "A complete branding package (strategy, identity, website, pitch deck) ranges from $2,500 to $6,000 depending on scope, number of pages, and deliverables.",
      },
      {
        question: "Can I get just the brand identity without the website?",
        answer:
          "Yes. Brand identity and website are separate phases. You can start with strategy and identity (3 weeks), then add the website and pitch deck later when you're ready. This phased approach works well for startups with limited budgets.",
      },
      {
        question: "What if my startup pivots after the branding is done?",
        answer:
          "A well-built brand identity is flexible. If you pivot, the strategy and attributes may shift, but the visual system — color, type, spacing — often still works. You'd update the positioning and possibly the logo, not rebuild from zero.",
      },
      {
        question: "How do I keep the brand consistent after launch?",
        answer:
          "Use the brand guidelines document as your reference. Share it with every designer, developer, and marketer who touches the brand. Create templates for social posts and emails. Audit your touchpoints quarterly to catch drift before it spreads.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text: "A fintech startup came to me two weeks before their investor round with no visual identity, no website, and a pitch deck built in Google Slides. In five weeks, we delivered a complete brand system, a designed website, and a pitch deck that helped them close their round. Here's the full case study.",
      },
      { type: "heading", level: 2, id: "brief", text: "The brief" },
      {
        type: "paragraph",
        text: "The startup was building a payments tool for small businesses in India. They needed to look trustworthy, modern, and established — not like a pre-launch startup. The timeline was tight: investor meetings in five weeks.",
      },
      { type: "heading", level: 2, id: "strategy", text: "Strategy phase" },
      {
        type: "paragraph",
        text: 'We started with a discovery call and questionnaire. I defined brand attributes: trustworthy, precise, modern, approachable. The positioning: "the payments tool that doesn\'t feel like a bank." These decisions guided every visual choice after.',
      },
      {
        type: "callout",
        variant: "info",
        text: "Strategy took 4 days. It saved weeks of revision later — because every design decision traced back to a strategic choice the client had already agreed to.",
      },
      { type: "heading", level: 2, id: "identity", text: "Identity design" },
      {
        type: "paragraph",
        text: "I presented 3 logo directions. The client chose a wordmark with a custom letterform that subtly referenced a currency symbol. From there, I built the system: a 6-color palette, a 2-typeface system (Inter for UI, a serif for editorial), spacing rules, and component examples.",
      },
      { type: "heading", level: 2, id: "website", text: "Website design" },
      {
        type: "paragraph",
        text: "The website had 5 pages: home, product, pricing, about, and contact. I designed in Figma with the brand identity system applied. The hero focused on one message and one CTA. Social proof (logos and a testimonial) sat immediately below. Development was handed off with a Figma file and a style guide.",
      },
      { type: "heading", level: 2, id: "pitch-deck", text: "Pitch deck" },
      {
        type: "paragraph",
        text: "The pitch deck had 12 slides following the structure: problem, solution, market, product, traction, business model, team, ask. Each slide had one headline and one visual. The brand identity system was applied throughout — consistent color, type, and spacing.",
      },
      { type: "heading", level: 2, id: "results", text: "Results" },
      {
        type: "paragraph",
        text: "The client walked into investor meetings with a cohesive brand, a professional website, and a pitch deck that looked like it came from a funded company. They closed their round. The brand system has since been applied to their product UI, social media, and email templates — all consistent.",
      },
      {
        type: "quote",
        text: 'The investor didn\'t say "great deck." He said "you look like a real company." That\'s what branding does.',
      },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      {
        type: "paragraph",
        text: "A complete branding project isn't just a logo — it's strategy, identity, website, and pitch deck working together. When every touchpoint tells the same visual story, the company looks bigger and more trustworthy than it is. That's the point.",
      },
    ],
  },
  // Blog 2
  {
    id: "25-free-design-resources",
    slug: "25-free-design-resources",
    title: "25 Free Design Resources Every Designer Should Bookmark",
    description:
      "25 free design resources — fonts, icons, illustrations, color tools, stock photos, and UI kits — that I use in my workflow and recommend to every designer.",
    category: "Resources",
    tags: ["resources", "free", "design tools", "fonts"],
    date: "2025-08-05",
    author: BLOG_AUTHOR,
    coverImage: Blog2Image,
    readingTime: 6,
    views: 3200,
    difficulty: "Beginner",
    seoTitle: "25 Free Design Resources Every Designer Should Bookmark (2025)",
    seoDescription:
      "25 free design resources — fonts, icons, illustrations, color tools, stock photos, and UI kits — curated by a working designer for daily use.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "fonts", label: "Fonts", level: 2 },
      { id: "icons", label: "Icons", level: 2 },
      { id: "illustrations", label: "Illustrations", level: 2 },
      { id: "color", label: "Color tools", level: 2 },
      { id: "photos", label: "Stock photos", level: 2 },
      { id: "ui-kits", label: "UI kits", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "Where can I find free fonts for commercial use?",
        answer:
          "Google Fonts and Fontshare offer free fonts for commercial use. Always check the license — some free fonts are personal-use only.",
      },
      {
        question: "Are free design resources safe for client work?",
        answer:
          "Most free resources from reputable sites (Google Fonts, Unsplash, Lucide) are safe for commercial use. Always check the license for each asset before using it in client work.",
      },
      {
        question: "What are the best free icon sets?",
        answer:
          "Lucide, Phosphor, and Heroicons are all free, open-source icon sets with hundreds of icons. They're consistent, well-designed, and safe for commercial use.",
      },
      {
        question:
          "Can I use Unsplash and Pexels images for commercial projects?",
        answer:
          "Yes. Both Unsplash and Pexels licenses allow commercial use without attribution. However, you cannot resell the photos as-is or use them in a way that implies endorsement by people in the photos.",
      },
      {
        question: "What's the best free alternative to Adobe Illustrator?",
        answer:
          "Figma covers most vector design needs for free (individual use). For more Illustrator-like features — complex pathfinder operations, brush work — Inkscape is the best free desktop alternative.",
      },
      {
        question: "How do I organize my free design resources?",
        answer:
          "Create a bookmark folder with subfolders: fonts, icons, illustrations, color, photos, UI kits. Save each resource with a descriptive name. Revisit the list quarterly — remove tools you never use and add new discoveries.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text: "These are the free design resources I actually use in my workflow — not a list of 200 tools you'll never open. Each one solves a specific problem. Bookmark them.",
      },
      { type: "heading", level: 2, id: "fonts", text: "Fonts" },
      {
        type: "list",
        items: [
          "Google Fonts — Inter, Cormorant Garamond, Manrope, DM Sans",
          "Fontshare — free fonts from Indian Type Foundry (Satoshi, Clash Display)",
          "DaFont — for display and decorative fonts (check licenses)",
          "Font Squirrel — curated free fonts for commercial use",
        ],
      },
      { type: "heading", level: 2, id: "icons", text: "Icons" },
      {
        type: "list",
        items: [
          "Lucide — clean, consistent, 1,000+ icons",
          "Phosphor — flexible icon family with 6 weights",
          "Heroicons — free by Tailwind team, outline and solid",
          "Iconify — 200,000+ icons from 150 sets in one API",
        ],
      },
      { type: "heading", level: 2, id: "illustrations", text: "Illustrations" },
      {
        type: "list",
        items: [
          "unDraw — free SVG illustrations with customizable colors",
          "Storyset — editable illustrations with animation options",
          "Lottie Files — free animated illustrations for web and app",
          "Open Doodles — hand-drawn vector doodles",
        ],
      },
      { type: "heading", level: 2, id: "color", text: "Color tools" },
      {
        type: "list",
        items: [
          "Coolors — generate and save color palettes fast",
          "Realtime Colors — preview colors on a real website mockup",
          "Contrast Checker (WebAIM) — test WCAG contrast ratios",
          "Happy Hues — color inspiration with real-world application examples",
        ],
      },
      { type: "heading", level: 2, id: "photos", text: "Stock photos" },
      {
        type: "list",
        items: [
          "Unsplash — high-quality free photos",
          "Pexels — free photos and videos",
          "Pixabay — free photos, illustrations, and vectors",
        ],
      },
      { type: "heading", level: 2, id: "ui-kits", text: "UI kits" },
      {
        type: "list",
        items: [
          "Figma Community — thousands of free UI kits and templates",
          "Tailwind UI Components — free component examples",
          "shadcn/ui — copy-paste component library for React",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: 'Bookmark these once. The time you save not searching for "free icons" or "free fonts" every project is worth more than the resources themselves.',
      },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      {
        type: "paragraph",
        text: "You don't need paid tools to produce premium work. These 25 resources cover 90% of what a working designer needs. The other 10% is taste — and that's not downloadable.",
      },
    ],
  },
  // Blog 1
  {
    id: "Blog-1",
    slug: "10-ai-tools-every-designer-should-use",
    title: "10 AI Tools Every Designer Should Use in 2025",
    description:
      "10 AI tools that actually help designers — ideation, image generation, editing, color, typography, and research — with practical use cases for each.",
    category: "AI Design",
    tags: ["ai tools", "ai design", "workflow", "productivity"],
    date: "2025-07-22",
    author: BLOG_AUTHOR,
    coverImage: Blog1Image,
    readingTime: 7,
    views: 4100,
    difficulty: "Beginner",
    seoTitle: "10 AI Tools Every Designer Should Use in 2025",
    seoDescription:
      "10 AI tools that actually help designers — ideation, image generation, editing, color, typography, and research — with practical use cases for each.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "ideation", label: "Ideation & research", level: 2 },
      { id: "image-gen", label: "Image generation", level: 2 },
      { id: "editing", label: "Editing & refinement", level: 2 },
      { id: "color-type", label: "Color & typography", level: 2 },
      { id: "workflow", label: "Workflow & productivity", level: 2 },
      { id: "faq", label: "FAQ", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "What are the best AI tools for designers in 2025?",
        answer:
          "ChatGPT for ideation, Midjourney for image generation, Photoshop Generative Fill for editing, Relume for wireframes, and Fontshare AI for type pairing. The best tool is the one that fits your specific workflow gap.",
      },
      {
        question: "Are AI design tools free?",
        answer:
          "Some have free tiers (ChatGPT, Relume) but most require a paid subscription for commercial use (Midjourney, Photoshop). Budget $20–$60/month for a practical AI toolkit.",
      },
      {
        question: "Will AI tools replace designers?",
        answer:
          "No. AI tools accelerate parts of the workflow — ideation, generation, editing — but the judgment, strategy, and craft that make design valuable still come from the designer.",
      },
      {
        question: "How do I get started with AI tools as a designer?",
        answer:
          "Pick one tool that solves your biggest bottleneck. If ideation is slow, start with ChatGPT. If mood boards take too long, try Midjourney. If background cleanup eats your time, use Photoshop Generative Fill. Master one before adding the next.",
      },
      {
        question: "Which AI tool is best for creating social media graphics?",
        answer:
          "DALL-E 3 and Midjourney both work for social visuals. DALL-E 3 is better for quick, text-accurate graphics. Midjourney produces higher aesthetic quality for hero images and promotional content. Pair either with Canva or Figma for layout and typography.",
      },
      {
        question: "Are AI-generated images copyrighted?",
        answer:
          "Currently, AI-generated images without significant human modification are generally not copyrightable. If you need full copyright protection for commercial work, use AI for ideation and create the final asset manually. Always check each tool's terms of service for commercial usage rights.",
      },
    ],
    content: [
      {
        type: "paragraph",
        text: "There are hundreds of AI tools for designers. Most are noise. These are the 10 I actually use — the ones that save me real time on real projects. No hype, just practical use cases.",
      },
      {
        type: "heading",
        level: 2,
        id: "ideation",
        text: "Ideation & research",
      },
      {
        type: "list",
        items: [
          "1. ChatGPT — briefs, brand attribute lists, competitor summaries, naming ideas",
          "2. Claude — longer-form research and analysis, better for structured documents",
        ],
      },
      { type: "heading", level: 2, id: "image-gen", text: "Image generation" },
      {
        type: "list",
        items: [
          "3. Midjourney — mood boards, product visualizations, texture generation",
          "4. DALL-E 3 — quick concept images and social media visuals",
        ],
      },
      {
        type: "callout",
        variant: "tip",
        text: "Use AI images as drafts, not deliverables. The craft is in the selection and refinement — not the generation.",
      },
      {
        type: "heading",
        level: 2,
        id: "editing",
        text: "Editing & refinement",
      },
      {
        type: "list",
        items: [
          "5. Photoshop Generative Fill — background extension, object removal, content-aware edits",
          "6. Magnific AI — upscale and enhance low-resolution images with AI detail generation",
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "color-type",
        text: "Color & typography",
      },
      {
        type: "list",
        items: [
          "7. Khroma — AI-trained color palette generator based on your preferences",
          "8. Fontshare AI — type pairing suggestions and font recommendations",
        ],
      },
      {
        type: "heading",
        level: 2,
        id: "workflow",
        text: "Workflow & productivity",
      },
      {
        type: "list",
        items: [
          "9. Relume AI — generate sitemaps and wireframes from a prompt, export to Figma",
          "10. Gamma AI — quick presentation drafts from a text prompt, good for internal decks",
        ],
      },
      {
        type: "quote",
        text: "The best AI tool is the one that fills a specific gap in your workflow — not the one with the most features.",
      },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      {
        type: "paragraph",
        text: "Pick 3–4 tools from this list that solve your biggest workflow bottlenecks. You don't need all 10. The goal is to spend less time on mechanical work and more time on the judgment and craft that clients pay for.",
      },
    ],
  },
];
export const getArticleBySlug = (slug: string): BlogArticle | undefined =>
  BLOG_ARTICLES.find((a) => a.slug === slug);

export const getFeaturedArticle = (): BlogArticle | undefined =>
  BLOG_ARTICLES.find((a) => a.featured);

export const getPopularArticles = (limit = 3): BlogArticle[] =>
  [...BLOG_ARTICLES].sort((a, b) => b.views - a.views).slice(0, limit);

export const getRelatedArticles = (slug: string, limit = 3): BlogArticle[] => {
  const current = getArticleBySlug(slug);
  if (!current) return [];
  return BLOG_ARTICLES.filter(
    (a) => a.slug !== slug && a.category === current.category,
  ).slice(0, limit);
};

export const getAllTags = (): string[] => {
  const tags = BLOG_ARTICLES.flatMap((a) => a.tags);
  return [...new Set(tags)];
};

export const getCategoryCount = (category: BlogCategory | "All"): number => {
  if (category === "All") return BLOG_ARTICLES.length;
  return BLOG_ARTICLES.filter((a) => a.category === category).length;
};

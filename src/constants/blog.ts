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
  type: "paragraph" | "heading" | "quote" | "callout" | "code" | "list" | "pros-cons" | "image";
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

export const BLOG_CATEGORIES: { label: BlogCategory | "All"; icon: string }[] = [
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

export const FREE_RESOURCES: { title: string; description: string; icon: string }[] = [
  { title: "Brand Checklist", description: "A 20-point checklist to evaluate your brand identity before launch.", icon: "CheckSquare" },
  { title: "UI Audit Checklist", description: "Audit any SaaS interface against 20 essential UI points.", icon: "Search" },
  { title: "Typography Guide", description: "A practical guide to choosing and pairing typefaces for digital products.", icon: "Type" },
  { title: "Pitch Deck Template", description: "A proven 10-slide structure for investor pitch decks.", icon: "Presentation" },
  { title: "Website Audit PDF", description: "A structured audit template for evaluating any website.", icon: "FileText" },
  { title: "Color System Guide", description: "How to build a scalable color system with semantic tokens.", icon: "Palette" },
];

export const CATEGORY_SERVICE_MAP: Record<BlogCategory, { label: string; path: string } | null> = {
  Branding: { label: "Brand Identity Design", path: "/services" },
  "UI/UX": { label: "UI/UX Design", path: "/services" },
  "Case Study": { label: "View Portfolio", path: "/portfolio" },
  Tutorial: null,
  Resources: null,
  "Design Audit": { label: "Design Audit Service", path: "/services" },
  "AI Design": null,
};

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: "brand-identity-system-startups-guide",
    title: "Building a Brand Identity System That Scales With Your Startup",
    description:
      "A practical guide to designing a brand identity system for startups — from logo and color to typography, spacing, and component rules that hold up as your product grows.",
    category: "Branding",
    tags: ["brand identity", "logo design", "startup branding", "design system"],
    date: "2025-10-12",
    updated: "2025-11-02",
    author: BLOG_AUTHOR,
    coverImage:
      "https://images.pexels.com/photos/3781338/pexels-photo-3781338.jpeg?auto=compress&cs=tinysrgb&w=1200",
    featured: true,
    readingTime: 9,
    views: 1240,
    difficulty: "Intermediate",
    seoTitle:
      "Brand Identity System for Startups: Logo, Color, Typography & Components",
    seoDescription:
      "How to build a scalable brand identity system for startups. Covers logo design, color palette, typography, spacing, component rules, and brand guidelines with real examples.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "what-is-brand-identity", label: "What is a brand identity system?", level: 2 },
      { id: "why-it-matters", label: "Why it matters for startups", level: 2 },
      { id: "core-elements", label: "Core elements of an identity system", level: 2 },
      { id: "logo", label: "Logo system", level: 3 },
      { id: "color", label: "Color palette", level: 3 },
      { id: "typography", label: "Typography scale", level: 3 },
      { id: "spacing", label: "Spacing & layout grid", level: 3 },
      { id: "process", label: "Step-by-step process", level: 2 },
      { id: "common-mistakes", label: "Common mistakes", level: 2 },
      { id: "best-practices", label: "Best practices", level: 2 },
      { id: "tools", label: "Tools & resources", level: 2 },
      { id: "faq", label: "FAQ", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "What is included in a brand identity system?",
        answer:
          "A brand identity system includes the logo system, color palette, typography scale, spacing and layout grid, iconography, imagery direction, and component rules documented in a brand guidelines file.",
      },
      {
        question: "How much does a brand identity system cost for a startup?",
        answer:
          "A complete brand identity system for a startup typically ranges from $500 to $2,500 depending on the number of deliverables, brand complexity, and whether brand guidelines documentation is included.",
      },
      {
        question: "How long does it take to build a brand identity system?",
        answer:
          "A full brand identity system takes 2 to 4 weeks, covering discovery, concept exploration, revisions, and final brand guidelines delivery.",
      },
      {
        question: "Why does a startup need a brand identity system?",
        answer:
          "A brand identity system gives a startup a consistent visual language across every touchpoint, builds trust with users and investors, and scales without breaking as the product and team grow.",
      },
    ],
    content: [
      { type: "paragraph", text: "Most early-stage startups treat brand identity as a logo and a color. That works until the team grows, the product adds surfaces, and suddenly every screen looks slightly different. A brand identity system fixes this by defining the rules — not just the assets." },
      { type: "heading", level: 2, id: "what-is-brand-identity", text: "What is a brand identity system?" },
      { type: "paragraph", text: "A brand identity system is a documented set of visual rules: how the logo is used, which colors are allowed, how typography scales, how spacing is measured, and how components are composed. It is the source of truth that keeps every touchpoint consistent." },
      { type: "callout", variant: "tip", text: "Think of the system as rules, not assets. Assets are the output; the rules are what make the output repeatable." },
      { type: "heading", level: 2, id: "why-it-matters", text: "Why it matters for startups" },
      { type: "paragraph", text: "Startups move fast and ship often. Without a system, each new screen, social post, or pitch slide is designed from scratch by a different person — and the brand drifts. A system lets a small team move quickly while staying visually coherent." },
      { type: "heading", level: 2, id: "core-elements", text: "Core elements of an identity system" },
      { type: "heading", level: 3, id: "logo", text: "Logo system" },
      { type: "list", items: ["Primary logo with clear space rules", "Secondary / stacked / monochrome variants", "Minimum size and misuse examples"] },
      { type: "heading", level: 3, id: "color", text: "Color palette" },
      { type: "list", items: ["Primary, secondary, and accent colors with hex / RGB / HSL values", "Semantic colors: success, warning, error, info", "Neutral ramp with at least 6 shades for hierarchy"] },
      { type: "heading", level: 3, id: "typography", text: "Typography scale" },
      { type: "paragraph", text: "Define a display, body, and mono family. Set a type scale (e.g. 12, 14, 16, 20, 24, 32, 48) and line heights (150% body, 120% heading). Limit to 3 weights to keep performance and consistency in check." },
      { type: "heading", level: 3, id: "spacing", text: "Spacing & layout grid" },
      { type: "paragraph", text: "Use an 8px base spacing system. Define a 12-column grid with consistent gutters. Spacing tokens (4, 8, 12, 16, 24, 32, 48, 64) remove guesswork from layout decisions." },
      { type: "heading", level: 2, id: "process", text: "Step-by-step process" },
      { type: "list", items: ["Discovery — brand attributes, audience, competitors", "Concept — 2-3 logo directions and a color story", "System — build out typography, spacing, components", "Guidelines — document every rule with examples", "Handoff — deliver source files and a living guidelines file"] },
      { type: "heading", level: 2, id: "common-mistakes", text: "Common mistakes" },
      { type: "pros-cons", pros: ["Documenting rules, not just assets", "Testing the system on real screens before sign-off", "Leaving room for the brand to evolve"], cons: ["Choosing colors that fail contrast checks", "Too many type weights and sizes", "No misuse guidance, so the logo gets stretched"] },
      { type: "heading", level: 2, id: "best-practices", text: "Best practices" },
      { type: "list", items: ["Keep the system small and composable", "Name tokens semantically (surface, text-primary) not by color", "Test on dark and light backgrounds", "Review the system every quarter as the product grows"] },
      { type: "heading", level: 2, id: "tools", text: "Tools & resources" },
      { type: "list", items: ["Figma — logo, color, and component libraries", "Adobe Photoshop — image and asset production", "Zeroheight or Notion — living brand guidelines"] },
      { type: "quote", text: "A brand identity system is not a constraint. It is the thing that lets a small team ship like a big one." },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      { type: "paragraph", text: "A scalable brand identity system is the difference between a startup that looks polished at 50 screens and one that looks disjointed at 10. Define the rules early, document them, and the brand will hold up as you grow." },
    ],
  },
  {
    slug: "ui-audit-checklist-saas-products",
    title: "UI Audit Checklist: 20 Points Every SaaS Product Should Pass",
    description:
      "A practical UI audit checklist for SaaS products — visual hierarchy, spacing, color contrast, empty states, loading, and error handling, with before/after examples.",
    category: "Design Audit",
    tags: ["ui audit", "design review", "saas", "checklist"],
    date: "2025-09-28",
    author: BLOG_AUTHOR,
    coverImage:
      "https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=1200",
    readingTime: 7,
    views: 890,
    difficulty: "Intermediate",
    seoTitle: "UI Audit Checklist for SaaS: 20 Points to Pass in 2025",
    seoDescription:
      "A 20-point UI audit checklist for SaaS products covering visual hierarchy, spacing, contrast, empty states, loading, and error handling with examples.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "what-is-ui-audit", label: "What is a UI audit?", level: 2 },
      { id: "why-it-matters", label: "Why it matters", level: 2 },
      { id: "checklist", label: "The 20-point checklist", level: 2 },
      { id: "hierarchy", label: "Visual hierarchy", level: 3 },
      { id: "spacing", label: "Spacing & alignment", level: 3 },
      { id: "color", label: "Color & contrast", level: 3 },
      { id: "states", label: "Empty, loading & error states", level: 3 },
      { id: "common-mistakes", label: "Common mistakes", level: 2 },
      { id: "best-practices", label: "Best practices", level: 2 },
      { id: "faq", label: "FAQ", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "What is a UI audit?",
        answer:
          "A UI audit is a systematic review of a product's interface against a checklist of visual hierarchy, spacing, contrast, component consistency, and state coverage to find issues that hurt usability and trust.",
      },
      {
        question: "How long does a UI audit take?",
        answer:
          "A standard UI audit for a SaaS product takes 3 to 5 business days depending on the number of screens and touchpoints being evaluated.",
      },
      {
        question: "What does a UI audit deliver?",
        answer:
          "A UI audit delivers a prioritized report with annotated screenshots, severity levels, and step-by-step recommendations for each issue found.",
      },
    ],
    content: [
      { type: "paragraph", text: "A UI audit is the fastest way to find the small visual problems that quietly kill conversion. This checklist covers the 20 points I run through on every SaaS product I review." },
      { type: "heading", level: 2, id: "what-is-ui-audit", text: "What is a UI audit?" },
      { type: "paragraph", text: "A UI audit is a systematic review of every screen against a fixed set of visual and interaction rules. The goal is to find inconsistency, not to redesign." },
      { type: "heading", level: 2, id: "why-it-matters", text: "Why it matters" },
      { type: "paragraph", text: "Inconsistent spacing, weak hierarchy, and missing states make a product feel unfinished — even when the features work. An audit surfaces these issues before users do." },
      { type: "heading", level: 2, id: "checklist", text: "The 20-point checklist" },
      { type: "heading", level: 3, id: "hierarchy", text: "Visual hierarchy" },
      { type: "list", items: ["1. Primary action is the most visible element on each screen", "2. Headings use a clear type scale, not arbitrary sizes", "3. Body text stays at 14-16px for readability", "4. Color is used to guide attention, not decorate"] },
      { type: "heading", level: 3, id: "spacing", text: "Spacing & alignment" },
      { type: "list", items: ["5. Spacing follows an 8px system", "6. Related elements are grouped, unrelated are separated", "7. Alignment is consistent within cards and columns", "8. Touch targets are at least 44px"] },
      { type: "heading", level: 3, id: "color", text: "Color & contrast" },
      { type: "list", items: ["9. Text passes WCAG AA contrast (4.5:1 body, 3:1 large)", "10. Semantic colors are used consistently", "11. Dark mode is tested, not inverted", "12. Color is never the only signal for state"] },
      { type: "heading", level: 3, id: "states", text: "Empty, loading & error states" },
      { type: "list", items: ["13. Empty states explain what to do next", "14. Loading states use skeletons, not spinners where possible", "15. Error messages are specific and actionable", "16. Forms validate inline, not on submit only"] },
      { type: "list", items: ["17. Buttons have consistent height and radius", "18. Icons are from one set, not mixed", "19. Motion is purposeful and under 300ms", "20. Focus states are visible for keyboard users"] },
      { type: "heading", level: 2, id: "common-mistakes", text: "Common mistakes" },
      { type: "pros-cons", pros: ["Auditing against a fixed checklist", "Prioritizing issues by severity", "Testing on real data, not lorem ipsum"], cons: ["Redesigning during an audit", "Ignoring empty and error states", "Using color as the only signal"] },
      { type: "heading", level: 2, id: "best-practices", text: "Best practices" },
      { type: "list", items: ["Run the audit before a redesign, not after", "Document each issue with a screenshot and fix", "Re-audit after fixes to confirm the improvement"] },
      { type: "quote", text: "An audit is not about finding things to redesign. It is about finding the small inconsistencies that make a product feel untrustworthy." },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      { type: "paragraph", text: "Run this checklist against your product and you will find at least five things you can fix this week. Small visual fixes compound — and they are cheaper than a full redesign." },
    ],
  },
  {
    slug: "pitch-deck-design-for-founders-guide",
    title: "Pitch Deck Design for Founders: Structure That Secures Meetings",
    description:
      "How to structure and design a pitch deck that gets investor meetings — slide order, visual hierarchy, data presentation, and the common mistakes that lose attention.",
    category: "Case Study",
    tags: ["pitch deck", "investor deck", "presentation", "founders"],
    date: "2025-08-30",
    author: BLOG_AUTHOR,
    coverImage:
      "https://images.pexels.com/photos/7681091/pexels-photo-7681091.jpeg?auto=compress&cs=tinysrgb&w=1200",
    readingTime: 6,
    views: 720,
    difficulty: "Beginner",
    seoTitle: "Pitch Deck Design for Founders: Slide Structure & Visual Hierarchy",
    seoDescription:
      "A founder's guide to pitch deck design — slide order, visual hierarchy, data presentation, and the mistakes that lose investor attention.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "what-is-pitch-deck", label: "What is a pitch deck?", level: 2 },
      { id: "why-it-matters", label: "Why design matters", level: 2 },
      { id: "structure", label: "Slide structure", level: 2 },
      { id: "hierarchy", label: "Visual hierarchy", level: 2 },
      { id: "data", label: "Presenting data", level: 2 },
      { id: "common-mistakes", label: "Common mistakes", level: 2 },
      { id: "best-practices", label: "Best practices", level: 2 },
      { id: "faq", label: "FAQ", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "How many slides should a pitch deck have?",
        answer:
          "Most investor pitch decks contain 10 to 15 slides covering problem, solution, market, product, traction, business model, team, and ask. Company profiles may extend to 20 to 30 slides.",
      },
      {
        question: "How much does pitch deck design cost?",
        answer:
          "Pitch deck design costs range from $400 to $2,000 depending on the number of slides, complexity, and whether content strategy is included.",
      },
      {
        question: "Should I include a demo in my pitch deck?",
        answer:
          "Include a short product visual or screenshot on the product slide, but save the live demo for the meeting. The deck should communicate the opportunity, not be a product tour.",
      },
    ],
    content: [
      { type: "paragraph", text: "A pitch deck is not a product tour. It is a 10-minute argument that your company is worth a meeting. Every slide should serve that argument." },
      { type: "heading", level: 2, id: "what-is-pitch-deck", text: "What is a pitch deck?" },
      { type: "paragraph", text: "A pitch deck is a visual presentation that communicates your business idea, market opportunity, traction, and ask to investors or clients." },
      { type: "heading", level: 2, id: "why-it-matters", text: "Why design matters" },
      { type: "paragraph", text: "Investors see hundreds of decks. A well-designed deck signals that you take your company seriously. Poor design signals the opposite — before they read a word." },
      { type: "heading", level: 2, id: "structure", text: "Slide structure" },
      { type: "list", items: ["1. Problem — the pain, in one sentence", "2. Solution — your answer, in one sentence", "3. Market — size and who buys", "4. Product — one visual, not a tour", "5. Traction — numbers, not adjectives", "6. Business model — how you make money", "7. Team — why you, specifically", "8. Ask — how much and what for"] },
      { type: "heading", level: 2, id: "hierarchy", text: "Visual hierarchy" },
      { type: "paragraph", text: "Each slide should have one headline and one supporting visual. If a slide has three ideas, split it. The headline is the argument; the visual is the proof." },
      { type: "callout", variant: "warning", text: "If an investor can only read the headline of each slide, they should still understand your argument. That is the test." },
      { type: "heading", level: 2, id: "data", text: "Presenting data" },
      { type: "paragraph", text: "Use one chart per data slide. Label axes, annotate the key insight, and remove gridlines. The chart should make the point in 3 seconds." },
      { type: "heading", level: 2, id: "common-mistakes", text: "Common mistakes" },
      { type: "pros-cons", pros: ["One idea per slide", "Headlines that state the argument", "Traction shown as numbers over time"], cons: ["Small text investors cannot read", "Product screenshots used as decoration", "No clear ask on the final slide"] },
      { type: "heading", level: 2, id: "best-practices", text: "Best practices" },
      { type: "list", items: ["Keep text large enough to read on a phone", "Use a consistent grid across all slides", "End with a clear ask and contact", "Test the deck by reading only the headlines"] },
      { type: "quote", text: "A pitch deck is not read. It is glanced at. Design for the glance." },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      { type: "paragraph", text: "Structure beats decoration. Get the slide order right, make each slide argue one point, and your deck will earn the meeting — which is the only goal." },
    ],
  },
  {
    slug: "ai-tools-for-graphic-designers-workflow",
    title: "AI Tools for Graphic Designers: A Practical Workflow",
    description:
      "How to integrate AI tools into a graphic design workflow without losing craft — ideation, image generation, editing, and where AI helps vs. where it hurts.",
    category: "AI Design",
    tags: ["ai design", "workflow", "tools", "graphic design"],
    date: "2025-08-10",
    author: BLOG_AUTHOR,
    coverImage:
      "https://images.pexels.com/photos/8386440/pexels-photo-8386440.jpeg?auto=compress&cs=tinysrgb&w=1200",
    readingTime: 7,
    views: 2100,
    difficulty: "Beginner",
    seoTitle: "AI Tools for Graphic Designers: A Practical 2025 Workflow",
    seoDescription:
      "A practical guide to integrating AI tools into a graphic design workflow — ideation, image generation, editing, and where AI helps vs. where it hurts.",
    toc: [
      { id: "introduction", label: "Introduction", level: 2 },
      { id: "what-is-ai-design", label: "What is AI in design?", level: 2 },
      { id: "why-it-matters", label: "Why it matters", level: 2 },
      { id: "ideation", label: "Ideation & research", level: 2 },
      { id: "image-gen", label: "Image generation", level: 2 },
      { id: "editing", label: "Editing & refinement", level: 2 },
      { id: "where-ai-helps", label: "Where AI helps vs. hurts", level: 2 },
      { id: "common-mistakes", label: "Common mistakes", level: 2 },
      { id: "best-practices", label: "Best practices", level: 2 },
      { id: "faq", label: "FAQ", level: 2 },
      { id: "conclusion", label: "Conclusion", level: 2 },
    ],
    faq: [
      {
        question: "Will AI replace graphic designers?",
        answer:
          "No. AI accelerates parts of the workflow — ideation, image generation, editing — but the judgment, brand strategy, and craft that make design valuable still come from the designer. AI is a tool, not a replacement.",
      },
      {
        question: "Which AI tools do graphic designers use?",
        answer:
          "Common AI tools for graphic designers include ChatGPT for ideation and copy, Midjourney and DALL-E for image generation, and Photoshop's generative features for editing and extension.",
      },
      {
        question: "Is AI-generated art copyright-free?",
        answer:
          "AI-generated images sit in a legal gray area. Treat them as drafts to refine, not as final deliverables, and always check the tool's terms of use for commercial work.",
      },
    ],
    content: [
      { type: "paragraph", text: "AI is not replacing designers. It is replacing the boring parts of design — and giving us back the time for the parts that matter. Here is how I use it without losing craft." },
      { type: "heading", level: 2, id: "what-is-ai-design", text: "What is AI in design?" },
      { type: "paragraph", text: "AI in design means using machine-learning tools to accelerate ideation, generate image drafts, and speed up editing. The designer still makes the decisions." },
      { type: "heading", level: 2, id: "why-it-matters", text: "Why it matters" },
      { type: "paragraph", text: "Clients expect faster turnaround. AI lets you deliver more concepts in less time, which means more iterations and a better final result — if you use it as a tool, not a crutch." },
      { type: "heading", level: 2, id: "ideation", text: "Ideation & research" },
      { type: "paragraph", text: "Use ChatGPT or Claude to generate brand attribute lists, competitor summaries, and naming directions. Treat the output as a starting point, then apply your own judgment." },
      { type: "heading", level: 2, id: "image-gen", text: "Image generation" },
      { type: "paragraph", text: "Midjourney and DALL-E are useful for mood boards and product visualizations. Generate 10 variations, pick the best composition, then refine in Photoshop. Never ship raw AI output as a final asset." },
      { type: "callout", variant: "tip", text: "AI images are drafts. The craft is in the selection, refinement, and context — not the generation." },
      { type: "heading", level: 2, id: "editing", text: "Editing & refinement" },
      { type: "paragraph", text: "Photoshop's generative fill and expand tools save hours on background extension and object removal. Use them for the mechanical work, then do the color and composition work yourself." },
      { type: "heading", level: 2, id: "where-ai-helps", text: "Where AI helps vs. hurts" },
      { type: "pros-cons", pros: ["Ideation and mood boards", "Background extension and cleanup", "Generating variations to choose from"], cons: ["Final brand assets without refinement", "Typography and logo design", "Strategic decisions that need context"] },
      { type: "heading", level: 2, id: "common-mistakes", text: "Common mistakes" },
      { type: "list", items: ["Shipping raw AI output as final work", "Using AI for logo design where craft matters most", "Letting AI homogenize your style"] },
      { type: "heading", level: 2, id: "best-practices", text: "Best practices" },
      { type: "list", items: ["Use AI for volume, then curate", "Always refine AI output in a real editor", "Keep your taste — AI has none"] },
      { type: "quote", text: "AI gives you a hundred options. The designer's job is still to pick the right one." },
      { type: "heading", level: 2, id: "conclusion", text: "Conclusion" },
      { type: "paragraph", text: "AI is a speed tool, not a craft tool. Use it to generate more options faster, then apply the judgment that clients actually pay for. That combination is where the value is." },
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

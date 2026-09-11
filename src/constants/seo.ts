export const SITE_CONFIG = {
  name: "Meet Savani",
  profession:
    "Brand Identity Designer | UI/UX Designer | Pitch Deck Designer | Promotional Designer",
  url: "https://meet-savani.netlify.app",
  tagline: "Building brands that drive impact — for founders worldwide",
  description:
    "Meet Savani is a freelance brand identity designer, UI/UX designer, and pitch deck designer working with startups, SaaS companies, agencies, and e-commerce brands worldwide. Specializing in logo design, brand systems, product design, pitch decks, and promotional design.",
  email: "savanimeet11@gmail.com",
  phone: "+919824357565",
  whatsapp: "https://wa.me/9824357565",
  linkedin: "https://www.linkedin.com/in/meet-savani-30088931b/",
  location: {
    // Kept for internal reference only — intentionally not surfaced in
    // page copy, meta tags, or schema. Remote-first, global positioning.
    city: "Surat",
    state: "Gujarat",
    country: "India",
    full: "Remote — available worldwide",
  },
  keywords: [
    "brand identity designer",
    "ui ux designer",
    "pitch deck designer",
    "promotional designer",
    "design consultant",
    "logo designer",
    "website designer",
    "freelance brand designer",
    "startup brand identity design",
    "saas ui ux design",
    "brand identity design",
    "ui ux design",
    "pitch deck design",
    "promotional design",
    "design review",
    "design optimization",
    "meet savani designer",
    "remote design consultant",
  ],
};

export const OG_IMAGE = `${SITE_CONFIG.url}/og-image.png`;

export interface ServiceSEO {
  slug: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  keywords: string[];
}

export const SERVICES_SEO: ServiceSEO[] = [
  {
    slug: "brand-identity-design",
    title: "Brand Identity Design",
    seoTitle:
      "Brand Identity Design Services | Logo & Visual Identity for Startups Worldwide",
    metaDescription:
      "Professional brand identity design for startups, agencies, and premium businesses worldwide. Logo design, brand guidelines, typography systems, color palettes, and complete visual identity.",
    h1: "Brand Identity Design for Startups & Premium Brands Worldwide",
    keywords: [
      "brand identity design",
      "logo designer",
      "brand guidelines",
      "visual identity design",
      "typography system design",
      "color system design",
      "startup brand identity",
    ],
  },
  {
    slug: "ui-ux-design",
    title: "UI/UX Design",
    seoTitle:
      "UI/UX Design Services | Website & Product Design for SaaS & Startups",
    metaDescription:
      "UI/UX design services for startups and SaaS companies worldwide. Website design, landing pages, dashboard design, mobile app design, wireframing, and prototyping.",
    h1: "UI/UX Design for SaaS, Startups & Digital Products",
    keywords: [
      "ui ux designer",
      "website designer",
      "mobile app design",
      "dashboard design",
      "landing page design",
      "wireframing and prototyping",
      "saas ui design",
    ],
  },
  {
    slug: "pitch-deck-design",
    title: "Pitch Deck Design",
    seoTitle:
      "Pitch Deck Design Services | Investor & Startup Pitch Decks Worldwide",
    metaDescription:
      "Professional pitch deck design for founders worldwide. Investor pitch decks, startup pitch decks, company profiles, and business presentations that secure funding and close deals.",
    h1: "Pitch Deck Design for Founders & Investors",
    keywords: [
      "pitch deck designer",
      "investor pitch deck design",
      "startup pitch deck",
      "company profile design",
      "business presentation design",
      "sales presentation design",
    ],
  },
  {
    slug: "promotional-design",
    title: "Promotional Design",
    seoTitle: "Promotional Design Services | Social Media & Marketing Graphics",
    metaDescription:
      "Promotional design for growing brands worldwide. Social media creatives, product promotion graphics, advertising creatives, campaign design, and marketing graphics.",
    h1: "Promotional Design for Brands & Campaigns Worldwide",
    keywords: [
      "promotional designer",
      "social media creatives design",
      "product promotion design",
      "advertising creatives",
      "campaign design",
      "marketing graphics design",
    ],
  },
  {
    slug: "design-review",
    title: "Design Audit & Review",
    seoTitle: "Design Audit & Review Services | UI, UX & Brand Audit",
    metaDescription:
      "Comprehensive design audit and review services. Website audit, UI audit, UX audit, brand audit, accessibility review, and actionable feedback reports to elevate your product.",
    h1: "Design Audit & Review",
    keywords: [
      "design review",
      "website audit",
      "ui audit",
      "ux audit",
      "brand audit",
      "accessibility review",
      "design feedback report",
    ],
  },
  {
    slug: "design-improvement",
    title: "Design Optimization",
    seoTitle:
      "Design Optimization Services | Website Redesign & UX Optimization",
    metaDescription:
      "Design optimization for growing companies worldwide. Website redesign, UI improvement, brand refresh, visual enhancement, and UX optimization to boost conversions and engagement.",
    h1: "Design Optimization & Redesign Services",
    keywords: [
      "website redesign",
      "ui improvement",
      "brand refresh design",
      "visual enhancement",
      "ux optimization",
      "design modernization",
    ],
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const SERVICE_FAQS: Record<string, FAQItem[]> = {
  "brand-identity-design": [
    {
      question: "What is included in brand identity design?",
      answer:
        "Brand identity design includes logo design, brand guidelines, typography system, color palette, visual identity system, and brand assets such as business cards, letterheads, and social media templates.",
    },
    {
      question: "How much does brand identity design cost?",
      answer:
        "Brand identity design costs vary based on scope. A complete brand identity package including logo, color system, typography, and guidelines typically ranges from $500 to $2,500 depending on deliverables and brand complexity.",
    },
    {
      question: "How long does a brand identity project take?",
      answer:
        "A complete brand identity design project typically takes 2 to 4 weeks, including discovery, concept exploration, revisions, and final brand guidelines delivery.",
    },
    {
      question: "Do you provide brand guidelines documentation?",
      answer:
        "Yes. Every brand identity project includes a comprehensive brand guidelines document covering logo usage, color codes, typography rules, spacing, and application examples.",
    },
  ],
  "ui-ux-design": [
    {
      question: "What does UI/UX design include?",
      answer:
        "UI/UX design includes user research, wireframing, prototyping, visual interface design, landing page design, dashboard design, and mobile app design focused on usability, engagement, and conversion.",
    },
    {
      question: "How much does UI/UX design cost?",
      answer:
        "UI/UX design costs depend on project scope. Website UI design starts from $600, while full product design including dashboards or mobile apps ranges from $1,500 to $6,000.",
    },
    {
      question: "Do you design mobile apps and dashboards?",
      answer:
        "Yes. I design responsive websites, SaaS dashboards, and mobile app interfaces with a focus on clean visual hierarchy, intuitive navigation, and conversion-optimized layouts.",
    },
    {
      question: "What tools do you use for UI/UX design?",
      answer:
        "I primarily use Figma for wireframing, prototyping, and interface design, supplemented by Adobe Photoshop for visual assets and AI tools for product visualization.",
    },
  ],
  "pitch-deck-design": [
    {
      question: "What is a pitch deck and why is it important?",
      answer:
        "A pitch deck is a visual presentation that communicates your business idea, market opportunity, traction, and ask to investors or clients. A well-designed pitch deck increases credibility and improves your chances of securing funding.",
    },
    {
      question: "How much does pitch deck design cost?",
      answer:
        "Pitch deck design costs range from $400 to $2,000 depending on the number of slides, complexity, and whether content strategy is included.",
    },
    {
      question: "Do you help with pitch deck content and storytelling?",
      answer:
        "Yes. Beyond visual design, I help structure the narrative flow, refine key messages, and organize information for maximum clarity and persuasion.",
    },
    {
      question: "How many slides should a pitch deck have?",
      answer:
        "Most investor pitch decks contain 10 to 15 slides covering problem, solution, market, product, traction, business model, team, and ask. Company profiles may extend to 20 to 30 slides.",
    },
  ],
  "promotional-design": [
    {
      question: "What types of promotional design do you create?",
      answer:
        "I create social media creatives, product promotion graphics, advertising creatives, campaign designs, marketing graphics, and print materials including flyers, posters, and brochures.",
    },
    {
      question: "How much do promotional designs cost?",
      answer:
        "Individual social media creatives start from $40 per design. Campaign packages and monthly retainer plans are available based on volume and complexity.",
    },
    {
      question: "Do you design for both digital and print?",
      answer:
        "Yes. I design promotional materials optimized for digital platforms like Instagram, Facebook, and LinkedIn, as well as print-ready files for flyers, posters, and brochures.",
    },
    {
      question: "Can you create promotional designs for specific industries?",
      answer:
        "Yes. I have created promotional designs for SaaS, e-commerce, hospitality, retail, manufacturing, and tech startups across multiple markets.",
    },
  ],
  "design-review": [
    {
      question: "What does a design review include?",
      answer:
        "A design review includes a comprehensive audit of visual hierarchy, consistency, usability, accessibility, and brand alignment, delivered as a prioritized report with actionable improvement recommendations.",
    },
    {
      question: "How long does a design review take?",
      answer:
        "A standard design review takes 3 to 5 business days, depending on the scope of the product and number of screens or touchpoints being evaluated.",
    },
    {
      question: "Do you review websites, apps, and brand materials?",
      answer:
        "Yes. I review websites, web apps, mobile apps, dashboards, and brand collateral including logo usage, color consistency, typography, and overall visual identity.",
    },
    {
      question: "What format is the design review delivered in?",
      answer:
        "The review is delivered as a structured PDF report with annotated screenshots, prioritized findings, and step-by-step recommendations for each issue identified.",
    },
  ],
  "design-improvement": [
    {
      question:
        "What is the difference between redesign and design improvement?",
      answer:
        "A redesign is a complete visual overhaul, while design improvement focuses on targeted enhancements to specific areas like UI clarity, UX flow, visual hierarchy, or brand consistency without starting from scratch.",
    },
    {
      question: "How much does a website redesign cost?",
      answer:
        "Website redesign costs depend on scope. UI improvements start from $500, while full redesigns with new visual systems range from $1,200 to $5,000.",
    },
    {
      question: "Can you improve an existing design without rebuilding it?",
      answer:
        "Yes. I analyze your existing design, identify friction points, and apply targeted improvements to color, typography, layout, spacing, and interaction patterns to enhance usability and conversion.",
    },
    {
      question: "Will design improvement help my conversion rate?",
      answer:
        "Yes. By improving visual hierarchy, call-to-action clarity, and user flow, design improvements typically lead to measurable increases in engagement and conversion rates.",
    },
  ],
};

export const SITE_FAQS: FAQItem[] = [
  {
    question: "Who is Meet Savani?",
    answer:
      "Meet Savani is a freelance brand identity designer, UI/UX designer, and pitch deck designer working with startups, SaaS companies, agencies, and e-commerce brands worldwide. He helps founders build cohesive visual identities and conversion-focused digital experiences.",
  },
  {
    question: "What services does Meet Savani offer?",
    answer:
      "Meet Savani offers six core services: brand identity design, UI/UX design, pitch deck design, promotional design, design review and audit, and design optimization. Each service is tailored to the specific needs of the client.",
  },
  {
    question: "Does Meet Savani work with international clients?",
    answer:
      "Yes. Meet Savani works remotely with clients worldwide, across time zones, collaborating via video calls, Figma, and async communication tools to fit any client's workflow.",
  },
  {
    question: "How can I hire Meet Savani for a design project?",
    answer:
      "You can contact Meet Savani through the contact form on the website, via WhatsApp, email, or LinkedIn. He typically responds within 24 hours with a project plan and quote.",
  },
  {
    question: "What industries does Meet Savani work with?",
    answer:
      "Meet Savani works with startups, SaaS companies, agencies, e-commerce brands, and premium businesses across a range of industries worldwide.",
  },
  {
    question: "How much do design services cost?",
    answer:
      "Design service costs vary based on project scope and deliverables. Brand identity design starts from $500, UI/UX design from $600, and pitch deck design from $400. Custom quotes are provided after understanding project requirements.",
  },
  {
    question: "How long does a design project take?",
    answer:
      "Brand identity design takes 2 to 4 weeks, UI/UX design takes 2 to 6 weeks depending on scope, pitch deck design takes 1 to 2 weeks, and promotional design is typically delivered within 3 to 5 days. Timelines depend on client feedback speed and project complexity.",
  },
  {
    question: "What is the design process?",
    answer:
      "The design process follows four steps: discovery and brief to understand the business, concept and direction to explore visual approaches, design and iteration to refine the chosen direction, and handoff and support to deliver source files and guidelines.",
  },
  {
    question: "Do you provide source files and brand guidelines?",
    answer:
      "Yes. Every brand identity project includes source files in Figma or Adobe formats, exported assets in SVG and PNG, and a comprehensive brand guidelines document covering logo usage, color codes, typography rules, and spacing.",
  },
  {
    question: "What is the difference between brand identity and logo design?",
    answer:
      "A logo is a single mark that identifies your business. A brand identity is the complete visual system including the logo, color palette, typography, spacing rules, and usage guidelines. A logo answers who you are; a brand identity answers how you look everywhere consistently.",
  },
];

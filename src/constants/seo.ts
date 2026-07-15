export const SITE_CONFIG = {
  name: 'Meet Savani',
  profession: 'Graphic Designer | Brand Identity Designer | UI/UX Designer | Promotional Designer | Pitch Deck Designer',
  url: 'https://meet-savani.netlify.app',
  tagline: 'Building brands that drive results',
  description:
    'Meet Savani is a graphic designer, brand identity designer, and UI/UX designer based in Surat, Gujarat, India. Specializing in logo design, brand guidelines, website design, pitch decks, and promotional design for startups, SaaS companies, agencies, and e-commerce brands.',
  email: 'savanimeet11@gmail.com',
  phone: '+919824357565',
  whatsapp: 'https://wa.me/9824357565',
  linkedin: 'https://www.linkedin.com/in/meet-savani-30088931b/',
  location: {
    city: 'Surat',
    state: 'Gujarat',
    country: 'India',
    full: 'Surat, Gujarat, India',
  },
  keywords: [
    'graphic designer surat',
    'brand identity designer surat',
    'ui ux designer surat',
    'pitch deck designer india',
    'promotional designer india',
    'design consultant india',
    'logo designer surat',
    'website designer surat',
    'freelance graphic designer india',
    'brand identity design',
    'ui ux design',
    'pitch deck design',
    'promotional design',
    'design review',
    'design improvement',
    'meet savani designer',
    'creative designer surat gujarat',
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
    slug: 'brand-identity-design',
    title: 'Brand Identity Design',
    seoTitle: 'Brand Identity Design Services in Surat | Logo & Visual Identity',
    metaDescription:
      'Professional brand identity design services in Surat, India. Logo design, brand guidelines, typography systems, color palettes, and visual identity for startups, agencies, and premium businesses.',
    h1: 'Brand Identity Design Services in Surat, India',
    keywords: [
      'brand identity design surat',
      'logo designer surat',
      'brand guidelines',
      'visual identity design',
      'typography system design',
      'color system design',
      'brand assets design india',
    ],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    seoTitle: 'UI/UX Design Services in Surat | Website & Mobile App Design',
    metaDescription:
      'UI/UX design services in Surat, India. Website design, landing pages, dashboard design, mobile app design, wireframing, and prototyping for SaaS companies, startups, and e-commerce brands.',
    h1: 'UI/UX Design Services in Surat, India',
    keywords: [
      'ui ux designer surat',
      'website designer surat',
      'mobile app design india',
      'dashboard design',
      'landing page design',
      'wireframing and prototyping',
      'saas ui design india',
    ],
  },
  {
    slug: 'pitch-deck-design',
    title: 'Pitch Deck Design',
    seoTitle: 'Pitch Deck Design Services India | Investor & Startup Pitch Decks',
    metaDescription:
      'Professional pitch deck design services in India. Investor pitch decks, startup pitch decks, company profiles, business presentations, and sales presentations that secure funding and close deals.',
    h1: 'Pitch Deck Design Services in India',
    keywords: [
      'pitch deck designer india',
      'investor pitch deck design',
      'startup pitch deck',
      'company profile design',
      'business presentation design',
      'sales presentation design india',
    ],
  },
  {
    slug: 'promotional-design',
    title: 'Promotional Design',
    seoTitle: 'Promotional Design Services India | Social Media & Marketing Graphics',
    metaDescription:
      'Promotional design services in India. Social media creatives, product promotion graphics, advertising creatives, campaign design, marketing graphics, and print design for businesses and brands.',
    h1: 'Promotional Design Services in India',
    keywords: [
      'promotional designer india',
      'social media creatives design',
      'product promotion design',
      'advertising creatives',
      'campaign design india',
      'marketing graphics design',
      'print design india',
    ],
  },
  {
    slug: 'design-review',
    title: 'Design Review',
    seoTitle: 'Design Review & Audit Services India | UI, UX & Brand Audit',
    metaDescription:
      'Comprehensive design review and audit services. Website audit, UI audit, UX audit, brand audit, accessibility review, and actionable design feedback reports to elevate your product.',
    h1: 'Design Review and Audit Services',
    keywords: [
      'design review india',
      'website audit',
      'ui audit',
      'ux audit',
      'brand audit india',
      'accessibility review',
      'design feedback report',
    ],
  },
  {
    slug: 'design-improvement',
    title: 'Design Improvement',
    seoTitle: 'Design Improvement Services India | Website Redesign & UX Optimization',
    metaDescription:
      'Design improvement services in India. Website redesign, UI improvement, brand refresh, visual enhancement, UX optimization, and design modernization to boost conversions and user engagement.',
    h1: 'Design Improvement and Redesign Services',
    keywords: [
      'website redesign india',
      'ui improvement',
      'brand refresh design',
      'visual enhancement',
      'ux optimization india',
      'design modernization',
    ],
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const SERVICE_FAQS: Record<string, FAQItem[]> = {
  'brand-identity-design': [
    {
      question: 'What is included in brand identity design?',
      answer:
        'Brand identity design includes logo design, brand guidelines, typography system, color palette, visual identity system, and brand assets such as business cards, letterheads, and social media templates.',
    },
    {
      question: 'How much does brand identity design cost in Surat, India?',
      answer:
        'Brand identity design costs vary based on scope. A complete brand identity package including logo, color system, typography, and guidelines typically ranges from INR 15,000 to INR 75,000 depending on deliverables and brand complexity.',
    },
    {
      question: 'How long does a brand identity project take?',
      answer:
        'A complete brand identity design project typically takes 2 to 4 weeks, including discovery, concept exploration, revisions, and final brand guidelines delivery.',
    },
    {
      question: 'Do you provide brand guidelines documentation?',
      answer:
        'Yes. Every brand identity project includes a comprehensive brand guidelines document covering logo usage, color codes, typography rules, spacing, and application examples.',
    },
  ],
  'ui-ux-design': [
    {
      question: 'What does UI/UX design include?',
      answer:
        'UI/UX design includes user research, wireframing, prototyping, visual interface design, landing page design, dashboard design, and mobile app design focused on usability, engagement, and conversion.',
    },
    {
      question: 'How much does UI/UX design cost in Surat, India?',
      answer:
        'UI/UX design costs depend on project scope. Website UI design starts from INR 20,000, while full product design including dashboards or mobile apps ranges from INR 40,000 to INR 1,50,000.',
    },
    {
      question: 'Do you design mobile apps and dashboards?',
      answer:
        'Yes. I design responsive websites, SaaS dashboards, and mobile app interfaces with a focus on clean visual hierarchy, intuitive navigation, and conversion-optimized layouts.',
    },
    {
      question: 'What tools do you use for UI/UX design?',
      answer:
        'I primarily use Figma for wireframing, prototyping, and interface design, supplemented by Adobe Photoshop for visual assets and AI tools for product visualization.',
    },
  ],
  'pitch-deck-design': [
    {
      question: 'What is a pitch deck and why is it important?',
      answer:
        'A pitch deck is a visual presentation that communicates your business idea, market opportunity, traction, and ask to investors or clients. A well-designed pitch deck increases credibility and improves your chances of securing funding.',
    },
    {
      question: 'How much does pitch deck design cost in India?',
      answer:
        'Pitch deck design costs range from INR 10,000 to INR 50,000 depending on the number of slides, complexity, and whether content strategy is included.',
    },
    {
      question: 'Do you help with pitch deck content and storytelling?',
      answer:
        'Yes. Beyond visual design, I help structure the narrative flow, refine key messages, and organize information for maximum clarity and persuasion.',
    },
    {
      question: 'How many slides should a pitch deck have?',
      answer:
        'Most investor pitch decks contain 10 to 15 slides covering problem, solution, market, product, traction, business model, team, and ask. Company profiles may extend to 20 to 30 slides.',
    },
  ],
  'promotional-design': [
    {
      question: 'What types of promotional design do you create?',
      answer:
        'I create social media creatives, product promotion graphics, advertising creatives, campaign designs, marketing graphics, and print materials including flyers, posters, and brochures.',
    },
    {
      question: 'How much do promotional designs cost in India?',
      answer:
        'Individual social media creatives start from INR 1,500 per design. Campaign packages and monthly retainer plans are available based on volume and complexity.',
    },
    {
      question: 'Do you design for both digital and print?',
      answer:
        'Yes. I design promotional materials optimized for digital platforms like Instagram, Facebook, and LinkedIn, as well as print-ready files for flyers, posters, and brochures.',
    },
    {
      question: 'Can you create promotional designs for specific industries?',
      answer:
        'Yes. I have created promotional designs for restaurants, furniture brands, salons, e-commerce brands, manufacturing companies, and tech startups across India.',
    },
  ],
  'design-review': [
    {
      question: 'What does a design review include?',
      answer:
        'A design review includes a comprehensive audit of visual hierarchy, consistency, usability, accessibility, and brand alignment, delivered as a prioritized report with actionable improvement recommendations.',
    },
    {
      question: 'How long does a design review take?',
      answer:
        'A standard design review takes 3 to 5 business days, depending on the scope of the product and number of screens or touchpoints being evaluated.',
    },
    {
      question: 'Do you review websites, apps, and brand materials?',
      answer:
        'Yes. I review websites, web apps, mobile apps, dashboards, and brand collateral including logo usage, color consistency, typography, and overall visual identity.',
    },
    {
      question: 'What format is the design review delivered in?',
      answer:
        'The review is delivered as a structured PDF report with annotated screenshots, prioritized findings, and step-by-step recommendations for each issue identified.',
    },
  ],
  'design-improvement': [
    {
      question: 'What is the difference between redesign and design improvement?',
      answer:
        'A redesign is a complete visual overhaul, while design improvement focuses on targeted enhancements to specific areas like UI clarity, UX flow, visual hierarchy, or brand consistency without starting from scratch.',
    },
    {
      question: 'How much does a website redesign cost in India?',
      answer:
        'Website redesign costs depend on scope. UI improvements start from INR 15,000, while full redesigns with new visual systems range from INR 30,000 to INR 1,00,000.',
    },
    {
      question: 'Can you improve an existing design without rebuilding it?',
      answer:
        'Yes. I analyze your existing design, identify friction points, and apply targeted improvements to color, typography, layout, spacing, and interaction patterns to enhance usability and conversion.',
    },
    {
      question: 'Will design improvement help my conversion rate?',
      answer:
        'Yes. By improving visual hierarchy, call-to-action clarity, and user flow, design improvements typically lead to measurable increases in engagement and conversion rates.',
    },
  ],
};

export const SITE_FAQS: FAQItem[] = [
  {
    question: 'Who is Meet Savani?',
    answer:
      'Meet Savani is a freelance graphic designer, brand identity designer, and UI/UX designer based in Surat, Gujarat, India. He helps startups, SaaS companies, agencies, and e-commerce brands build cohesive visual identities and conversion-focused digital experiences.',
  },
  {
    question: 'What services does Meet Savani offer?',
    answer:
      'Meet Savani offers six core services: brand identity design, UI/UX design, pitch deck design, promotional design, design review and audit, and design improvement and redesign. Each service is tailored to the specific needs of the client.',
  },
  {
    question: 'Where is Meet Savani located?',
    answer:
      'Meet Savani is based in Surat, Gujarat, India. He works with clients locally in Surat and across India, as well as international clients remotely.',
  },
  {
    question: 'How can I hire Meet Savani for a design project?',
    answer:
      'You can contact Meet Savani through the contact form on the website, via WhatsApp, email, or LinkedIn. He typically responds within 24 hours with a project plan and quote.',
  },
  {
    question: 'What industries does Meet Savani work with?',
    answer:
      'Meet Savani works with startups, SaaS companies, agencies, restaurants, furniture brands, manufacturing companies, e-commerce brands, premium businesses, and local and international clients.',
  },
  {
    question: 'How much do design services cost?',
    answer:
      'Design service costs vary based on project scope and deliverables. Brand identity design starts from INR 15,000, UI/UX design from INR 20,000, and pitch deck design from INR 10,000. Custom quotes are provided after understanding project requirements.',
  },
];

import {
  SITE_CONFIG,
  SERVICES_SEO,
  SERVICE_FAQS,
  SITE_FAQS,
} from "../constants/seo";
import { projects } from "../constants/portfolio";
import { getClientStats } from "../constants/clientsReviews";
import { BLOG_ARTICLES } from "../constants/blog";
import type { FAQItem } from "../constants/seo";

const BASE_URL = SITE_CONFIG.url;

export function buildBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${BASE_URL}${item.path}`,
    })),
  };
}

export function buildServiceSchema(serviceSlug: string) {
  const service = SERVICES_SEO.find((s) => s.slug === serviceSlug);
  if (!service) return null;

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    provider: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: BASE_URL,
    },
    areaServed: {
      "@type": "Country",
      name: "India",
    },
    url: `${BASE_URL}/services`,
    serviceType: service.title,
    keywords: service.keywords.join(", "),
  };
}

export function buildAllServicesSchema() {
  return SERVICES_SEO.map((service) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.metaDescription,
    provider: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: BASE_URL,
    },
    areaServed: { "@type": "Country", name: "India" },
    url: `${BASE_URL}/services`,
    serviceType: service.title,
  }));
}

export function buildFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildSiteFAQSchema() {
  return buildFAQSchema(SITE_FAQS);
}

export function buildServiceFAQSchema(serviceSlug: string) {
  const faqs = SERVICE_FAQS[serviceSlug];
  if (!faqs) return null;
  return buildFAQSchema(faqs);
}

export function buildAllServiceFAQsSchema() {
  const allFaqs: FAQItem[] = [];
  Object.values(SERVICE_FAQS).forEach((faqs) => {
    allFaqs.push(...faqs);
  });
  return buildFAQSchema(allFaqs);
}

export function buildProjectSchema(projectId: string) {
  const project = projects.find((p) => p.id === projectId);
  if (!project) return null;

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    creator: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: BASE_URL,
    },
    dateCreated: project.datetime,
    about: project.category,
    keywords: project.technologies.join(", "),
    url: `${BASE_URL}/portfolio`,
  };
}

export function buildAllProjectsSchema() {
  const validProjects = projects.filter(
    (p) => p.category !== "Concept Work" && p.category !== "Update Soon",
  );

  return validProjects.map((project) => ({
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    creator: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: BASE_URL,
    },
    dateCreated: project.datetime,
    about: project.category,
    url: `${BASE_URL}/portfolio`,
  }));
}

export function buildReviewSchema() {
  const stats = getClientStats();
  const validClients = stats.allClients.filter((c) => c.rating > 0);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: SITE_CONFIG.name,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: stats.averageRating,
      reviewCount: stats.totalClients,
      bestRating: 5,
      worstRating: 1,
    },
    review: validClients.map((client) => ({
      "@type": "Review",
      author: { "@type": "Person", name: client.name },
      reviewRating: {
        "@type": "Rating",
        ratingValue: client.rating,
        bestRating: 5,
      },
      reviewBody: client.review,
      name: client.company,
    })),
  };
}

export function buildContactSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    name: "Contact Meet Savani",
    description:
      "Contact Meet Savani for brand identity design, React / Next.js front-end development, UI/UX design, pitch deck design, and promotional design services.",
    url: `${BASE_URL}/contact`,
    mainEntity: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      email: SITE_CONFIG.email,
      telephone: SITE_CONFIG.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE_CONFIG.location.city,
        addressRegion: SITE_CONFIG.location.state,
        addressCountry: "IN",
      },
    },
  };
}

export function buildAboutSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: "About Meet Savani",
    description:
      "Meet Savani is a brand identity and UI/UX designer and React / Next.js front-end developer based in Surat, India, working worldwide, specializing in brand identity, UI/UX, pitch decks, and front-end development.",
    url: `${BASE_URL}/about`,
    mainEntity: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      jobTitle: SITE_CONFIG.profession,
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE_CONFIG.location.city,
        addressRegion: SITE_CONFIG.location.state,
        addressCountry: "IN",
      },
    },
  };
}

export function buildProfileSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    name: `${SITE_CONFIG.name} — Brand & UI/UX Designer + React / Next.js Developer`,
    url: BASE_URL,
    mainEntity: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      jobTitle: SITE_CONFIG.profession,
      description: SITE_CONFIG.description,
      address: {
        "@type": "PostalAddress",
        addressLocality: SITE_CONFIG.location.city,
        addressRegion: SITE_CONFIG.location.state,
        addressCountry: "IN",
      },
      sameAs: [SITE_CONFIG.linkedin],
    },
  };
}

export function buildHomeSchema() {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Person",
      name: SITE_CONFIG.name,
      jobTitle: SITE_CONFIG.profession,
      description: SITE_CONFIG.description,
      url: BASE_URL,
      image: `${BASE_URL}/og-image.png`,
      email: `mailto:${SITE_CONFIG.email}`,
      telephone: SITE_CONFIG.phone,
      sameAs: [SITE_CONFIG.linkedin, SITE_CONFIG.whatsapp],
      knowsAbout: [
        "Brand Identity Design",
        "Logo Design",
        "UI/UX Design",
        "Pitch Deck Design",
        "Promotional Design",
        "Design Audit",
        "Design Optimization",
        "Figma",
        "Adobe Photoshop",
        "React Front-End Development",
        "Next.js Front-End Development",
      ],
      areaServed: "Worldwide",
      availableService: SERVICES_SEO.map((s) => ({
        "@type": "Service",
        name: s.title,
        description: s.metaDescription,
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: `${SITE_CONFIG.name} — Brand & UI/UX Designer + React / Next.js Developer`,
      url: BASE_URL,
      inLanguage: "en",
      publisher: {
        "@type": "Person",
        name: SITE_CONFIG.name,
        url: BASE_URL,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: `${BASE_URL}/portfolio?search={search_term_string}`,
        "query-input": "required name=search_term_string",
      },
    },
    buildFAQSchema(SITE_FAQS),
  ];
}

export function buildBlogSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: `${SITE_CONFIG.name} — Blog`,
    description:
      "Original articles, case studies, UI breakdowns, branding systems, and design audits based on real-world client work by Meet Savani.",
    url: `${BASE_URL}/blog`,
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      jobTitle: SITE_CONFIG.profession,
      url: BASE_URL,
    },
    publisher: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: BASE_URL,
    },
    inLanguage: "en",
  };
}

export function buildBlogPostingSchema(article: {
  slug: string;
  title: string;
  description: string;
  category: string;
  date: string;
  updated?: string;
  coverImage: string;
  author: { name: string; role: string };
  readingTime: number;
  faq: { question: string; answer: string }[];
}) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    image: article.coverImage,
    datePublished: article.date,
    dateModified: article.updated || article.date,
    author: {
      "@type": "Person",
      name: article.author.name,
      jobTitle: article.author.role,
      url: BASE_URL,
    },
    publisher: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: BASE_URL,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${BASE_URL}/blog`,
    },
    articleSection: article.category,
    inLanguage: "en",
    url: `${BASE_URL}/blog`,
  };

  if (article.faq && article.faq.length > 0) {
    schema.mainEntity = {
      "@type": "ItemList",
      itemListElement: article.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: f.answer,
        },
      })),
    };
  }

  return schema;
}

export function buildAllBlogPostingSchemas() {
  return BLOG_ARTICLES.map((a) => buildBlogPostingSchema(a));
}

export function buildTermsSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Terms of Service — Meet Savani",
    description:
      "Terms of Service for Meet Savani\u2026s freelance graphic design services, covering project scope, payment, intellectual property, revisions, timelines, liability, and termination.",
    url: `${BASE_URL}/terms`,
    inLanguage: "en",
    publisher: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: BASE_URL,
    },
    dateModified: "2025-10-17",
  };
}

export function buildPrivacySchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: "Privacy Policy — Meet Savani",
    description:
      "Privacy Policy for Meet Savani\u2019s freelance design website. Learn how personal information is collected, used, protected, and what rights you have.",
    url: `${BASE_URL}/privacy`,
    inLanguage: "en",
    publisher: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: BASE_URL,
    },
    dateModified: "2025-10-17",
  };
}

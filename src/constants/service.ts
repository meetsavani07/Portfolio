import {
  Search,
  Palette,
  Code,
  Shield,
  Rocket,
  TrendingUp,
  ArrowRight,
  Check,
  Crown,
  Sparkles,
  Star,
  // Zap,
} from 'lucide-react';

export const serviceCategories = [
  {
    id: "frontend",
    name: "Frontend Development",
    icon: Sparkles,
    description: "Beautiful, responsive websites",
    pricing: {
      basic: {
        price: 700,
        features: [
          "Responsive Design",
          "Up to 5 Pages",
          "Basic SEO",
          "Contact Form",
          "30 Days Support",
        ],
      },
      standard: {
        price: 1500,
        features: [
          "Everything in Basic",
          "Up to 15 Pages",
          "Advanced Animations",
          "Performance Optimization",
          "90 Days Support",
        ],
      },
      premium: {
        price: 2700,
        features: [
          "Everything in Standard",
          "Unlimited Pages",
          "Custom Interactions",
          "Advanced SEO",
          "6 Months Support",
        ],
      },
    },
  },
  // {
  //   id: "fullstack",
  //   name: "Full-Stack Development",
  //   icon: Zap,
  //   description: "Complete web applications",
  //   pricing: {
  //     basic: {
  //       price: 2100,
  //       features: [
  //         "Frontend + Backend",
  //         "Database Setup",
  //         "User Authentication",
  //         "Basic API",
  //         "60 Days Support",
  //       ],
  //     },
  //     standard: {
  //       price: 3900,
  //       features: [
  //         "Everything in Basic",
  //         "Advanced Features",
  //         "Payment Integration",
  //         "Admin Dashboard",
  //         "120 Days Support",
  //       ],
  //     },
  //     premium: {
  //       price: 7200,
  //       features: [
  //         "Everything in Standard",
  //         "Microservices",
  //         "Advanced Security",
  //         "Scalable Architecture",
  //         "12 Months Support",
  //       ],
  //     },
  //   },
  // },
  {
    id: "uiux",
    name: "UI/UX Design",
    icon: Crown,
    description: "User-centered design solutions",
    pricing: {
      basic: {
        price: 480,
        features: [
          "Wireframes",
          "Basic Mockups",
          "2 Design Concepts",
          "Style Guide",
          "30 Days Support",
        ],
      },
      standard: {
        price: 1080,
        features: [
          "Everything in Basic",
          "Interactive Prototypes",
          "5 Design Concepts",
          "User Testing",
          "60 Days Support",
        ],
      },
      premium: {
        price: 1920,
        features: [
          "Everything in Standard",
          "Design System",
          "Unlimited Concepts",
          "User Research",
          "90 Days Support",
        ],
      },
    },
  },
  {
    id: "branding",
    name: "Brand Design",
    icon: Star,
    description: "Complete brand identity",
    pricing: {
      basic: {
        price: 360,
        features: [
          "Logo Design",
          "Color Palette",
          "Typography",
          "Basic Guidelines",
          "30 Days Support",
        ],
      },
      standard: {
        price: 720,
        features: [
          "Everything in Basic",
          "Brand Guidelines",
          "Business Cards",
          "Social Media Kit",
          "60 Days Support",
        ],
      },
      premium: {
        price: 1320,
        features: [
          "Everything in Standard",
          "Complete Brand System",
          "Marketing Materials",
          "Brand Strategy",
          "90 Days Support",
        ],
      },
    },
  },
  {
    id: "debugging",
    name: "Code Review & Debugging",
    icon: Check,
    description: "Fix and optimize existing code",
    pricing: {
      basic: {
        price: 180,
        features: [
          "Code Review",
          "Bug Fixes",
          "Basic Optimization",
          "Documentation",
          "15 Days Support",
        ],
      },
      standard: {
        price: 360,
        features: [
          "Everything in Basic",
          "Performance Audit",
          "Security Review",
          "Refactoring",
          "30 Days Support",
        ],
      },
      premium: {
        price: 720,
        features: [
          "Everything in Standard",
          "Architecture Review",
          "Complete Optimization",
          "Team Training",
          "60 Days Support",
        ],
      },
    },
  },
  {
    id: "optimization",
    name: "Performance Optimization",
    icon: ArrowRight,
    description: "Speed up your applications",
    pricing: {
      basic: {
        price: 240,
        features: [
          "Speed Analysis",
          "Basic Optimization",
          "Image Compression",
          "Caching Setup",
          "30 Days Support",
        ],
      },
      standard: {
        price: 480,
        features: [
          "Everything in Basic",
          "Database Optimization",
          "CDN Setup",
          "Monitoring Tools",
          "60 Days Support",
        ],
      },
      premium: {
        price: 900,
        features: [
          "Everything in Standard",
          "Advanced Caching",
          "Server Optimization",
          "Ongoing Monitoring",
          "90 Days Support",
        ],
      },
    },
  },
];

export const phases = [
  {
    phase: "01",
    title: "Discovery & Strategy",
    duration: "1-2 weeks",
    description:
      "We dive deep into your business objectives, technical requirements, and user needs to create a comprehensive project roadmap.",
    activities: [
      "Stakeholder interviews and requirements gathering",
      "Technical architecture planning and feasibility analysis",
      "User research and persona development",
      "Project timeline and milestone definition",
    ],
    deliverables: [
      "Project Requirements Document",
      "Technical Architecture Blueprint",
      "User Journey Maps",
      "Development Timeline",
    ],
    icon: Search,
  },
  {
    phase: "02",
    title: "Design & Prototyping",
    duration: "2-3 weeks",
    description:
      "Creating intuitive user experiences and robust system designs that align with your business goals and user expectations.",
    activities: [
      "Wireframing and user flow design",
      "High-fidelity UI/UX design creation",
      "Interactive prototype development",
      "Design system and component library setup",
    ],
    deliverables: [
      "Interactive Prototypes",
      "Design System Documentation",
      "UI/UX Design Files",
      "Technical Specifications",
    ],
    icon: Palette,
  },
  {
    phase: "03",
    title: "Development",
    duration: "4-8 weeks",
    description:
      "Building your solution using modern technologies and best practices, with regular check-ins and iterative improvements.",
    activities: [
      "Agile development in 2-week sprints",
      "Continuous integration and automated testing",
      "Regular client demos and feedback incorporation",
      "Third-party service integration and API development",
    ],
    deliverables: [
      "Working Software Increments",
      "Automated Test Suite",
      "API Documentation",
      "Integration Reports",
    ],
    icon: Code,
  },
  {
    phase: "04",
    title: "Testing & Assurance",
    duration: "1-2 weeks",
    description:
      "Comprehensive testing across all devices and scenarios to ensure your application performs flawlessly in production.",
    activities: [
      "Automated and manual testing execution",
      "Performance optimization and load testing",
      "Security vulnerability assessment",
      "Cross-browser and device compatibility testing",
    ],
    deliverables: [
      "Test Reports and Coverage Analysis",
      "Performance Optimization Report",
      "Security Assessment Results",
      "Bug Fixes and Improvements",
    ],
    icon: Shield,
  },
  {
    phase: "05",
    title: "Deployment & Launch",
    duration: "1 week",
    description:
      "Seamless deployment to production with monitoring, documentation, and team training for a successful launch.",
    activities: [
      "Production environment setup and configuration",
      "Deployment automation and rollback procedures",
      "Monitoring and alerting system implementation",
      "Team training and knowledge transfer",
    ],
    deliverables: [
      "Live Production Application",
      "Deployment Documentation",
      "Monitoring Dashboard",
      "Training Materials",
    ],
    icon: Rocket,
  },
  {
    phase: "06",
    title: "Support & Evolution",
    duration: "Ongoing",
    description:
      "Continuous support, monitoring, and iterative improvements to ensure your application continues to deliver value.",
    activities: [
      "24/7 monitoring and incident response",
      "Regular performance reviews and optimizations",
      "Feature enhancements and updates",
      "Strategic technology roadmap planning",
    ],
    deliverables: [
      "Monthly Performance Reports",
      "Feature Enhancement Roadmap",
      "Support Documentation",
      "Technology Evolution Plan",
    ],
    icon: TrendingUp,
  },
];

export const tierInfo = {
  basic: {
    name: "Basic",
    color: "bg-bg text-main font-merriweather",
    description: "Essential features for getting started",
  },
  standard: {
    name: "Standard",
    color: "bg-bg text-main font-merriweather",
    description: "Perfect balance of features and value",
  },
  premium: {
    name: "Premium",
    color: "bg-bg text-main font-merriweather",
    description: "Advanced features for complex projects",
  },
};

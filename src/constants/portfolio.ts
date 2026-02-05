import CoffeaBrandng from "../assets/Gallery/COFFEA Branding Benner.png";
import CoffeaLogo from "../assets/Gallery/COFFEA Logos.png";
import CoffeaBrandngA from "../assets/Gallery/COFFEA Brand Elements.png";
import CoffeaBrandngB from "../assets/Gallery/COFFEA Brand Identity Palette.png";
import StreetFeastfoodtruck from "../assets/Gallery/Street Feast food truck.png";
import SnipHair from "../assets/Gallery/Snip_Hair  hair salon.png";
import Drapora from "../assets/Gallery/Drapora.jpg";
import AceAutomation from "../assets/Gallery/Ace Automation.png";
import MEDICARE from "../assets/Gallery/Medicare.png";
import PitchDeckDesign from "../assets/Gallery/Pitch Deck.jpeg";
import Gleamy from "../assets/Gallery/Gleamy.png";
// import BeautyMakeup from "../assets/Gallery/Beauty-Makeup.jpg";
// import BeautyMakeupA from "../assets/Gallery/Beauty-Makeup-1.jpg";
// import none from '../assets/Gallery/none.png';

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
  gallery?: string[];
  technologies: string[];
  description: string;
  client: string;
  service: string;
  introduction?: string;
  problem?: string[];
  solution?: string;
}

export const projects: Project[] = [
  {
    id: "CoffeA-Branding",
    title: "CoffeA Branding",
    category: "Branding",
    image: CoffeaBrandng,
    gallery: [CoffeaLogo, CoffeaBrandngA, CoffeaBrandngB],
    description:
      "COFFEA is a premium coffee brand designed to communicate craftsmanship, warmth, and elegance through a refined visual identity and consistent brand system.",
    technologies: ["Figma", "Adobe Photoshop"],
    client: "CoffeA — Coffee Shop",
    service: "Branding & Visual Identity",
    introduction:
      "The COFFEA branding project focuses on creating a high-end artisan coffee identity that reflects quality, tradition, and sophistication. The visual language draws inspiration from classic café culture, using warm coffee tones, elegant typography, and ornamental details to establish a premium feel. The brand system was designed to work seamlessly across brochures, packaging, business cards, menus, signage, and digital assets, ensuring consistency and strong brand recognition. Every element—from the logo badge to the packaging mockups—reinforces COFFEA’s positioning as a refined coffee experience rather than a casual takeaway brand.",
    problem: [
      "The challenge was to develop a cohesive brand identity for COFFEA that would differentiate it in a crowded market of coffee shops. The brand needed to convey a sense of artisanal quality and tradition while appealing to discerning coffee enthusiasts. Additionally, the visual identity had to be versatile enough to maintain consistency across various applications, from packaging to digital media.",
      "Key considerations included selecting a color palette that evoked warmth and sophistication, choosing typography that balanced elegance with readability, and incorporating design elements that reflected the craftsmanship behind COFFEA's coffee offerings.",
    ],
    solution:
      "By utilizing a warm color palette inspired by coffee tones, elegant serif typography, and intricate ornamental details, we created a cohesive visual identity that communicated craftsmanship and tradition. The brand system was designed to be versatile, ensuring consistency across various touchpoints such as packaging, signage, and digital media, ultimately establishing COFFEA as a premium coffee brand.",
  },
  {
    id: "Street-Feast-food-truck",
    title: "Street Feast Food truck",
    category: "Social Media Design",
    image: StreetFeastfoodtruck,
    technologies: ["Canva"],
    description:
      "Street Feast is a bold street food brand known for quick, flavorful meals served from a vibrant food truck. This project focuses on creating a high-impact social media poster to announce a new opening, using bright colors, strong typography, and playful illustration to instantly grab attention and communicate essential event details clearly.",
    client: "Street Feast",
    service: "Social Media Design",
    introduction:
      "Street Feast is a lively street food brand that brings fast, flavorful meals directly to the streets through a visually distinctive food truck. The objective of this project was to design a promotional social media poster for a new opening event that would immediately stand out in crowded digital feeds. By using a bold green and yellow color palette, strong typography, and a playful food-truck illustration, the design creates instant visual impact while clearly presenting the event date, time, and location. The result is an engaging, mobile-friendly poster that reflects the energetic spirit of street food culture and encourages audience turnout.",
  },
  {
    id: "Snip-Hair-salon",
    title: "Snip Hair salon",
    category: "Social Media Design",
    image: SnipHair,
    technologies: ["Canva"],
    description:
      "Snip Hair is a contemporary hair salon focused on delivering expert styling and premium beauty services. This project showcases a promotional social media poster designed to attract new clients and drive bookings through a clean, elegant visual approach.",
    client: "Snip Hair Salon",
    service: "Social Media Design",
    introduction:
      "Snip Hair is a professional hair salon offering high-quality haircuts, coloring, blow-dry, and makeup extension services. The goal of this project was to design a promotional social media poster that communicates luxury and trust while highlighting a limited-time discount. Using soft neutral tones, lifestyle imagery, and structured typography, the design balances elegance with clarity, ensuring strong visual impact and clear service communication.",
  },
  {
    id: "Drapora",
    title: "Drapora",
    category: "UI/UX Design",
    image: Drapora,
    technologies: ["Figma"],
    description: "",
    client: "Drapora",
    service: "UI/UX Design",
    introduction: "",
  },

  {
    id: "Ace Automation",
    title: "Ace Automation",
    category: "UI/UX Design",
    image: AceAutomation,
    technologies: [""],
    description: "",
    client: "",
    service: "",
    introduction: "",
  },
  {
    id: "MEDICARE",
    title: "MEDICARE",
    category: "UI/UX Design",
    image: MEDICARE,
    technologies: [""],
    description: "",
    client: "",
    service: "",
    introduction: "",
  },
  {
    id: "Pitch Deck Design",
    title: "Pitch Deck Design",
    category: "Pitch Deck Design",
    image: PitchDeckDesign,
    technologies: [""],
    description: "",
    client: "",
    service: "",
    introduction: "",
  },
  {
    id: "Gleamy",
    title: "Gleamy",
    category: "UI/UX Design",
    image: Gleamy,
    technologies: [""],
    description: "",
    client: "",
    service: "",
    introduction: "",
  },

  // Self Project
  // {
  //   id: "BeautyMakeup",
  //   title: "Beauty Makeup Post",
  //   category: "Social Media Design",
  //   image: BeautyMakeup,
  //   technologies: [""],
  //   description: "",
  //   client: "",
  //   service: "",
  //   introduction: "",
  // },
  // {
  //   id: "BeautyMakeup",
  //   title: "Beauty Makeup Post",
  //   category: "Social Media Design",
  //   image: BeautyMakeupA,
  //   technologies: [""],
  //   description: "",
  //   client: "",
  //   service: "",
  //   introduction: "",
  // },

  // {
  //   id: "",
  //   title: "",
  //   category: "",
  //   image: none,
  //   technologies: [],
  //   description: "",
  //   client: "",
  //   service: "",
  //   introduction: ""
  // },
];

// Helper functions to get project statistics
export const getProjectCount = () => {
  const totalProjects = projects.length;

  // Get unique technologies
  const allTechnologies = projects.flatMap((p) => p.technologies);
  const uniqueTechnologies = [...new Set(allTechnologies)];

  // Get unique categories
  const categories = [...new Set(projects.map((p) => p.category))];

  return {
    totalProjects,
    technologiesCount: uniqueTechnologies.length,
    categoriesCount: categories.length,
    technologies: uniqueTechnologies,
    categories,
    projects,
  };
};

// Get projects by category
export const getProjectsByCategory = (category: string) => {
  return projects.filter((p) => p.category === category);
};

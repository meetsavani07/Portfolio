import CoffeaBrandng from "../assets/Gallery/COFFEA Branding Benner.png";
import CoffeaBrandngLogo from "../assets/Gallery/COFFEA Logo.png";
import CoffeaBrandngA from "../assets/Gallery/COFFEA Packaging Design.png";
import CoffeaBrandngB from "../assets/Gallery/COFFEA Brand Guidelines.png";
import StreetFeastfoodtruck from "../assets/Gallery/Street Feast food truck.png";
import SnipHair from "../assets/Gallery/Snip_Hair  hair salon.png";
import omGrosryStoreLogo from "../assets/Gallery/Om-Logo.jpeg";
import AceAutomation from "../assets/Gallery/Ace Automation-Photoroom.png";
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
  image: string; // cover / thumbnail (keep this)
  gallery?: string[]; // 👈 NEW (section images)
  technologies: string[];
  description: string;
  client: string;
  service: string;
  clientNeed: string;
  clientNeed1?: string;
}

export const projects: Project[] = [
  {
    id: "CoffeA-Branding",
    title: "CoffeA Branding",
    category: "Branding",
    image: CoffeaBrandng,
    gallery: [CoffeaBrandngLogo, CoffeaBrandngA, CoffeaBrandngB],
    description:
      "A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart. I am alone, and feel the charm of existence in this spot, which was created for the bliss of souls like mine. I am so happy, my dear friend, so absorbed in the exquisite sense of mere",
    technologies: ["Figma", "Affinity"],
    client: "CoffeA — Coffee Shop",
    service: "Branding & Visual Identity",
    clientNeed: "A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart. I am alone, and feel the charm of existence in this spot, which was created for the bliss of souls like mine. I am so happy, my dear friend, so absorbed in the exquisite sense of mere",
    clientNeed1: "A wonderful serenity has taken possession of my entire soul, like these sweet mornings of spring which I enjoy with my whole heart. I am alone, and feel the charm of existence in this spot, which was created for the bliss of souls like mine. I am so happy, my dear friend, so absorbed in the exquisite sense of mere",
  },
  {
    id: "Street-Feast-food-truck",
    title: "Street Feast Food truck",
    category: "Print Design",
    image: StreetFeastfoodtruck,
    technologies: [""],
    description: "",
    client: "",
    service: "",
    clientNeed: "",
  },
  {
    id: "Snip-Hair-hair-salon",
    title: "Snip Hair hair salon",
    category: "Print Design",
    image: SnipHair,
    technologies: [""],
    description: "",
    client: "",
    service: "",
    clientNeed: "",
  },
  {
    id: "OM Grosry Store Logo",
    title: "OM Grosry Store Logo",
    category: "Logos",
    image: omGrosryStoreLogo,
    technologies: [""],
    description: "",
    client: "",
    service: "",
    clientNeed: "",
  },

  {
    id: "Ace Automation",
    title: "Ace Automation",
    category: "Logos",
    image: AceAutomation,
    technologies: [""],
    description: "",
    client: "",
    service: "",
    clientNeed: "",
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
    clientNeed: "",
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
    clientNeed: "",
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
    clientNeed: "",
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
  //   clientNeed: "",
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
  //   clientNeed: "",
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
  //   clientNeed: ""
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

import CoffeaBrandng from "../assets/Gallery/CoffeA-Branding.png";
import StreetFeastfoodtruck from "../assets/Gallery/Street Feast food truck.png";
import SnipHair from "../assets/Gallery/Snip_Hair  hair salon.png";
import omGrosryStoreLogo from "../assets/Gallery/Om-Logo.jpeg";
import AceAutomation from "../assets/Gallery/Ace Automation-Photoroom.png";
import MEDICARE from "../assets/Gallery/Medicare.png";
import PitchDeckDesign from "../assets/Gallery/Pitch Deck.jpeg";
import Gleamy from "../assets/Gallery/Gleamy.png";

import BeautyMakeup from "../assets/Gallery/Beauty-Makeup.jpg";
import BeautyMakeup1 from "../assets/Gallery/Beauty-Makeup-1.jpg";
// import none from '../assets/Gallery/none.png';

export interface Project {
  id: string;
  title: string;
  category: string;
  image: string;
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
    description:
      "A personal brand-focused portfolio designed to present my work, style, and creative direction with clarity and impact. This project focused on building a strong personal brand through clean typography, dark premium aesthetics, and structured content. The goal was to create a professional digital presence that communicates credibility, creativity, and attention to detail.",
    technologies: ["Figma", "Affinity"],
    client: "CoffeA — Coffee Shop",
    service: "Branding & Visual Identity",
    clientNeed: "CoffeA is a specialty coffee shop focused on delivering a premium café experience rooted in warmth, comfort, and quality. The client required a cohesive visual identity system that could be applied consistently across in-store branding, menus, packaging, and customer touchpoints.",
    clientNeed1:
      "The challenge was to design a brand that feels inviting and trustworthy, while standing out in a competitive café market filled with generic visuals and short-lived trends.",
  },
  {
    id: "Street-Feast-food-truck",
    title: "Street Feast Food truck",
    category: "Print Design",
    image: StreetFeastfoodtruck,
    technologies: ["Cavna"],
    description:
      "The Simple To-Do App is a lightweight, user-friendly task management tool designed to help users stay organized and productive.The Simple To-Do App is a lightweight, user-friendly task management tool designed to help users stay organized and productive.",
    client: "",
    service: "",
    clientNeed: "",
  },
  {
    id: "Snip-Hair-hair-salon",
    title: "Snip Hair hair salon",
    category: "Print Design",
    image: SnipHair,
    technologies: ["Figma"],
    description:
      "A weather app with a clean UI, smooth interactions, and user-centered design for real-time forecasts.ClimaCast is designed with a focus on simplicity and usability. The app provides real-time weather updates in a visually engaging way, using intuitive navigation and minimalistic design principles. Every element, from the icons to the animations, was carefully crafted to enhance the user experience and deliver accurate weather data seamlessly.",
    client: "",
    service: "",
    clientNeed: "",
  },
  {
    id: "OM Grosry Store Logo",
    title: "OM Grosry Store Logo",
    category: "Logos",
    image: omGrosryStoreLogo,
    technologies: ["Vite.js", "framer-motion"],
    description:
      "An e-commerce platform for grocery shopping with a modern UI, smooth animations, and an intuitive shopping experience.Fresh Mart is a modern e-commerce platform designed specifically for grocery shopping. It features a clean, intuitive interface that makes online grocery shopping as easy as visiting a physical store.",
    client: "",
    service: "",
    clientNeed: "",
  },

  {
    id: "Ace Automation",
    title: "Ace Automation",
    category: "Logos",
    image: AceAutomation,
    technologies: ["Canav"],
    description:
      "A comprehensive hospital management system with patient records, appointment scheduling, and medical staff management features. HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.",
    client: "",
    service: "",
    clientNeed: "",
  },
  {
    id: "MEDICARE",
    title: "MEDICARE",
    category: "UI/UX Design",
    image: MEDICARE,
    technologies: ["Node JS", "Express", "MongoDB"],
    description:
      "A comprehensive hospital management system with patient records, appointment scheduling, and medical staff management features. HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.HMS Medicare is a comprehensive hospital management system designed to streamline healthcare operations. The system provides an intuitive interface for managing patient records, scheduling appointments, and coordinating medical staff activities.",
    client: "",
    service: "",
    clientNeed: "",
  },
  {
    id: "Pitch Deck Design",
    title: "Pitch Deck Design",
    category: "Pitch Deck Design",
    image: PitchDeckDesign,
    technologies: ["OpenAI", "Botpress"],
    description:
      "An AI-powered chatbot platform that enables businesses to create intelligent virtual assistants for customer support and engagement.AI Agents is an advanced chatbot platform that leverages artificial intelligence to create intelligent virtual assistants. These AI agents can handle customer inquiries, provide support, and engage users in natural conversations, enhancing the overall customer experience.",
    client: "",
    service: "",
    clientNeed: "",
  },
  {
    id: "Gleamy",
    title: "Gleamy",
    category: "UI/UX Design",
    image: Gleamy,
    technologies: ["@reactflow/node-resizer", "Prisma", "y-websocket"],
    description:
      "A collaborative mind mapping tool that allows users to create, share, and edit mind maps in real-time.Mind Map Creator is an innovative collaborative tool that enables users to visualize their thoughts and ideas through interactive mind maps. Built with real-time collaboration features, it allows multiple users to work together seamlessly.",
    client: "",
    service: "",
    clientNeed: "",
  },

  // Self Project
  {
    id: "BeautyMakeup",
    title: "Beauty Makeup Post",
    category: "Social Media Design",
    image: BeautyMakeup,
    technologies: ["React.js", "Prisma", "zustand", "react-leaflet"],
    description:
      "A global news aggregator with interactive maps showing news coverage and events from around the world.World Watch is a comprehensive news aggregation platform that combines global news coverage with interactive geographical visualization. Users can explore news from different regions through an intuitive map interface.",
    client: "",
    service: "",
    clientNeed: "",
  },
  {
    id: "BeautyMakeup",
    title: "Beauty Makeup Post",
    category: "Social Media Design",
    image: BeautyMakeup1,
    technologies: ["React.js", "Prisma", "zustand", "react-leaflet"],
    description:
      "A global news aggregator with interactive maps showing news coverage and events from around the world.World Watch is a comprehensive news aggregation platform that combines global news coverage with interactive geographical visualization. Users can explore news from different regions through an intuitive map interface.",
    client: "",
    service: "",
    clientNeed: "",
  },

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

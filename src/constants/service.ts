import image1 from "../assets/Gallery/Client/Street Feast food truck.png";
import image2 from "../assets/Gallery/TableLight/Table Light.png";
import image3 from "../assets/Gallery/Client/Snip_Hair salon.png";
import image4 from "../assets/Gallery/Client/Applis Sandaliz.png";
import image5 from "../assets/Gallery/COFFEA/Coffee Poster.jpg";
import image6 from "../assets/Gallery/Client/Avira Furniture.png";
import image7 from "../assets/Gallery/Client/Reusable Cup.png";
import image8 from "../assets/Gallery/Client/Flight Ticket Booking Services Instagram Post.png";
import image9 from "../assets/Gallery/Client/Mobile House.png";
import {
  Fingerprint,
  LayoutDashboard,
  Monitor,
  Share2,
  Megaphone,
  Presentation,
  PenTool,
  FileText,
  Layout,
  Palette,
  Framer,
  Figma,
  DraftingCompass,
  SplinePointer,
  Zap,
  Lightbulb,
} from "lucide-react";

import { projects } from "../constants/portfolio";

export const marqueeItems1 = [
  { name: "Brand Identity Design", icon: Fingerprint },
  { name: "UI/UX Design", icon: LayoutDashboard },
  { name: "Website Design", icon: Monitor },
  { name: "Social Media Design", icon: Share2 },
  { name: "Marketing & Campaign Design", icon: Megaphone },
  { name: "Presentation & Pitch Decks", icon: Presentation },
  { name: "Logo Design", icon: PenTool },
  { name: "Posters & Flyers", icon: FileText },
];

export const marqueeItems2 = [
  { name: "Website Design", icon: Layout },
  { name: "Graphic Design", icon: Palette },
  { name: "Framer Design", icon: Framer },
  { name: "Figma Design", icon: Figma },
  { name: "Landing Page", icon: Layout },
  { name: "Logo Design", icon: DraftingCompass },
  { name: "Campaign", icon: SplinePointer },
  { name: "Branding", icon: Zap },
  { name: "Posters", icon: FileText },
  { name: "Flyer", icon: Lightbulb },
];

export const auditMetrics = [
  { label: "Visual Consistency", pct: 85 },
  { label: "Usability", pct: 82 },
  { label: "Brand Alignment", pct: 90 },
  { label: "Performance", pct: 88 },
];

export const beforeMetrics: [string, number, string][] = [
  ["Navigation", 42, "#ef4444"],
  ["CTA Clarity", 38, "#f97316"],
  ["Visual Flow", 51, "#eab308"],
  ["Conversion", 29, "#ef4444"],
];

export const afterMetrics: [string, number, string][] = [
  ["Navigation", 91, "#22c55e"],
  ["CTA Clarity", 87, "#22c55e"],
  ["Visual Flow", 94, "#22c55e"],
  ["Conversion", 83, "#22c55e"],
];

export const projectCount = projects.filter(
  (p) => p.category !== "Concept Work",
).length;

export const statsGrid = [
  {
    num: `${projectCount}+`,
    label: "Projects Shipped",
  },
  { num: "5.0", label: "Rating" },
  { num: "24h", label: "Response" },
  { num: "3×", label: "Revisions" },
];

export const marqueeImages = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
];

import SnipHair from "../assets/Gallery/Promotional/Snip_Hair salon.png";
import AviraFurniture from "../assets/Gallery/Promotional/Avira Furniture.png";
import MobileHouse from "../assets/Gallery/Promotional/Mobile House.png";
import StreetFeastfoodtruck from "../assets/Gallery/Promotional/Street Feast food truck.png";
import CoffeaBrandng from "../assets/Gallery/COFFEA/Banner.png";
import CoffeaLogo from "../assets/Gallery/COFFEA/COFFEA Logos.png";
import CoffeaA from "../assets/Gallery/COFFEA/COFFEA Brand Elements.png";
import CoffeaB from "../assets/Gallery/COFFEA/COFFEA Brand Identity Palette.png";
import ApplisSandaliz from "../assets/Gallery/Promotional/Applis Sandaliz.png";
import TableLight from "../assets/Gallery/TableLight/Table Light.png";
import AceAutomation from "../assets/Gallery/Ace Automation/Ace Automation.png";
import AceAutomation2 from "../assets/Gallery/Ace Automation/Ace-Automation-2.png";
import AceAutomation3 from "../assets/Gallery/Ace Automation/Ace-Automation-3.png";
import PitchDeckDesign from "../assets/Gallery/Vanshi Infotech/Vanshi Infotech Pitch Deck.jpeg";
import Liceriaco from "../assets/Gallery/Promotional/Liceria&co.png";
import TableLight2 from "../assets/Gallery/TableLight/Table Light Signature Collection Lineup.png";
import PatelTradersUGC1 from "../assets/Gallery/Patel traders/UGC1.png";
import PatelTradersUGC2 from "../assets/Gallery/Patel traders/UGC2.png";
import PatelTradersUGC3 from "../assets/Gallery/Patel traders/UGC3.png";
import PatelTradersUGC4 from "../assets/Gallery/Patel traders/UGC4.png";
import PatelTradersUGC5 from "../assets/Gallery/Patel traders/UGC5.png";
import MahadevsawmillA from "../assets/Gallery/Mahadev Sawmill/Wood Chair.png";
import TableLight3 from "../assets/Gallery/TableLight/Table Light Bedroom Mood.png";
import TableLight4 from "../assets/Gallery/TableLight/Table Light Living Room Lifestyle.png";
import TableLight5 from "../assets/Gallery/TableLight/Table Light Luxury Dining Campaign.png";

// Concept Work
import work1 from "../assets/Gallery/Concept Work/UIUX/Clothcart.jpg";
import work2 from "../assets/Gallery/Concept Work/Promotional/Product poster design.jpg";
import work4 from "../assets/Gallery/Concept Work/Branding/FJALL/FJALL2.png";
import work5 from "../assets/Gallery/Concept Work/Promotional/Glow.jpg";
import work6 from "../assets/Gallery/Concept Work/Promotional/Puruty.png";
import work7 from "../assets/Gallery/Concept Work/UIUX/Medicare.png";

// Update Soon
// import UpdateSoon from "../assets/Gallery/Update Soon.png"

export interface Project {
  id: string;
  title: string;
  category: string;
  client: string;
  service: string;
  datetime: string;
  image: string;
  gallery?: string[];
  technologies: string[];
  description: string;
  introduction: string;
  introduction2?: string;
  problem?: string;
  problem2?: string;
  solution?: string;
  solution2?: string;
}

export const projects: Project[] = [
  {
    id: "Table Light",
    title: "Table Light Campaign",
    category: "Promotional Design",
    client: "Table Light",
    service: "Promotional Design",
    datetime: "27-07-2026",
    image: TableLight3,
    gallery: [TableLight3, TableLight4, TableLight5],
    technologies: ["ChatGPT", "Canva"],
    description:
      "Table Light is a scented candle brand that wants to create memorable moments for the customer through beautifully crafted fragrances and atmospheres. The project introduces Signature Collection candles through lifestyle imagery portraying them in different rooms in people’s homes.",
    introduction:
      "The purpose of the project was to develop a visual concept that would communicate not only the tangible aspect of the product but highlight how Table Light could be incorporated in a buyer's lifestyle. Every image was meticulously composed using warm natural lighting, neutral settings, stylish yet understated interiors and subtle lifestyle accents to create a signature look that would present the product in multiple contexts.",
    problem:
      "The task was to visually interpret a particular mood and the feeling of using a specific product — a scented candle. The campaign had to make the product desirable in different environments (dining room, bedroom, living room) and use the same visual language in various ways.",
    solution:
      "The solution was to create a lifestyle-driven visual campaign that places Table Light naturally within carefully styled interiors. Warm sunlight, earthy materials, soft textiles, natural décor, and minimal compositions were used to reinforce the brand’s calming character, while consistent typography, product placement, and color tones connected every visual into one cohesive campaign.",
  },
  {
    id: "Mahadev Saw Mill",
    title: "Mahadev Saw Mill",
    category: "Promotional Design",
    client: "Mahadev Saw Mill",
    service: "Promotional Design",
    datetime: "09-07-2026",
    image: MahadevsawmillA,
    technologies: ["ChatGPT"],
    description:
      "A social media promotional design for Mahadev Saw Mill, showcasing their handcrafted wooden chair collection in a warm interior setting.",
    introduction:
      "This campaign was designed to present Mahadev Saw Mill's wooden chair collection in a way that feels premium. The design uses a warm interior setting, clean typography, and a simple layout to draw attention to the woodwork. It's built as a social media post that attracts customers while reinforcing the brand's focus on quality.",
  },
  {
    id: "Table Light",
    title: "Table Light Signature Collection",
    category: "Promotional Design",
    client: "Table Light",
    service: "Promotional Design",
    datetime: "12-07-2026",
    image: TableLight2,
    technologies: ["ChatGPT", "Canva"],
    description:
      "A designer visual system and product packaging for a signature collection of candles created with the use of subtle typography, neutral earthy color palettes, and botanical pattern elements that define the key attributes of each candle’s scent.",
    introduction:
      "The Table Light is a collection of candles with different scents. For this project, I had to develop a concept that would bring all scents together and at the same time give each candle its individuality.",

    introduction2:
      "I came up with the idea to use warm neutral colors, elegant typography, line drawing, and styling to create a harmonious whole that would appeal to all scents.",
  },
  {
    id: "Patel Traders",
    title: "Patel Traders",
    category: "Promotional Design",
    client: "Patel Traders",
    service: "Promotional Design",
    datetime: "25-05-2026",
    image: PatelTradersUGC1,
    gallery: [
      PatelTradersUGC1,
      PatelTradersUGC2,
      PatelTradersUGC3,
      PatelTradersUGC4,
      PatelTradersUGC5,
    ],
    technologies: ["lovart"],
    description:
      "A UGC-style fashion campaign for a women's clothing collection, shot in everyday locations like cafes, city streets, and home interiors. The photos use natural poses and multiple outfit variations to make the products feel relatable.",
    introduction:
      "The project focused on creating fashion visuals that show how customers actually wear the products in their daily lives. Instead of studio photography, the creative direction used lifestyle environments: cafes, city streets, home interiors, and a Pilates-style fitness studio. This helps the audience picture themselves wearing the same pieces in different parts of their routine, which makes the content feel more personal.",
    introduction2:
      "The outfits are shown from different angles and in different settings, which gives the campaign variety while keeping the clothing as the main focus. The neutral tones of several locations complement the apparel, while the outdoor shots add a more urban feel. The result is a set of visuals that works across social media posts, Reels, paid ads, and product campaigns.",
    problem:
      "The main challenge was making fashion promotional content feel authentic rather than like traditional advertising. Polished product photography can create distance between the product and the customer, especially for everyday fashion where buyers want to see how an outfit looks in real life.",
    problem2:
      "The campaign also needed to show versatility. One outfit in one setting would not demonstrate how the collection fits into different lifestyles. The content needed enough variation in locations, styling, and poses while keeping a consistent look across the campaign.",
    solution:
      "The campaign was built around a UGC-first approach, using lifestyle scenarios that show the clothing in use. Different environments were chosen to represent different moments: grabbing coffee, walking through the city, relaxing at home, or attending a fitness session. This gives the audience a clearer picture of the clothing than they'd get from seeing it on a model alone.",
    solution2:
      "The visual direction relied on natural poses, realistic environments, varied outfits, and a consistent neutral color palette. Instead of heavy graphic elements, the photography and clothing carry the message. This creates content that feels organic in a social media feed but is still strong enough for promotional use. The visuals can be adapted into UGC ads, organic social posts, product promotions, and lifestyle campaigns.",
  },
  {
    id: "Liceria&co",
    title: "Liceria&co",
    category: "Promotional Design",
    client: "Liceria&co",
    service: "Promotional Design",
    datetime: "17-03-2026",
    image: Liceriaco,
    technologies: ["Canva"],
    description:
      "A social media campaign for Liceria & Co. featuring a new ring collection. The design uses jewelry photography on a soft neutral background, with a handwritten headline and a clear Shop Now button.",
    introduction:
      "The objective was to create a social media promotional design for Liceria & Co. to showcase their new jewelry arrival. The design was built around the featured rings, using a soft neutral background that complements the warm gold and rose-gold tones. The spacious composition gives the jewelry room to stand out, which is what you would expect from a luxury jewelry brand.",
    introduction2:
      "The visual direction pairs elegant typography with a clear call-to-action. The handwritten 'New Arrival' headline adds a fashion-focused character, while the bold 'Shop Now' button tells the viewer what to do next. Minimal geometric line patterns around the edges frame the composition and give it a contemporary touch. The design makes the new collection feel exclusive and modern, while encouraging viewers to shop.",
    problem: "",
    solution: "",
  },
  {
    id: "Vanshi-Infotech-Pitch-Deck",
    title: "Vanshi Infotech: Deck Design Process",
    category: "Pitch Deck Design",
    client: "Vanshi Infotech",
    service: "Pitch Deck Design",
    datetime: "10-03-2026",
    image: PitchDeckDesign,
    technologies: ["Figma"],
    description:
      "A behind-the-scenes look at the Figma workspace used to design Vanshi Infotech's pitch deck. The working canvas shows slide layouts, typography systems, and component structure in progress, alongside the studio's photography services and portfolio.",
    introduction:
      "This view captures the working canvas behind the Vanshi Infotech presentation, showing how the slide system, layout grid, and visual language were structured before final export. The deck uses a clean layout, bold typography, and strong imagery to highlight the studio's photography services, portfolio projects, and brand values. The dark, minimal aesthetic keeps the focus on the photography. The final result is a structured presentation that shows the studio's work and builds credibility with potential clients.",
  },
  {
    id: "Ace Automation",
    title: "Ace Automation",
    category: "UI/UX Design",
    client: "Ace Automation",
    service: "UI/UX Design",
    datetime: "18-02-2026",
    image: AceAutomation,
    gallery: [AceAutomation, AceAutomation2, AceAutomation3],
    technologies: ["Figma"],
    description:
      "Ace Automation is an industrial automation company that provides automation solutions for manufacturing and industrial operations, with a focus on productivity and operational performance.",
    introduction:
      "The goal was to design a website that showcases Ace Automation's services, technical capabilities, and industry experience. The site has a clean interface, straightforward navigation, and responsive layouts that work across devices.",
    problem:
      "Ace Automation needed a digital presence to communicate its automation solutions and expertise. The challenge was presenting complex technical services in a clear way while building trust with potential clients.",
    solution:
      "The website was designed with a structured layout, clear content hierarchy, and user-focused navigation. It highlights the company's services, expertise, and achievements, and makes information easy to find. The result is a site that makes it easier for potential clients to understand what Ace Automation does and reach out.",
  },
  {
    id: "TableLight",
    title: "Table Light",
    category: "Promotional Design",
    client: "Table Light",
    service: "Promotional Design",
    datetime: "22-01-2026",
    image: TableLight,
    technologies: ["ChatGPT", "Canva"],
    description:
      "Table Light is a handcrafted soy candle brand. This project is a minimal promotional design that uses soft neutral tones, lavender and wood textures, and clean typography to present the product.",
    introduction:
      "The promotional design for Table Light was created to feel simple and warm. It uses soft neutral tones, natural elements like lavender and wood textures, and clean typography to communicate relaxation. The minimal layout keeps the product as the focal point and reinforces the brand's positioning as a natural home decor product.",
    introduction2:
      "The refined serif typography and careful spacing give the design a clean look that works for both digital marketing and print. The design positions Table Light as a natural home decor product that fits into modern living spaces.",
  },
  {
    id: "Applis-Sandaliz",
    title: "Applis Sandaliz",
    category: "Promotional Design",
    client: "Applis Sandaliz",
    service: "Promotional Design",
    datetime: "28-11-2025",
    image: ApplisSandaliz,
    technologies: ["ChatGPT", "Canva"],
    description:
      "Applis Sandaliz is a skincare brand using plant-based ingredients. This promotional design uses warm tones and botanical imagery to highlight the natural ingredients.",
    introduction:
      "Applis Sandaliz is a natural skincare product made with plant-based ingredients including Aloe Vera, Chamomile, and Jojoba. The objective was to create a promotional design that communicates purity and sustainability. Using earthy tones, botanical imagery, and a minimal composition, the design highlights the brand's use of natural ingredients and its focus on skin health.",
  },
  {
    id: "CoffeA-Branding",
    title: "CoffeA Branding",
    category: "Branding",
    client: "CoffeA Coffee Shop",
    service: "Branding & Visual Identity",
    datetime: "15-10-2025",
    image: CoffeaBrandng,
    gallery: [CoffeaBrandng, CoffeaLogo, CoffeaA, CoffeaB],
    technologies: ["Figma"],
    description:
      "COFFEA is a coffee brand with a visual identity built around warm coffee tones, serif typography, and ornamental details. The brand system covers packaging, menus, signage, and digital assets.",
    introduction:
      "The COFFEA branding project creates an artisan coffee identity that reflects quality and tradition. The visual language draws from classic cafe culture, using warm coffee tones, serif typography, and ornamental details. The brand system was designed to work across brochures, packaging, business cards, menus, signage, and digital assets. Every element, from the logo badge to the packaging mockups, positions COFFEA as a refined coffee experience rather than a casual takeaway brand.",
    problem:
      "The challenge was developing a brand identity for COFFEA that stands out in a crowded coffee market. The brand needed to convey artisanal quality and tradition while appealing to serious coffee enthusiasts. The visual identity also had to work across a range of applications, from packaging to digital media.",
    solution:
      "The identity uses a warm color palette inspired by coffee tones, serif typography, and ornamental details to communicate craftsmanship and tradition. The brand system was built to be versatile, keeping consistency across packaging, signage, and digital media. The result positions COFFEA as a premium coffee brand.",
  },
  {
    id: "Street-Feast-food-truck",
    title: "Street Feast Food truck",
    category: "Promotional Design",
    client: "Street Feast",
    service: "Promotional Design",
    datetime: "09-09-2025",
    image: StreetFeastfoodtruck,
    technologies: ["Canva"],
    description:
      "Street Feast is a street food brand serving quick meals from a food truck. This project is a social media poster for a new opening, using bright colors, bold typography, and a food-truck illustration to announce the event.",
    introduction:
      "Street Feast is a street food brand that serves fast, flavorful meals from a visually distinctive food truck. The objective was to design a social media poster for a new opening event that stands out in crowded feeds. The design uses a bold green and yellow color palette, strong typography, and a playful food-truck illustration to create visual impact while presenting the event date, time, and location. The result is a mobile-friendly poster that reflects the energy of street food culture and encourages turnout.",
  },
  {
    id: "Mobile House",
    title: "Mobile House",
    category: "Promotional Design",
    client: "Mobile House",
    service: "Promotional Design",
    datetime: "12-06-2025",
    image: MobileHouse,
    technologies: ["Canva"],
    description:
      "A promotional poster for Mobile House advertising a smartphone exchange bonus offer. The design highlights customer savings and exchange benefits through bold visuals.",
    introduction:
      "Mobile House introduced a smartphone exchange offer to help customers upgrade their devices while getting extra value for their old phones. The goal was to create a promotional poster that highlights the offer's benefits and attracts buyers. The design emphasizes savings, exchange value, and key customer advantages through clear visual communication.",
  },
  {
    id: "Avira Furniture",
    title: "Avira Furniture",
    category: "Promotional Design",
    client: "Avira Furniture",
    service: "Promotional Design",
    datetime: "18-04-2025",
    image: AviraFurniture,
    technologies: ["Canva"],
    description:
      "An AI-generated product visualization for Avira Furniture, showing a modern accent chair in a realistic interior setting. The visualization was created for promotional and marketing use.",
    introduction:
      "Avira Furniture makes modern furniture for contemporary living spaces. This project focused on creating an AI product visualization that presents a featured chair in a realistic interior environment. The objective was to make the product look appealing, communicate its quality, and create marketing content. The final design combines realistic rendering, clean composition, and modern styling to attract customers.",
  },
  {
    id: "Snip-Hair-salon",
    title: "Snip Hair salon",
    category: "Promotional Design",
    client: "Snip Hair Salon",
    service: "Promotional Design",
    datetime: "03-04-2025",
    image: SnipHair,
    technologies: ["Canva"],
    description:
      "Snip Hair is a hair salon offering haircuts, coloring, blow-dry, and makeup extension services. This project is a social media poster designed to attract new clients with a limited-time discount offer.",
    introduction:
      "Snip Hair is a professional hair salon offering haircuts, coloring, blow-dry, and makeup extension services. The goal was to design a social media poster that communicates luxury and trust while highlighting a limited-time discount. Using soft neutral tones, lifestyle imagery, and structured typography, the design balances elegance with clarity, making sure the services and the offer are easy to read.",
  },

  // Concept Work
  {
    id: "Concept Project",
    title: "Concept Project",
    category: "Concept Work",
    client: "Meet Savani",
    service: "UI/UX Design",
    datetime: "00-00-0000",
    image: work1,
    technologies: ["Figma"],
    description: "",
    introduction: "",
    problem: "",
    solution: "",
  },
  {
    id: "Concept Work",
    title: "Concept Work",
    category: "Concept Work",
    client: "Meet Savani",
    service: "UI/UX Design",
    datetime: "00-00-0000",
    image: work2,
    technologies: ["Figma"],
    description: "",
    introduction: "",
    problem: "",
    solution: "",
  },
  {
    id: "Concept Work",
    title: "Concept Work",
    category: "Concept Work",
    client: "Meet Savani",
    service: "Concept Work",
    datetime: "00-00-0000",
    image: work4,
    technologies: ["canva", "ChatGPT"],
    description: "",
    introduction: "",
    problem: "",
    solution: "",
  },
  {
    id: "concept-work",
    title: "Concept Work",
    category: "Concept Work",
    client: "Meet Savani",
    service: "Concept Work",
    datetime: "00-00-0000",
    image: work5,
    technologies: ["canva", "ChatGPT"],
    description: "",
    introduction: "",
    problem: "",
    solution: "",
  },
  {
    id: "concept-work",
    title: "Concept Work",
    category: "Concept Work",
    client: "Meet Savani",
    service: "concept work",
    datetime: "00-00-0000",
    image: work6,
    technologies: ["canva", "ChatGPT"],
    description: "",
    introduction: "",
    problem: "",
    solution: "",
  },
  {
    id: "concept-work",
    title: "Concept Work",
    category: "Concept Work",
    client: "Meet Savani",
    service: "concept work",
    datetime: "00-00-0000",
    image: work7,
    technologies: ["canva", "ChatGPT"],
    description: "",
    introduction: "",
    problem: "",
    solution: "",
  },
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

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
// import TableLight2 from "../assets/Gallery/TableLight/Table Light Signature Collection Lineup.png";
import PatelTradersUGC1 from "../assets/Gallery/Patel traders/UGC1.png";
import PatelTradersUGC2 from "../assets/Gallery/Patel traders/UGC2.png";
import PatelTradersUGC3 from "../assets/Gallery/Patel traders/UGC3.png";
import PatelTradersUGC4 from "../assets/Gallery/Patel traders/UGC4.png";
import PatelTradersUGC5 from "../assets/Gallery/Patel traders/UGC5.png";
import MahadevsawmillA from "../assets/Gallery/Mahadev Sawmill/Wood Chair.png";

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
    id: "Mahadev Saw Mill",
    title: "Mahadev Saw Mill",
    category: "Promotional Design",
    client: "Mahadev Saw Mill",
    service: "Promotional Design",
    datetime: "09-07-2026",
    image: MahadevsawmillA,
    technologies: ["ChatGPT"],
    description:
      "A premium social media promotional design created for Mahadev Saw Mill to showcase its handcrafted wooden chair collection with elegant visuals that reflect quality, durability, and timeless craftsmanship.",
    introduction:
      "This promotional campaign was designed to present Mahadev Saw Mill's premium wooden chair collection in a refined and luxurious way. The design combines a warm interior setting, sophisticated typography, and a clean visual hierarchy to emphasize the beauty of solid wood craftsmanship. It strengthens the brand's premium identity while creating an engaging social media post that attracts potential customers and builds trust.",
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
      "A UGC fashion content campaign created to showcase a women’s clothing collection through authentic lifestyle photography. The visuals combine everyday environments, natural poses, and multiple outfit variations to make the products feel relatable while maintaining a polished fashion aesthetic.",
    introduction:
      "The project focused on creating a collection of UGC-inspired fashion visuals designed around how customers actually experience and wear the products in their everyday lives. Instead of presenting the clothing through conventional studio photography, the creative direction used lifestyle environments such as cafés, city streets, home interiors, and a Pilates-style fitness studio. This approach helps the audience imagine themselves wearing the same pieces in different parts of their daily routine, making the content feel more personal and engaging.",
    introduction2:
      "A major part of the visual direction was maintaining a balance between authenticity and commercial presentation. The outfits are shown from different perspectives and in different environments, giving the campaign variety while keeping the clothing as the main focus. The neutral and soft tones of several locations complement the apparel, while the outdoor images introduce a more energetic and urban lifestyle feel. The combination of casual photography, natural environments, and varied styling creates content that can work effectively across social media posts, Reels, paid advertisements, and product-focused campaigns.",
    problem:
      "The main challenge was making fashion promotional content feel authentic rather than like traditional advertising. Highly polished product photography can sometimes create distance between the product and the customer, especially for everyday fashion where buyers want to understand how an outfit looks and feels in real-life situations.",
    problem2: 'The campaign also needed to communicate versatility. Showing only one outfit or one setting would not effectively demonstrate how the collection fits into different lifestyles. The content therefore needed enough variation in locations, styling, poses, and situations while still maintaining a recognizable visual direction across the campaign.',
    solution: 'The solution was to build the campaign around a UGC-first visual approach, using lifestyle scenarios that naturally demonstrate the clothing in use. Different environments were selected to represent different moments—from grabbing coffee and walking through the city to relaxing at home and attending a fitness session. This gives the audience a clearer understanding of the clothing beyond simply seeing it on a model.',
    solution2: 'The visual storytelling was supported by natural poses, realistic environments, varied outfits, and a consistent neutral aesthetic. Rather than relying heavily on graphic elements, the campaign lets the photography and clothing communicate the message. This creates content that feels more organic in a social media feed while still being strong enough for promotional use. The result is a flexible set of visuals that can be adapted into UGC advertisements, organic social posts, product promotions, and lifestyle campaigns.',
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
      "A luxury-focused social media campaign designed for Liceria & Co., featuring a new ring collection through a clean, editorial-inspired visual. The design combines premium jewelry imagery, elegant typography, and a strong “Shop Now” CTA to create an aspirational product presentation.",
    introduction:
      "For this project, the objective was to create a premium social media promotional design for Liceria & Co. to showcase their new jewelry arrival in a sophisticated and visually appealing way. The design was developed around the featured rings, using a soft neutral background that complements the warm gold and rose-gold tones of the jewelry while keeping the products as the primary visual focus. The spacious composition gives the jewelry room to stand out and creates the refined, high-end feeling expected from a luxury jewelry brand.",
    introduction2:
      "The visual direction combines elegant typography, modern geometric details, and a strong commercial call-to-action to balance brand aesthetics with promotional purpose. The handwritten “New Arrival” headline adds a fashionable and luxurious character, while the bold “Shop Now” element immediately communicates the desired action. Minimal geometric line patterns were added around the edges to frame the composition and give the artwork a distinctive contemporary touch. Overall, the design was created to make the new collection feel exclusive, elegant, modern, and desirable, while encouraging viewers to discover and shop the latest jewelry pieces.",
    problem: '',
    solution: "",
  },
  {
    id: "Vanshi-Infotech-Pitch-Deck",
    title: "Vanshi Infotech — Deck Design Process",
    category: "Pitch Deck Design",
    client: "Vanshi Infotech",
    service: "Pitch Deck Design",
    datetime: "10-03-2026",
    image: PitchDeckDesign,
    technologies: ["Figma"],
    description:
      "A behind-the-scenes look at the Figma workspace used to design Vanshi Infotech's pitch deck — slide layouts, typography systems, and component structure shown in progress, alongside the studio's photographic storytelling services, portfolio, and artistic expertise.",
    introduction:
      "This view captures the working canvas behind the Vanshi Infotech presentation, showing how the slide system, layout grid, and visual language were structured before final export. Using a clean layout, bold typography, and high-impact imagery, the deck itself highlights the studio's photography services, portfolio projects, and brand values. The dark, minimal aesthetic enhances the visual focus on photography while maintaining a premium feel. The final result is a structured and engaging studio presentation that communicates artistic vision and professional credibility.",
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
      "Ace Automation is a trusted industrial automation company that delivers advanced automation solutions for manufacturing and industrial operations. The company focuses on improving productivity, efficiency, and operational performance through innovative technologies and engineering expertise.",
    introduction:
      "The goal of this project was to design a modern and professional website that effectively showcases Ace Automation's services, technical capabilities, and industry experience. The website was created with a clean user interface, intuitive navigation, and responsive layouts to provide a seamless user experience across all devices.",
    problem:
      "Ace Automation needed a strong digital presence to communicate its automation solutions and expertise. The challenge was to present complex technical services in a clear and engaging way while building trust and credibility with potential clients.",
    solution:
      "A modern website was designed with a structured layout, clear content hierarchy, and user-focused navigation. The design highlights the company's services, expertise, and achievements while making information easy to access. The final solution improves user engagement, strengthens brand credibility, and supports business growth through effective lead generation.",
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
      "Table Light is a handcrafted soy candle brand designed to bring calm and warmth into living spaces. This project presents a clean and minimal promotional design that emphasizes natural elegance and premium quality.",
    introduction:
      "The promotional design for Table Light was created to reflect simplicity, warmth, and sophistication. Using soft neutral tones, natural elements like lavender and wood textures, and clean typography, the composition communicates relaxation and authenticity. The minimal layout ensures the product remains the focal point while reinforcing the brand’s premium positioning. The final design delivers a calm, refined aesthetic that aligns perfectly with modern home décor and lifestyle branding.",
    introduction2:
      "The minimal layout ensures the product remains the primary focus while refined serif typography reinforces elegance and sophistication. Careful spacing and balanced composition create a clean, modern aesthetic suitable for both digital marketing and premium print applications. Overall, the design positions Table Light as a luxury yet natural home décor product that enhances ambiance while promoting a mindful lifestyle.",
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
      "Applis Sandaliz is a sustainable skincare brand committed to pure, plant-based formulations. This project presents a premium promotional design that emphasizes natural ingredients and eco-conscious beauty through warm tones and organic visual elements.",
    introduction:
      "Applis Sandaliz is a natural skincare product crafted with plant-based ingredients including Aloe Vera, Chamomile, and Jojoba. The objective of this project was to create a visually refined promotional design that communicates purity, sustainability, and luxury. Using earthy tones, botanical imagery, and a minimal composition, the design highlights the brand’s commitment to nourishing skin while respecting the planet, creating a calm and trustworthy aesthetic.",
  },
  {
    id: "CoffeA-Branding",
    title: "CoffeA Branding",
    category: "Branding",
    client: "CoffeA — Coffee Shop",
    service: "Branding & Visual Identity",
    datetime: "15-10-2025",
    image: CoffeaBrandng,
    gallery: [CoffeaBrandng, CoffeaLogo, CoffeaA, CoffeaB],
    technologies: ["Figma"],
    description:
      "COFFEA is a premium coffee brand designed to communicate craftsmanship, warmth, and elegance through a refined visual identity and consistent brand system.",
    introduction:
      "The COFFEA branding project focuses on creating a high-end artisan coffee identity that reflects quality, tradition, and sophistication. The visual language draws inspiration from classic café culture, using warm coffee tones, elegant typography, and ornamental details to establish a premium feel. The brand system was designed to work seamlessly across brochures, packaging, business cards, menus, signage, and digital assets, ensuring consistency and strong brand recognition. Every element—from the logo badge to the packaging mockups—reinforces COFFEA’s positioning as a refined coffee experience rather than a casual takeaway brand.",
    problem:
      "The challenge was to develop a cohesive brand identity for COFFEA that would differentiate it in a crowded market of coffee shops. The brand needed to convey a sense of artisanal quality and tradition while appealing to discerning coffee enthusiasts. Additionally, the visual identity had to be versatile enough to maintain consistency across various applications, from packaging to digital media.",
    solution:
      "By utilizing a warm color palette inspired by coffee tones, elegant serif typography, and intricate ornamental details, we created a cohesive visual identity that communicated craftsmanship and tradition. The brand system was designed to be versatile, ensuring consistency across various touchpoints such as packaging, signage, and digital media, ultimately establishing COFFEA as a premium coffee brand.",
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
      "Street Feast is a bold street food brand known for quick, flavorful meals served from a vibrant food truck. This project focuses on creating a high-impact social media poster to announce a new opening, using bright colors, strong typography, and playful illustration to instantly grab attention and communicate essential event details clearly.",
    introduction:
      "Street Feast is a lively street food brand that brings fast, flavorful meals directly to the streets through a visually distinctive food truck. The objective of this project was to design a promotional social media poster for a new opening event that would immediately stand out in crowded digital feeds. By using a bold green and yellow color palette, strong typography, and a playful food-truck illustration, the design creates instant visual impact while clearly presenting the event date, time, and location. The result is an engaging, mobile-friendly poster that reflects the energetic spirit of street food culture and encourages audience turnout.",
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
      "Designed a promotional marketing poster for Mobile House to advertise its smartphone exchange bonus offer. The campaign focuses on highlighting customer savings, exchange benefits, and special promotional value through a bold and attention-grabbing visual design.",
    introduction:
      "Mobile House introduced a smartphone exchange offer to help customers upgrade their devices while receiving extra value for their old phones. The goal of this project was to create an eye-catching promotional poster that highlights the offer's benefits and attracts potential buyers. The design emphasizes savings, exchange value, and key customer advantages through clear visual communication.",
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
      "Created a premium AI-powered product visualization for Avira Furniture, showcasing a modern accent chair within a sophisticated interior setting. The design highlights the product's elegance, craftsmanship, and contemporary appeal while supporting promotional and marketing objectives.",
    introduction:
      "Avira Furniture specializes in modern and stylish furniture designed to elevate contemporary living spaces. This project focused on creating a high-quality AI product visualization that presents a featured chair in a realistic and aesthetically pleasing interior environment. The objective was to enhance the product's visual appeal, communicate its premium quality, and create engaging marketing content. The final design combines realistic rendering, clean composition, and modern styling to attract potential customers and strengthen brand perception.",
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
      "Snip Hair is a contemporary hair salon focused on delivering expert styling and premium beauty services. This project showcases a promotional social media poster designed to attract new clients and drive bookings through a clean, elegant visual approach.",
    introduction:
      "Snip Hair is a professional hair salon offering high-quality haircuts, coloring, blow-dry, and makeup extension services. The goal of this project was to design a promotional social media poster that communicates luxury and trust while highlighting a limited-time discount. Using soft neutral tones, lifestyle imagery, and structured typography, the design balances elegance with clarity, ensuring strong visual impact and clear service communication.",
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

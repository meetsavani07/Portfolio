import COFFEA from "../assets/Gallery/COFFEA/COFFEA Logo.png";
import TableLight from "../assets/Gallery/TableLight/Table Light Logo.png";
import Vanshi from "../assets/Gallery/Vanshi Infotech/Vanshi Infotech Logo.png";
import Ace from "../assets/Gallery/Ace Automation/Ace Automation Logo.png";

export interface ClientReview {
  id: string;
  image?: string;
  name: string;
  company: string;
  review: string;
  rating: number;
  date: string;
}

export const clients: ClientReview[] = [
  {
    id: "client-12",
    name: "Rajesh Kumar",
    company: "TechStart Solutions",
    review:
      "Meet Savani delivered a pitch deck that landed us our first round of funding. The clarity of the visual narrative, the typography choices, and the overall polish made our business case compelling. Investors specifically commented on how professional the deck looked. Worth every rupee.",
    rating: 5,
    date: "2026-08-15",
  },
  {
    id: "client-11",
    image: Vanshi,
    name: "Vanshi Infotech",
    company: "Vanshi Infotech",
    review:
      "Meet Savani created a modern, professional pitch deck that clearly showcased our marketing research and business strategy. The presentation was engaging, polished, and impactful.",
    rating: 5,
    date: "2026-07-22",
  },
  {
    id: "client-10",
    image: Ace,
    name: "Ace Automation",
    company: "Ace Automation",
    review:
      "Meet Savani designed a sleek, modern website that perfectly reflected our AI automation brand. The user experience, visuals, and mobile responsiveness exceeded expectations. Communication was prompt throughout the project.",
    rating: 5,
    date: "2026-07-10",
  },
  {
    id: "client-9",
    name: "Priya Sharma",
    company: "Bloom Skincare",
    review:
      "The brand identity work was solid and the packaging design turned out beautiful. There were a couple of rounds of revision needed on the initial concepts, but the final result was exactly what we envisioned. Would recommend for packaging-focused projects.",
    rating: 4,
    date: "2026-06-28",
  },
  {
    id: "client-8",
    image: TableLight,
    name: "Table Light",
    company: "Table Light",
    review:
      "Working on the Table Light candle campaign was an excellent experience. The final product photos perfectly captured the calm, warm, and premium atmosphere we wanted for our brand. Every detail—from lighting and composition to color balance—felt elegant and professionally executed.",
    rating: 5,
    date: "2026-06-14",
  },
  {
    id: "client-7",
    name: "Marcus Chen",
    company: "CloudFlow SaaS",
    review:
      "Good UI/UX work for our dashboard redesign. The wireframes were thoughtful and the final Figma files were well-organized for our dev team. Some of the micro-interactions could have been more refined, but overall a strong deliverable on time.",
    rating: 4,
    date: "2026-05-30",
  },
  {
    id: "client-6",
    name: "Applis Sandaliz",
    company: "Applis Sandaliz",
    review:
      "Meet Savani designed a premium product visual that beautifully highlighted our natural ingredients and brand identity. The final result felt elegant, authentic, and impactful.",
    rating: 5,
    date: "2026-05-18",
  },
  {
    id: "client-5",
    image: COFFEA,
    name: "COFFEA",
    company: "coffeA — Coffee Shop",
    review:
      "Working on the COFFEA brand identity was a smooth and professional experience. The final branding captured exactly what we wanted—premium, warm, and refined—while staying consistent across packaging, print, and brand guidelines.",
    rating: 5,
    date: "2026-05-02",
  },
  {
    id: "client-4",
    name: "Street Feast",
    company: "Street Feast Food Truck",
    review:
      "Working with Meet Savani was fantastic. He delivered a bold, attention-grabbing flyer that generated excitement for our launch and showcased our brand beautifully.",
    rating: 5,
    date: "2026-04-20",
  },
  {
    id: "client-3",
    name: "Snip Hair Salon",
    company: "Snip Hair Salon",
    review:
      "It was a pleasure working with Meet Savani on our salon campaign. The final ad perfectly highlighted our 30% OFF offer with a modern, elegant, and professional design ideal for social media marketing.",
    rating: 5,
    date: "2026-04-05",
  },
  {
    id: "client-2",
    name: "David Okonkwo",
    company: "FinEdge App",
    review:
      "The pitch deck was visually appealing and well-structured. A few slides needed more data visualization depth for our investor audience, and the turnaround on those revisions took longer than expected. Decent work overall though.",
    rating: 3,
    date: "2026-03-22",
  },
  {
    id: "client-1",
    name: "Sarah Williams",
    company: "Lumen Interiors",
    review:
      "Meet Savani transformed our brand completely. The logo, color palette, and brand guidelines he created gave our interior design studio a luxury feel that resonated with our high-end clientele. Bookings increased noticeably after the rebrand. Truly exceptional work.",
    rating: 5,
    date: "2026-03-08",
  },
];

export const getClientStats = () => {
  const totalClients = clients.length;
  const averageRating =
    clients.reduce((sum, client) => sum + client.rating, 0) / totalClients;
  const fiveStarReviews = clients.filter((c) => c.rating === 5).length;

  return {
    totalClients,
    averageRating: averageRating.toFixed(1),
    fiveStarReviews,
    allClients: clients,
  };
};

export const getFeaturedClients = (count: number = 6) => {
  return clients.slice(0, count);
};

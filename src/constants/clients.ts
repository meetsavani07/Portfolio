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
}

export const clients: ClientReview[] = [
  {
    id: "client-1",
    image: COFFEA,
    name: "COFFEA",
    company: "coffeA — Coffee Shop",
    review:
      "Working on the COFFEA brand identity was a smooth and professional experience. The final branding captured exactly what we wanted—premium, warm, and refined—while staying consistent across packaging, print, and brand guidelines.",
    rating: 5,
  },
  {
    id: "client-2",
    image: TableLight,
    name: "Table Light",
    company: "Table Light",
    review:
      "Working on the Table Light candle campaign was an excellent experience. The final product photos perfectly captured the calm, warm, and premium atmosphere we wanted for our brand. Every detail—from lighting and composition to color balance—felt elegant and professionally executed.",
    rating: 5,
  },
  {
    id: "client-3",
    name: "Snip Hair Salon",
    company: "Snip Hair Salon",
    review:
      "It was a pleasure working with Meet Savani on our salon campaign. The final ad perfectly highlighted our 30% OFF offer with a modern, elegant, and professional design ideal for social media marketing.",
    rating: 5,
  },
  {
    id: "client-4",
    image: Vanshi,
    name: "Vanshi infotech",
    company: "Vanshi infotech",
    review:
      "Meet Savani created a modern, professional pitch deck that clearly showcased our marketing research and business strategy. The presentation was engaging, polished, and impactful.",
    rating: 5,
  },
  {
    id: "client-5",
    image: Ace,
    name: "Ace Automation",
    company: "Ace Automation",
    review:
      "Meet Savani designed a sleek, modern website that perfectly reflected our AI automation brand. The user experience, visuals, and mobile responsiveness exceeded expectations.",
    rating: 5,
  },
  {
    id: "client-6",
    name: "Applis Sandaliz",
    company: "Applis Sandaliz",
    review:
      "Meet Savani designed a premium product visual that beautifully highlighted our natural ingredients and brand identity. The final result felt elegant, authentic, and impactful.",
    rating: 5,
  },
  {
    id: "client-7",
    name: "Gleamy - Creative Agency Web Sections",
    company: "Gleamy - Creative Agency Web Sections",
    review:
      "Meet Savani designed a sleek, modern website that perfectly captured our agency’s creative vision. The layout, user experience, and visual aesthetics were exceptional.",
    rating: 5,
  },
  {
    id: "client-8",
    name: 'Street Feast food truck',
    company: 'Street Feast food truck',
    review:
    '“Working with Meet Savani was fantastic. He delivered a bold, attention-grabbing flyer that generated excitement for our launch and showcased our brand beautifully.',
    rating: 5,
  }
];

// Helper functions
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

// Get featured clients
export const getFeaturedClients = (count: number = 6) => {
  return clients.slice(0, count);
};

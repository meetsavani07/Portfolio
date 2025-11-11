export interface ClientReview {
  id: string;
  name: string;
  company: string;
  role: string;
  review: string;
  rating: number;
  image?: string;
}

export const clients: ClientReview[] = [
  {
    id: "client-1",
    name: "Sarah Johnson",
    company: "TechVision Inc.",
    role: "Project Manager",
    review: "Meet delivered exceptional design work that exceeded our expectations. The attention to detail and creative approach transformed our brand vision into reality.",
    rating: 5,
  },
  {
    id: "client-2",
    name: "Michael Chen",
    company: "Digital Dynamics",
    role: "CEO",
    review: "Working with Meet was a game-changer for our project. The design solutions were innovative and the communication throughout was seamless.",
    rating: 5,
  },
  {
    id: "client-3",
    name: "Emma Rodriguez",
    company: "Creative Studios",
    role: "Creative Director",
    review: "Incredibly talented designer with a keen eye for modern aesthetics. Meet's work has helped us stand out in a competitive market.",
    rating: 5,
  },
  {
    id: "client-4",
    name: "David Park",
    company: "StartUp Hub",
    role: "Founder",
    review: "Meet brought our startup's vision to life with stunning visual design. Professional, reliable, and delivers beyond expectations.",
    rating: 5,
  },
  {
    id: "client-5",
    name: "Lisa Thompson",
    company: "Brand Works",
    role: "Marketing Director",
    review: "Outstanding design expertise combined with excellent project management. Meet is a true professional in every aspect.",
    rating: 5,
  },
  {
    id: "client-6",
    name: "James Wilson",
    company: "Tech Innovations",
    role: "Product Lead",
    review: "The design work was phenomenal. Meet understood our brand identity and created something truly memorable and impactful.",
    rating: 5,
  },
  {
    id: "client-7",
    name: "Priya Patel",
    company: "Global Solutions",
    role: "Head of Design",
    review: "Collaborating with Meet was a pleasure. The designs are not only beautiful but highly functional and user-centered.",
    rating: 5,
  },
  {
    id: "client-8",
    name: "Robert Martinez",
    company: "Future Forward",
    role: "Business Director",
    review: "Meet's work elevated our brand significantly. The creative solutions and timely delivery made this project a success.",
    rating: 5,
  },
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

export interface ClientReview {
  id: string;
  name: string;
  company: string;
  review: string;
  rating: number;
  image?: string;
}

export const clients: ClientReview[] = [
  {
    id: "client-2",
    name: "COFFEA",
    company: "coffeA — Coffee Shop",
    review: "Working on the COFFEA brand identity was a smooth and professional experience. The final branding captured exactly what we wanted—premium, warm, and refined—while staying consistent across packaging, print, and brand guidelines.",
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

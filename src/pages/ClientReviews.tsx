import { motion } from "framer-motion";
import { clients, getClientStats } from "../constants/clientsreviews";
import { Star, Quote, Users, Calendar, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { SEOHead } from "../components/SEOHead";
import { SEOContent } from "../components/SEOContent";
import { buildReviewSchema, buildBreadcrumbSchema } from "../utils/schema";

const ClientAvatar = ({ name, image }: { name: string; image?: string }) => {
  const hue =
    (name.charCodeAt(0) * 47 + name.charCodeAt(name.length - 1) * 13) % 360;

  if (image) {
    return (
      <img
        src={image}
        alt={`${name} client testimonial`}
        className="w-12 h-12 rounded-full object-cover shrink-0"
        loading="lazy"
      />
    );
  }

  return (
    <div
      className="w-12 h-12 rounded-full flex items-center justify-center shrink-0 font-playfair font-bold text-sm"
      style={{
        background: `hsl(${hue}, 25%, 22%)`,
        color: `hsl(${hue}, 15%, 85%)`,
      }}
      aria-label={`${name} avatar`}
    >
      {name.charAt(0).toUpperCase()}
    </div>
  );
};

const ClientReviews = () => {
  const clientStats = getClientStats();

  return (
    <>
      <SEOHead
        title="Client Reviews — Meet Savani Graphic Designer Testimonials"
        description="Read client reviews and testimonials for Meet Savani, a graphic designer and brand identity designer in Surat, India. 5-star rated by startups, agencies, and businesses across India for brand identity, UI/UX, pitch deck, and promotional design work."
        keywords={[
          "client reviews meet savani",
          "graphic designer reviews surat",
          "design testimonials india",
          "brand designer reviews",
          "ui ux designer testimonials",
        ]}
        canonicalPath="/reviews"
        jsonLd={[
          buildReviewSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Reviews", path: "/reviews" },
          ]),
        ]}
      />
      <SEOContent as="section">
        <h1>Client Reviews — Meet Savani, Graphic Designer in Surat, India</h1>
        <p>
          Meet Savani has earned a 5.0-star average rating from clients across
          India. Read testimonials from startups, agencies, restaurants,
          furniture brands, and e-commerce companies who have worked with Meet
          Savani for brand identity design, UI/UX design, pitch deck design, and
          promotional design projects.
        </p>
      </SEOContent>
      <motion.section
        id="reviews"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen pt-8 relative overflow-hidden"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16 py-12 sm:py-16 md:py-20">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-xs font-mono tracking-[0.3em] text-gray-500 uppercase mb-4">
              Client Reviews
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-playfair font-black mb-4 leading-tight">
              <span className="text-[#E1E1E1]">Excellence</span>
              <span className="text-gray-400 font-transcity font-normal sm:tracking-wider">
                {" "}
                Speaks
              </span>
            </h2>
            <p className="text-gray-400 text-sm sm:text-base md:text-lg text-center font-merriweather max-w-2xl mx-auto leading-relaxed">
              Building lasting partnerships through exceptional design and
              unwavering commitment to quality.
            </p>
          </motion.div>

          {/* Stats Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="grid grid-cols-3 gap-3 sm:gap-4 md:gap-6 mb-16 sm:mb-20 md:mb-24"
          >
            {[
              {
                label: "Client Reviews",
                value: `${clients.length}+`,
                icon: Users,
                color: "from-emerald-500/50 to-transparent",
              },
              {
                label: "Satisfaction",
                value: clientStats.averageRating,
                icon: Star,
                color: "from-yellow-500/50 to-transparent",
              },
              {
                label: "5-Star Reviews",
                value: `${clients.filter((c) => c.rating === 5).length}`,
                icon: Calendar,
                color: "from-blue-500/50 to-transparent",
              },
            ].map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="relative group"
              >
                <div className="relative p-4 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl shadow-inner shadow-white/20 border border-white/5 bg-[#0A0A0A]/80 backdrop-blur-sm hover:border-white/10 transition-all duration-300">
                  <div className="flex items-start justify-between mb-3 sm:mb-4">
                    <stat.icon
                      size={20}
                      className="text-gray-500 group-hover:text-gray-400 transition-colors"
                    />
                    <div
                      className={`w-2 h-2 rounded-full bg-linear-to-r ${stat.color}`}
                    />
                  </div>
                  <p className="text-2xl sm:text-3xl md:text-4xl font-black text-[#E1E1E1] mb-1 sm:mb-2">
                    {stat.value}
                  </p>
                  <p className="text-xs sm:text-sm text-gray-500 font-inter tracking-wide">
                    {stat.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Testimonials Grid */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="columns-1 md:columns-2 lg:columns-3 gap-4 sm:gap-5 md:gap-6"
          >
            {clients.map((client, index) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 0 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 + index * 0.1, duration: 0.6 }}
                whileHover={{ y: -6 }}
                className="group relative mb-4 sm:mb-5 md:mb-6 break-inside-avoid"
              >
                <div className="absolute inset-0 rounded-2xl sm:rounded-3xl bg-linear-to-br from-white/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative h-full p-5 sm:p-6 md:p-7.5 rounded-2xl sm:rounded-3xl border shadow-inner shadow-white/20 border-white/5 bg-[#0A0A0A]/60 backdrop-blur-sm hover:border-white/10 transition-all duration-300 flex flex-col">
                  {/* Quote Icon */}
                  <div className="absolute top-4 right-4 sm:top-6 sm:right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
                    <Quote size={48} className="text-white" />
                  </div>

                  {/* Rating Stars */}
                  <div
                    className="flex gap-1 mb-4 sm:mb-5"
                    aria-label={`Rated ${client.rating} out of 5 stars`}
                  >
                    {Array.from({ length: client.rating }).map((_, i) => (
                      <motion.div
                        key={i}
                        aria-hidden="true"
                        initial={{ scale: 0, rotate: -10 }}
                        animate={{ scale: 1, rotate: 0 }}
                        transition={{
                          delay: 0.9 + index * 0.1 + i * 0.05,
                          type: "spring",
                          stiffness: 300,
                        }}
                      >
                        <Star
                          size={14}
                          className="fill-yellow-500 text-yellow-500"
                        />
                      </motion.div>
                    ))}
                  </div>

                  {/* Review Text */}
                  <p className="text-gray-300/90 text-sm sm:text-base leading-relaxed grow mb-5 sm:mb-6 font-inter relative z-10">
                    "{client.review}"
                  </p>

                  {/* Divider */}
                  <div className="w-full h-px bg-linear-to-r from-transparent via-white/10 to-transparent mb-4 sm:mb-5" />

                  {/* Client Info */}
                  <div className="flex items-center gap-3 sm:gap-4">
                    <ClientAvatar name={client.name} image={client.image} />
                    <div className="min-w-0">
                      <h4 className="text-sm sm:text-base font-semibold text-[#E1E1E1] truncate">
                        {client.name}
                      </h4>
                      <p className="text-xs text-gray-500 truncate">
                        {client.company}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.6 }}
            className="mt-20 text-center"
          >
            <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-10 sm:p-14 max-w-2xl mx-auto">
              <p className="text-gray-500 text-xs font-mono tracking-widest uppercase mb-3">
                Ready to work together?
              </p>
              <h3 className="text-2xl sm:text-3xl font-playfair font-black text-[#E1E1E1] mb-4 leading-tight">
                Let's build something{" "}
                <span className="text-gray-400 italic font-tinos">great</span>
              </h3>
              <p className="text-gray-400 text-sm font-merriweather mb-8 max-w-md mx-auto leading-relaxed">
                Join the growing list of clients who've trusted me to craft
                designs that communicate clearly and convert.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block"
              >
                <Link
                  to="/contact"
                  className="relative group inline-flex items-center gap-3 h-12 px-8 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-full font-semibold overflow-hidden transition-all duration-300"
                >
                  <motion.div
                    className="absolute inset-0 bg-linear-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 0.5,
                      ease: "easeInOut",
                    }}
                  />
                  <span className="relative z-10 font-merriweather text-gray-300">
                    Start a Project
                  </span>
                  <motion.div
                    className="relative z-10"
                    animate={{ x: [0, 3, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <ArrowRight size={15} className="text-gray-300" />
                  </motion.div>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
};

export default ClientReviews;

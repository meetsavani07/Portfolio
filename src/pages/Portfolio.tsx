import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye } from "lucide-react";
import { projects } from "../constants/portfolio";
import defaultImage from "../assets/Gallery/none.png";
import BottomSheet from "../components/BottomSheet";
import PortfolioNotice from "../components/PortfolioAlert";

const Portfolio = () => {
  const [filter, setFilter] = useState("all");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);

  const categories = [
    "all",
    "Branding",
    "Logos",
    "UI/UX Design",
    "Print Design",
    "Social Media Design",
    "Pitch Deck Design",
  ];

  const filteredProjects =
    filter === "all"
      ? projects
      : projects.filter((project) => project.category === filter);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const openProjectModal = (project: any) => {
    setSelectedProject(project);
    setIsBottomSheetOpen(true);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    setIsBottomSheetOpen(false);
  };

  return (
    <motion.section
      id="portfolio"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-10 relative overflow-hidden"
    >
      {/* PAGE-SPECIFIC ALERT */}
      <PortfolioNotice />

      <div className="max-w-7xl Z-10 mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-center mb-16"
        >
          {/* Header */}
          <div className="relative inline-block">
            <h2 className="text-3xl sm:text-4xl lg:text-[3.2rem] text-center font-playfair font-black mb-4">
              Project <span className="text-gray-400 font-tinos">Gallery</span>
            </h2>
          </div>
          <p className="text-gray-500 text-sm sm:text-lg text-center font-merriweather max-w-2xl mx-auto mb-6">
            A showcase of my recent projects and creative work. Each project
            represents a unique challenge and innovative solution.
          </p>

          {/* Project Menu Option */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <motion.div
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="relative group"
              >
                {filter === category && (
                  <motion.div
                    className="absolute -inset-1 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full transition-all duration-500"
                    animate={{}}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                )}

                <button
                  onClick={() => setFilter(category)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium sm:font-transcity sm:tracking-wider transition-all duration-300 overflow-hidden ${
                    filter === category
                      ? "shadow-inner shadow-white/20 bg-[#0A0A0A]"
                      : "shadow-inner shadow-white/10 bg-[#0F0F0F] text-gray-400 "
                  }`}
                >
                  {filter === category && (
                    <motion.div
                      className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                      animate={{
                        x: ["-100%", "100%"],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 2,
                        ease: "easeInOut",
                      }}
                    />
                  )}

                  <span className="relative z-10">
                    {category === "all" ? "All Projects" : category}
                  </span>
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Project Details */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="columns-1 sm:columns-2 lg:columns-4 gap-8"
          >
            {filteredProjects.map((project) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="mb-8 break-inside-avoid rounded-2xl overflow-hidden group"
              >
                <div className="relative overflow-hidden rounded-2xl">
                  <img
                    src={project.image || defaultImage}
                    alt={project.title}
                    loading="lazy"
                    className="w-full max-h-full object-cover object-top transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                    onClick={() => openProjectModal(project)}
                  />

                  <div
                    className=" absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer"
                    onClick={() => openProjectModal(project)}
                  >
                    <div className="text-center">
                      <Eye className="w-8 h-8 text-white mb-2 mx-auto" />
                      <span className="text-white font-medium">
                        View Details
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom Sheet */}
      <BottomSheet
        isOpen={isBottomSheetOpen}
        onClose={closeProjectModal}
        project={selectedProject}
      />
    </motion.section>
  );
};

export default Portfolio;

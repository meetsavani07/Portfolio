import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye } from "lucide-react";
import { projects } from "../constants/portfolio";
import defaultImage from "../assets/Gallery/none.png";
import BottomSheet from "../components/BottomSheet";

const Portfolio = () => {
  const [filter, setFilter] = useState("all");
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);

  const categories = [
    "all",
    "Frontend Development",
    "UI/UX Design",
    "API",
    "AI Agents",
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
      className="min-h-screen pt-16 bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-16"
        >
          <div className="relative inline-block mb-6">
            <h2 className="text-5xl font-black h-14 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-500 bg-clip-text text-transparent">
              Project Gallery
            </h2>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-40 h-1 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full"></div>
          </div>
          <p className="text-gray-400 max-w-2xl mx-auto mb-10 font-mono">
            A showcase of my recent projects and creative work. Each project
            represents a unique challenge and innovative solution.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map((category) => (
              <motion.div
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="relative group"
              >
                {filter === category && (
                  <motion.div
                    className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-teal-500 rounded-full blur opacity-75 transition-all duration-500"
                    animate={{
                      background: [
                        "linear-gradient(45deg, #3b82f6, #06b6d4, #14b8a6)",
                        "linear-gradient(45deg, #06b6d4, #14b8a6, #3b82f6)",
                        "linear-gradient(45deg, #14b8a6, #3b82f6, #06b6d4)",
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />
                )}

                <button
                  onClick={() => setFilter(category)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 overflow-hidden ${
                    filter === category
                      ? "bg-blue-600 text-white"
                      : "bg-slate-800/50 text-gray-400 hover:bg-slate-700/50"
                  }`}
                >
                  {filter === category && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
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

        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                className="rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-cyan-500/20 transition-all duration-300 group"
              >
                <div className="relative overflow-hidden h-64">
                  <img
                    src={project.image || defaultImage}
                    alt={project.title}
                    loading="lazy"
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110 cursor-pointer"
                    onClick={() => openProjectModal(project)}
                  />

                  <div
                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center cursor-pointer"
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

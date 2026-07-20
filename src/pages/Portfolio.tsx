import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Eye, ArrowRight, BadgeCheck, Lightbulb } from "lucide-react";
import { projects } from "../constants/portfolio";
import BottomSheet from "../components/BottomSheet";
import { Link, useLocation } from "react-router-dom";
import { SEOHead } from "../components/SEOHead";
import { SEOContent } from "../components/SEOContent";
import {
  buildBreadcrumbSchema,
  buildAllProjectsSchema,
  buildSiteFAQSchema,
} from "../utils/schema";

const categories = [
  { id: "all", label: "All Projects" },
  { id: "Branding", label: "Branding" },
  { id: "UI/UX Design", label: "UI/UX Design" },
  { id: "Promotional Design", label: "Promotional" },
  { id: "Startup Deck Design", label: "Startup Deck" },
  { id: "Concept Work", label: "Concept Work" },
];

const ProjectBadge = ({ category }: { category: string }) => {
  const isConcept = category === "Concept Work";
  return (
    <span
      className={`inline-flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full border ${
        isConcept
          ? "border-yellow-500/30 bg-yellow-500/10 text-yellow-400"
          : "border-green-500/30 bg-green-500/10 text-green-400"
      }`}
    >
      {isConcept ? (
        <>
          <Lightbulb size={9} />
          Concept
        </>
      ) : (
        <>
          <BadgeCheck size={9} />
          Client Work
        </>
      )}
    </span>
  );
};

const Portfolio = () => {
  const location = useLocation();
  const initialFilter =
    (location.state as { category?: string } | null)?.category ?? "all";
  const [filter, setFilter] = useState(initialFilter);
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);

  useEffect(() => {
    const cat = (location.state as { category?: string } | null)?.category;
    if (cat) setFilter(cat);
  }, [location.state]);

  const filteredProjects =
    filter === "all"
      ? projects.filter((p) => p.category !== "Concept Work")
      : projects.filter((p) => p.category === filter);

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const openProjectModal = (project: any) => {
    setSelectedProject(project);
    setIsBottomSheetOpen(true);
  };

  const closeProjectModal = () => {
    setSelectedProject(null);
    setIsBottomSheetOpen(false);
  };

  const projectCount = filteredProjects.length;

  return (
    <>
      <SEOHead
        title="Portfolio — Brand Identity, UI/UX & Promotional Design Projects | Meet Savani"
        description="Explore the design portfolio of Meet Savani — brand identity design, UI/UX design, pitch deck design, and promotional design projects for clients across India. View case studies and creative work."
        keywords={[
          "design portfolio surat",
          "brand identity portfolio",
          "ui ux design portfolio",
          "pitch deck portfolio",
          "promotional design portfolio",
          "graphic design portfolio india",
        ]}
        canonicalPath="/portfolio"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Portfolio", path: "/portfolio" },
          ]),
          ...buildAllProjectsSchema(),
          buildSiteFAQSchema(),
        ]}
      />
      <SEOContent as="section">
        <h1>Design Portfolio — Meet Savani</h1>
        <p>
          A curated collection of design work by Meet Savani, including brand
          identity design, UI/UX design, pitch deck design, and promotional
          design projects for clients in Surat, Gujarat, India and
          internationally. Each project demonstrates a commitment to visual
          clarity, brand consistency, and conversion-focused design.
        </p>
      </SEOContent>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        id="portfolio"
        className="pt-10 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* HEADER */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-center mb-14"
          >
            <p className="text-xs font-mono tracking-[0.3em] text-gray-500 uppercase mb-4">
              My Work
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3.2rem] font-playfair font-black mb-4">
              Creative{" "}
              <span className="text-gray-400 font-transcity font-normal sm:tracking-wider">
                Gallery
              </span>
            </h2>
            <p className="text-gray-500 text-sm sm:text-base font-merriweather max-w-2xl mx-auto leading-relaxed">
              Curated collection of design work spanning branding, UI/UX, and
              visual storytelling. Each project crafted with precision and
              purpose.
            </p>
          </motion.div>

          {/* FILTER TABS */}
          <div className="flex flex-wrap justify-center gap-4 mb-4">
            {categories.map((cat) => (
              <motion.div
                key={cat.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="relative group"
              >
                {filter === cat.id && (
                  <motion.div className="absolute -inset-1 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full" />
                )}
                <button
                  onClick={() => setFilter(cat.id)}
                  className={`relative px-4 py-2 rounded-full text-xs font-trade sm:tracking-wider transition-all duration-300 overflow-hidden ${
                    filter === cat.id
                      ? "shadow-inner shadow-white/20 bg-[#0A0A0A] text-white"
                      : "shadow-inner shadow-white/10 bg-[#0F0F0F] text-gray-400"
                  }`}
                >
                  {filter === cat.id && (
                    <motion.div
                      className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 2,
                      }}
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              </motion.div>
            ))}
          </div>

          {/* Project count */}
          <motion.p
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-xs text-gray-600 font-mono mb-10"
          >
            {projectCount} {projectCount === 1 ? "project" : "projects"} shown
          </motion.p>

          {/* GALLERY GRID */}
          <AnimatePresence mode="wait">
            <motion.div
              key={filter}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.4 }}
              className="columns-1 sm:columns-2 lg:columns-4 gap-5"
            >
              {filteredProjects.map((project, i) => (
                <motion.div
                  key={project.title}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: i * 0.03 }}
                  className="mb-5 break-inside-avoid group rounded-2xl overflow-hidden"
                >
                  <div
                    className="relative overflow-hidden rounded-2xl cursor-pointer"
                    onClick={() => openProjectModal(project)}
                  >
                    <img
                      src={project.image}
                      alt={`${project.title} — ${project.category} project by Meet Savani`}
                      loading="lazy"
                      className="w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />

                    <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 gap-1">
                      {/* Badge at top of overlay */}
                      <div className="absolute top-3 left-3">
                        <ProjectBadge category={project.category} />
                      </div>

                      <p className="text-white text-sm font-semibold leading-tight translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        {project.title}
                      </p>
                      <p className="text-gray-400 text-xs flex items-center gap-1.5 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                        <Eye size={12} />
                        {project.category}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {/* Empty state */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <p className="text-gray-600 text-sm font-mono mb-2">
                No projects in this category yet.
              </p>
              <p className="text-gray-700 text-xs">
                Check back soon — new work is always in progress.
              </p>
            </motion.div>
          )}

          {/* BOTTOM CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-20 text-center"
          >
            <div className="rounded-3xl bg-[#0A0A0A] shadow-inner shadow-white/20 border border-white/5 p-10 sm:p-14 max-w-2xl mx-auto">
              <p className="text-gray-500 text-xs font-mono tracking-widest uppercase mb-3">
                Like what you see?
              </p>
              <h3 className="text-2xl sm:text-3xl font-playfair font-black text-[#E1E1E1] mb-4 leading-tight">
                Let's create something{" "}
                <span className="text-gray-400 italic font-tinos">
                  together
                </span>
              </h3>
              <p className="text-gray-400 text-sm font-merriweather mb-8 max-w-md mx-auto leading-relaxed">
                Every great brand starts with a conversation. Tell me about your
                project and let's build something memorable.
              </p>
              <motion.div
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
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
                    }}
                  />
                  <span className="relative z-10 font-merriweather text-gray-300">
                    Start a Project
                  </span>
                  <motion.div
                    className="relative z-10"
                    animate={{ x: [0, 3, 0] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <ArrowRight size={14} className="text-gray-400" />
                  </motion.div>
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <BottomSheet
          isOpen={isBottomSheetOpen}
          onClose={closeProjectModal}
          project={selectedProject}
        />
      </motion.section>
    </>
  );
};

export default Portfolio;

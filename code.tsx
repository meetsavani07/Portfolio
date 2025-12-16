import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye } from 'lucide-react';
import { projects } from '../constants/portfolio';
import defaultImage from '../assets/Gallery/none.png';
import BottomSheet from '../components/BottomSheet';

const Portfolio = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);

  const categories = [
    'all',
    'Frontend Development',
    'UI/UX Design',
    'API',
    'AI Agents',
  ];

  const filteredProjects =
    filter === 'all'
      ? projects
      : projects.filter((project) => project.category === filter);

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
      className="min-h-screen pt-16 bg-[#0A0A0A]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-20"
        >
          <p className="text-gray-400 text-sm text-center font-inter font-black tracking-widest uppercase mb-4">
            Creative Portfolio
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-5xl text-center font-satoshi mb-4">
            My Recent{' '}
            <span className="text-gray-400 font-['Playfair_Display'] italic font-normal">
              Projects
            </span>
          </h1>
          <p className="text-gray-500 text-base text-center font-inter max-w-2xl mx-auto">
            Explore my latest work showcasing design, development, and creative problem-solving across various domains.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-16"
        >
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                filter === category
                  ? 'bg-black text-[#E1E1E1] border border-white/20 shadow-lg shadow-white/10'
                  : 'bg-[#0f0f0f] text-gray-400 border border-white/10 hover:border-white/20'
              }`}
            >
              {category === 'all' ? 'All Projects' : category}
            </motion.button>
          ))}
        </motion.div>
      </div>

      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 pb-20"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.6 }}
                whileHover={{ y: -5, transition: { duration: 0.2 } }}
                className="rounded-2xl overflow-hidden shadow-inner shadow-white/10 bg-[#0f0f0f] border border-white/10 hover:border-white/20 transition-all duration-300 group cursor-pointer"
                onClick={() => openProjectModal(project)}
              >
                <div className="relative overflow-hidden h-64 bg-gradient-to-br from-slate-800 to-slate-900">
                  <img
                    src={project.image || defaultImage}
                    alt={project.title}
                    loading="lazy"
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center">
                      <Eye className="w-8 h-8 text-[#E1E1E1] mb-3 mx-auto" />
                      <span className="text-[#E1E1E1] font-medium text-sm">View Details</span>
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

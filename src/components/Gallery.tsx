import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Eye } from 'lucide-react';
import { projects } from '../data/projects';
import defaultImage from '../assets/Gallery-Image/none.png';
import BottomSheet from './BottomSheet';

const Gallery = () => {
  const [filter, setFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);

  const categories = [
    'all',
    'Frontend Development',
    'UI/UX Design',
    'API Development',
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
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-16"
        >
          <div className="relative inline-block mb-6">
            <h2 className="text-5xl font-black h-14 bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              Project Gallery
            </h2>
            <div className="absolute -bottom-2  left-1/2 transform -translate-x-1/2 w-40 h-1 bg-gradient-to-r from-purple-400 to-pink-600 rounded-full"></div>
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
                {/* Animated background glow for active filter */}
                {filter === category && (
                  <motion.div
                    className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-full blur opacity-75 transition-all duration-500"
                    animate={{
                      background: [
                        'linear-gradient(45deg, #8b5cf6, #ec4899, #8b5cf6)',
                        'linear-gradient(45deg, #ec4899, #8b5cf6, #ec4899)',
                        'linear-gradient(45deg, #8b5cf6, #ec4899, #8b5cf6)',
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  />
                )}

                {/* Floating particles effect for active filter */}
                {filter === category && (
                  <div className="absolute inset-0 opacity-100 transition-opacity duration-500">
                    {[...Array(4)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{
                          left: `${25 + i * 20}%`,
                          top: `${30 + (i % 2) * 40}%`,
                        }}
                        animate={{
                          y: [-5, -10, -5],
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.2,
                          ease: 'easeInOut',
                        }}
                      />
                    ))}
                  </div>
                )}

                <button
                  onClick={() => setFilter(category)}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/20 overflow-hidden ${
                    filter === category
                      ? 'bg-purple-600 text-white'
                      : 'bg-slate-800/50 text-gray-400 hover:bg-slate-700/50'
                  }`}
                >
                  {/* Shimmer effect for active filter */}
                  {filter === category && (
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                      animate={{
                        x: ['-100%', '100%'],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 2,
                        ease: 'easeInOut',
                      }}
                    />
                  )}

                  {/* Button content */}
                  <span className="relative z-10">
                    {category === 'all' ? 'All Projects' : category}
                  </span>

                  {/* Ripple effect for active filter */}
                  {filter === category && (
                    <motion.div
                      className="absolute inset-0 bg-white/10 rounded-full"
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: 'easeInOut',
                      }}
                    />
                  )}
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
                className="bg-slate-800/50 rounded-xl overflow-hidden hover:shadow-xl hover:shadow-purple-500/20 transition-all duration-300 group"
              >
                <div className="aspect-w-16 aspect-h-9 relative overflow-hidden">
                  <img
                    src={project.image || defaultImage}
                    alt={project.title}
                    className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-105 cursor-pointer"
                    onClick={() => openProjectModal(project)}
                  />

                  {/* Hover overlay */}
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

                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-purple-400 text-sm">
                      {project.category}
                    </span>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-purple-400 hover:text-purple-300 transition-colors duration-300"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                  <h3
                    className="text-xl font-semibold mb-3 text-white font-mono cursor-pointer hover:text-purple-400 transition-colors duration-300"
                    onClick={() => openProjectModal(project)}
                  >
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4 text-sm font-mono leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-xs bg-purple-600/20 text-purple-400 px-2 py-1 rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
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
    </motion.div>
  );
};

export default Gallery;

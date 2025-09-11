import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { X, ExternalLink, Calendar, Users, Code, Zap } from 'lucide-react';
import { Project } from '../data/projects';
import defaultImage from '../assets/Gallery-Image/none.png';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

const BottomSheet: React.FC<BottomSheetProps> = ({ isOpen, onClose, project }) => {
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    
    // Close if dragged down more than 150px or with sufficient velocity
    if (info.offset.y > 150 || info.velocity.y > 500) {
      onClose();
    } else {
      setDragY(0);
    }
  };

  const handleDrag = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(true);
    // Only allow dragging down
    if (info.offset.y > 0) {
      setDragY(info.offset.y);
    }
  };

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* Bottom Sheet */}
          <div
            ref={constraintsRef}
            className="fixed inset-0 z-50 pointer-events-none flex items-end"
          >
            <motion.div
              ref={sheetRef}
              initial={{ y: '100%' }}
              animate={{ 
                y: isDragging ? dragY : 0,
                opacity: isDragging ? Math.max(0.7, 1 - dragY / 400) : 1
              }}
              exit={{ y: '100%' }}
              transition={{ 
                type: 'spring', 
                damping: 30, 
                stiffness: 300,
                duration: isDragging ? 0 : 0.4
              }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={{ top: 0, bottom: 0.2 }}
              onDrag={handleDrag}
              onDragEnd={handleDragEnd}
              className="w-full max-h-[90vh] bg-slate-900/95 backdrop-blur-md rounded-t-3xl border-t border-slate-700/50 pointer-events-auto overflow-hidden shadow-2xl"
              style={{
                boxShadow: '0 -10px 40px rgba(0, 0, 0, 0.3)',
              }}
            >
              {/* Drag Handle */}
              <div className="flex justify-center py-4 cursor-grab active:cursor-grabbing">
                <motion.div
                  className="w-12 h-1.5 bg-slate-600 rounded-full"
                  animate={{
                    backgroundColor: isDragging ? '#8b5cf6' : '#475569',
                    width: isDragging ? '60px' : '48px',
                  }}
                  transition={{ duration: 0.2 }}
                />
              </div>

              {/* Content */}
              <div className="px-6 pb-6 max-h-[calc(90vh-60px)] overflow-y-auto custom-scrollbar">
                {/* Header with Hero Image */}
                <div className="relative -mx-6 mb-6">
                  <div className="relative h-48 overflow-hidden">
                    <motion.img
                      src={project.image || defaultImage}
                      alt={project.title}
                      className="w-full h-full object-cover"
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.6 }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent" />

                    {/* Close Button */}
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={onClose}
                      className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-red-500/50 transition-colors duration-300"
                    >
                      <X size={20} />
                    </motion.button>

                    {/* Project Title Overlay */}
                    <div className="absolute bottom-4 left-6 right-6">
                      <motion.h2
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="text-2xl md:text-3xl font-bold text-white mb-2"
                      >
                        {project.title}
                      </motion.h2>
                      <motion.span
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.3 }}
                        className="text-purple-400 text-sm font-medium bg-purple-500/20 px-3 py-1 rounded-full backdrop-blur-sm"
                      >
                        {project.category}
                      </motion.span>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="mb-6"
                >
                  <motion.a
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white py-4 rounded-2xl font-semibold transition-all duration-300 shadow-lg hover:shadow-purple-500/25"
                  >
                    <ExternalLink size={20} />
                    <span>View Live Demo</span>
                  </motion.a>
                </motion.div>

                {/* Project Details Grid */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="grid grid-cols-2 gap-4 mb-6"
                >
                  <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="text-purple-400" size={18} />
                      <span className="text-purple-400 font-medium text-sm">Duration</span>
                    </div>
                    <p className="text-gray-300 text-sm">{project.duration}</p>
                  </div>

                  <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="text-purple-400" size={18} />
                      <span className="text-purple-400 font-medium text-sm">Team</span>
                    </div>
                    <p className="text-gray-300 text-sm">{project.teamSize}</p>
                  </div>
                </motion.div>

                {/* Project Description */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mb-6"
                >
                  <h3 className="text-xl font-bold text-white mb-3 flex items-center gap-2">
                    <Zap className="text-purple-400" size={20} />
                    Project Overview
                  </h3>
                  <p className="text-gray-300 leading-relaxed font-mono text-sm">
                    {project.detailedDescription}
                  </p>
                </motion.div>

                {/* Key Features */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="mb-6"
                >
                  <h3 className="text-lg font-bold text-white mb-4">Key Features</h3>
                  <div className="space-y-3">
                    {project.features.map((feature: string, index: number) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.8 + index * 0.1 }}
                        className="flex items-start gap-3 bg-slate-800/30 p-3 rounded-lg"
                      >
                        <div className="w-2 h-2 bg-purple-400 rounded-full mt-2 flex-shrink-0" />
                        <span className="text-gray-300 text-sm">{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </motion.div>

                {/* Technologies */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.9 }}
                  className="mb-6"
                >
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Code className="text-purple-400" size={20} />
                    Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech: string, index: number) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 1 + index * 0.05 }}
                        whileHover={{ scale: 1.05 }}
                        className="bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-400 px-3 py-2 rounded-full text-sm font-medium border border-purple-500/30"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                {/* Challenges & Learnings */}
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.1 }}
                  className="space-y-4 pb-6"
                >
                  <div>
                    <h3 className="text-lg font-bold text-white mb-3">Challenges</h3>
                    <p className="text-gray-300 text-sm leading-relaxed bg-slate-800/30 p-4 rounded-lg">
                      {project.challenges}
                    </p>
                  </div>

                  <div>
                    <h3 className="text-lg font-bold text-white mb-3">Key Learnings</h3>
                    <p className="text-gray-300 text-sm leading-relaxed bg-slate-800/30 p-4 rounded-lg">
                      {project.learnings}
                    </p>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BottomSheet;
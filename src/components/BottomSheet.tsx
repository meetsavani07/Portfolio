import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { X, ExternalLink, Calendar, Users, Code, Zap } from 'lucide-react';
import type { Project } from '../constants/portfolio';
import defaultImage from '../assets/Gallery/none.png';

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

const BottomSheet: React.FC<BottomSheetProps> = ({
  isOpen,
  onClose,
  project,
}) => {
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const constraintsRef = useRef<HTMLDivElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);

    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      window.removeEventListener('resize', checkScreenSize);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  // ESC key handler
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && isOpen) {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const handleDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    setIsDragging(false);

    // Close if dragged down more than 200px or with sufficient velocity (increased threshold)
    // Also consider the drag distance relative to velocity for better UX
    const shouldClose =
      info.offset.y > 200 ||
      (info.velocity.y > 800 && info.offset.y > 100) ||
      info.velocity.y > 1200;

    if (shouldClose) {
      setIsClosing(true);
      setTimeout(() => {
        setIsClosing(false);
        onClose();
      }, 300);
    } else {
      // Animate back to original position with spring physics
      setDragY(0);
    }
  };

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300);
  };

  const handleDrag = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
  ) => {
    setIsDragging(true);
    // Only allow dragging down, with resistance for upward drags
    if (info.offset.y > 0) {
      setDragY(info.offset.y);
    } else {
      // Add slight resistance for upward drags
      setDragY(info.offset.y * 0.1);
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
            transition={{
              duration: isClosing ? 0.3 : 0.3,
              ease: isClosing ? 'easeIn' : 'easeOut',
            }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            onClick={handleClose}
          />

          {/* Bottom Sheet */}
          <div
            ref={constraintsRef}
            className="fixed inset-0 z-50 pointer-events-none flex items-end mb-10 lg:mb-10 lg:px-40 sm:px-16 px-7"
          >
            <motion.div
              ref={sheetRef}
              initial={{ y: '100%' }}
              animate={{
                y: isClosing ? '100%' : isDragging ? Math.max(0, dragY) : 0,
                opacity: isClosing
                  ? 0
                  : isDragging
                  ? Math.max(0.8, 1 - Math.max(0, dragY) / 500)
                  : 1,
                scale: isClosing
                  ? 0.95
                  : isDragging
                  ? Math.max(0.95, 1 - Math.max(0, dragY) / 2000)
                  : 1,
                rotateX: isClosing ? 5 : 0,
              }}
              exit={{
                y: '100%',
                opacity: 0,
                scale: 0.95,
                rotateX: 5,
              }}
              transition={{
                type: isClosing ? 'tween' : isDragging ? 'tween' : 'spring',
                damping: isClosing ? 0 : isDragging ? 0 : 25,
                stiffness: isClosing ? 0 : isDragging ? 0 : 200,
                duration: isClosing ? 0.3 : isDragging ? 0 : 0.5,
                ease: isClosing ? 'easeIn' : isDragging ? 'linear' : 'easeOut',
              }}
              drag="y"
              dragConstraints={{ top: -50, bottom: 0 }}
              dragElastic={{ top: 0.1, bottom: 0.3 }}
              onDrag={handleDrag}
              onDragEnd={handleDragEnd}
              className={`w-full ${
                isDesktop ? 'max-h-[85vh]' : 'max-h-[90vh]'
              } bg-slate-900/95 backdrop-blur-md rounded-xl border-t border-slate-700/50 pointer-events-auto overflow-hidden shadow-2xl`}
              style={{
                boxShadow: '0 -10px 40px rgba(0, 0, 0, 0.3)',
              }}
            >
              {/* Drag Handle */}
              <div className="flex justify-center py-4 cursor-grab active:cursor-grabbing touch-none">
                <motion.div
                  className="w-12 h-1.5 bg-slate-600 rounded-full"
                  animate={{
                    backgroundColor: isDragging
                      ? dragY > 150
                        ? '#ef4444'
                        : '#8b5cf6'
                      : '#475569',
                    width: isDragging ? '60px' : '48px',
                    height: isDragging ? '6px' : '6px',
                  }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                />
              </div>

              {/* Content */}
              <motion.div
                className={`px-6 pb-6 ${
                  isDesktop
                    ? 'max-h-[calc(85vh-60px)]'
                    : 'max-h-[calc(90vh-60px)]'
                } overflow-y-auto custom-scrollbar`}
                animate={{
                  opacity: isClosing ? 0 : 1,
                  y: isClosing ? 20 : 0,
                }}
                transition={{
                  duration: isClosing ? 0.2 : 0.3,
                  delay: isClosing ? 0 : 0.1,
                }}
              >
                {/* Header with Hero Image */}
                <div className="relative -mx-6 mb-6">
                  <div
                    className={`relative ${
                      isDesktop ? 'h-72 md:h-96 lg:h-[28rem]' : 'h-56 md:h-64'
                    } overflow-hidden bg-slate-800/50`}
                  >
                    <motion.img
                      src={project.image || defaultImage}
                      alt={project.title}
                      className="w-full h-full object-cover object-center hover:scale-105 transition-transform duration-700"
                      initial={{ scale: 1.1 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.6 }}
                    />
                    {/* Enhanced gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/40 to-slate-900/10" />
                    <div className="absolute inset-0 bg-gradient-to-r from-slate-900/20 via-transparent to-slate-900/20" />

                    {/* Close Button */}
                    <motion.button
                      whileHover={{ scale: 1.1, rotate: 90 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={handleClose}
                      className="absolute top-4 right-4 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-red-500/50 transition-colors duration-300 z-10"
                    >
                      <motion.div
                        animate={{
                          rotate: isClosing ? 180 : 0,
                          scale: isClosing ? 0.8 : 1,
                        }}
                        transition={{ duration: 0.3 }}
                      >
                        <X size={20} />
                      </motion.div>
                    </motion.button>

                    {/* Project Title Overlay */}
                    <div className="absolute bottom-6 left-6 right-6">
                      <motion.h2
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className={`${
                          isDesktop
                            ? 'text-3xl md:text-4xl lg:text-5xl'
                            : 'text-2xl md:text-3xl'
                        } font-bold text-white mb-3 drop-shadow-lg`}
                      >
                        {project.title}
                      </motion.h2>

                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.25 }}
                        className="flex items-center gap-3 mb-3"
                      >
                        <motion.span
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.3 }}
                          className={`text-purple-300 ${
                            isDesktop ? 'text-base' : 'text-sm'
                          } font-medium bg-purple-500/30 px-4 py-2 rounded-full backdrop-blur-md border border-purple-400/30 shadow-lg`}
                        >
                          {project.category}
                        </motion.span>

                        {/* Status Badge */}
                        <motion.span
                          initial={{ y: 20, opacity: 0 }}
                          animate={{ y: 0, opacity: 1 }}
                          transition={{ delay: 0.35 }}
                          className={`${
                            project.status === 'completed'
                              ? 'text-green-300 bg-green-500/30 border-green-400/30'
                              : project.status === 'in-progress'
                              ? 'text-yellow-300 bg-yellow-500/30 border-yellow-400/30'
                              : 'text-blue-300 bg-blue-500/30 border-blue-400/30'
                          } ${
                            isDesktop ? 'text-sm' : 'text-xs'
                          } font-medium px-3 py-1 rounded-full backdrop-blur-md border shadow-lg capitalize`}
                        >
                          {project.status.replace('-', ' ')}
                        </motion.span>
                      </motion.div>

                      {/* Quick Info */}
                      <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.4 }}
                        className="flex items-center gap-4 text-gray-300"
                      >
                        <span
                          className={`${
                            isDesktop ? 'text-sm' : 'text-xs'
                          } flex items-center gap-1`}
                        >
                          <Calendar size={14} />
                          {project.duration}
                        </span>
                        <span
                          className={`${
                            isDesktop ? 'text-sm' : 'text-xs'
                          } flex items-center gap-1`}
                        >
                          <Code size={14} />
                          {project.technologies.length} Technologies
                        </span>
                      </motion.div>
                    </div>

                    {/* Image Loading Placeholder */}
                    <motion.div
                      className="absolute inset-0 bg-slate-800 flex items-center justify-center"
                      initial={{ opacity: 1 }}
                      animate={{ opacity: 0 }}
                      transition={{ delay: 0.3, duration: 0.3 }}
                    >
                      <div className="text-slate-600">
                        <Code size={48} />
                      </div>
                    </motion.div>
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
                  className={`grid ${
                    isDesktop ? 'grid-cols-4' : 'grid-cols-2'
                  } gap-4 mb-6`}
                >
                  <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Calendar className="text-purple-400" size={18} />
                      <span
                        className={`text-purple-400 font-medium ${
                          isDesktop ? 'text-base' : 'text-sm'
                        }`}
                      >
                        Duration
                      </span>
                    </div>
                    <p
                      className={`text-gray-300 ${
                        isDesktop ? 'text-base' : 'text-sm'
                      }`}
                    >
                      {project.duration}
                    </p>
                  </div>

                  <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="text-purple-400" size={18} />
                      <span
                        className={`text-purple-400 font-medium ${
                          isDesktop ? 'text-base' : 'text-sm'
                        }`}
                      >
                        Team
                      </span>
                    </div>
                    <p
                      className={`text-gray-300 ${
                        isDesktop ? 'text-base' : 'text-sm'
                      }`}
                    >
                      {project.teamSize}
                    </p>
                  </div>

                  {isDesktop && (
                    <>
                      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                        <div className="flex items-center gap-2 mb-2">
                          <Code className="text-purple-400" size={18} />
                          <span className="text-purple-400 font-medium text-base">
                            Status
                          </span>
                        </div>
                        <p className="text-gray-300 text-base capitalize">
                          {project.status.replace('-', ' ')}
                        </p>
                      </div>

                      <div className="bg-slate-800/50 p-4 rounded-xl border border-slate-700/50">
                        <div className="flex items-center gap-2 mb-2">
                          <Zap className="text-purple-400" size={18} />
                          <span className="text-purple-400 font-medium text-base">
                            Tech Stack
                          </span>
                        </div>
                        <p className="text-gray-300 text-base">
                          {project.technologies.length} Technologies
                        </p>
                      </div>
                    </>
                  )}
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
                  <p
                    className={`text-gray-300 leading-relaxed font-mono ${
                      isDesktop ? 'text-base' : 'text-sm'
                    }`}
                  >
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
                  <h3
                    className={`${
                      isDesktop ? 'text-xl' : 'text-lg'
                    } font-bold text-white mb-4`}
                  >
                    Key Features
                  </h3>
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
                        <span
                          className={`text-gray-300 ${
                            isDesktop ? 'text-base' : 'text-sm'
                          }`}
                        >
                          {feature}
                        </span>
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
                  <h3
                    className={`${
                      isDesktop ? 'text-xl' : 'text-lg'
                    } font-bold text-white mb-4 flex items-center gap-2`}
                  >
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
                        className={`bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-400 px-3 py-2 rounded-full ${
                          isDesktop ? 'text-base' : 'text-sm'
                        } font-medium border border-purple-500/30`}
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
                    <h3
                      className={`${
                        isDesktop ? 'text-xl' : 'text-lg'
                      } font-bold text-white mb-3`}
                    >
                      Challenges
                    </h3>
                    <p
                      className={`text-gray-300 ${
                        isDesktop ? 'text-base' : 'text-sm'
                      } leading-relaxed bg-slate-800/30 p-4 rounded-lg`}
                    >
                      {project.challenges}
                    </p>
                  </div>

                  <div>
                    <h3
                      className={`${
                        isDesktop ? 'text-xl' : 'text-lg'
                      } font-bold text-white mb-3`}
                    >
                      Key Learnings
                    </h3>
                    <p
                      className={`text-gray-300 ${
                        isDesktop ? 'text-base' : 'text-sm'
                      } leading-relaxed bg-slate-800/30 p-4 rounded-lg`}
                    >
                      {project.learnings}
                    </p>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BottomSheet;

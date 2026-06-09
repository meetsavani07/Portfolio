/* eslint-disable react-hooks/exhaustive-deps */
import {
  motion,
  AnimatePresence,
  type PanInfo,
  useDragControls,
} from "framer-motion";
import { useState, useEffect } from "react";
import { ArrowRight, X } from "lucide-react";
import type { Project } from "../constants/portfolio";
import defaultImage from "../assets/Gallery/none.png";
import { Link } from "react-router-dom";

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

  const dragControls = useDragControls();

  const galleryImages =
    project?.gallery ||
    (Array.isArray(project?.image)
      ? project.image
      : [project?.image || defaultImage]);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsDesktop(window.innerWidth >= 1024);
    };

    checkScreenSize();
    window.addEventListener("resize", checkScreenSize);
    document.body.style.overflow = isOpen ? "hidden" : "unset";

    return () => {
      window.removeEventListener("resize", checkScreenSize);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) handleClose();
    };

    if (isOpen) document.addEventListener("keydown", handleEscKey);
    return () => document.removeEventListener("keydown", handleEscKey);
  }, [isOpen]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 300);
  };

  const handleDrag = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    setIsDragging(true);
    setDragY(info.offset.y > 0 ? info.offset.y : info.offset.y * 0.1);
  };

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    setIsDragging(false);

    const shouldClose =
      info.offset.y > 200 ||
      (info.velocity.y > 800 && info.offset.y > 100) ||
      info.velocity.y > 1200;

    if (shouldClose) handleClose();
    else setDragY(0);
  };

  if (!project) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
          />

          {/* Container */}
          <div className="fixed inset-0 z-50 flex items-end px-4 sm:px-8">
            <motion.div
              drag={isDesktop ? false : "y"}
              dragControls={dragControls}
              dragListener={false}
              onDrag={handleDrag}
              onDragEnd={handleDragEnd}
              initial={{ y: isDesktop ? 0 : "100%", opacity: 0 }}
              animate={{
                y: isClosing ? "100%" : isDragging ? Math.max(0, dragY) : 0,
                opacity: 1,
                scale: isClosing ? 0.96 : 1,
              }}
              exit={{ y: "100%", opacity: 0, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 200, damping: 25 }}
              className={`w-full ${
                isDesktop ? "max-w-300 max-h-[85vh] mx-auto" : "max-h-[90vh]"
              } bg-[#0A0A0A] rounded-t-3xl shadow-inner shadow-white/20 overflow-hidden`}
            >
              {/* Drag Handle + Close */}
              <div
                className="relative flex items-center justify-center py-4 cursor-grab select-none touch-none"
                onPointerDown={(e) => dragControls.start(e)}
              >
                <div className="w-12 h-1.5 bg-slate-600 rounded-full" />

                <button
                  onClick={handleClose}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full text-white hover:text-red-800 hover:cursor-pointer flex items-center justify-center transition"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scroll Content */}
              <div
                className={`overflow-y-auto ${
                  isDesktop ? "max-h-[85vh]" : "max-h-[calc(90vh-60px)]"
                }`}
              >
                {/* Header Section */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="px-6 pt-6 pb-8 border-b border-white/10"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
                    {/* Left - Title & Description */}
                    <div className="md:col-span-2">
                      <h2 className="text-4xl sm:text-5xl font-bold text-[#E1E1E1] mb-4">
                        {project.title}
                      </h2>
                      <p className="text-gray-400 text-sm text-justify leading-relaxed max-w-2xl">
                        {project.description}
                      </p>
                    </div>

                    {/* Right - Meta Info in Grid */}
                    <div className="grid grid-cols-2 gap-6 text-sm">
                      <div>
                        <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Service
                        </span>
                        <p className="text-gray-300">{project.service}</p>
                      </div>
                      <div>
                        <span className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Tools
                        </span>
                        <p className="text-gray-300">
                          {project.technologies.slice(0, 2).join(", ")}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Client
                        </span>
                        <p className="text-gray-300">{project.client}</p>
                      </div>
                      <div>
                        <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                          Date
                        </span>
                        <p className="text-gray-300">{project.datetime}</p>
                      </div>
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="relative group inline-block"
                  >
                    <Link
                      to="/contact"
                      className="relative group h-10 sm:h-12 px-5 sm:px-7 py-2 sm:py-3 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full flex items-center gap-2 sm:gap-3 transition-all duration-300 font-semibold overflow-hidden"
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

                      <motion.span className="relative z-10 font-['Playfair_Display'] text-sm sm:text-base text-[#E1E1E1]">
                        Let's Talk
                      </motion.span>

                      <motion.div
                        className="relative z-10"
                        animate={{ x: [0, 3, 0] }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      >
                        <ArrowRight
                          size={14}
                          className="text-[#E1E1E1] sm:w-4 sm:h-4"
                        />
                      </motion.div>
                    </Link>
                  </motion.div>
                </motion.div>

                {/* Content Sections - Alternating Layout */}
                <div className="px-6 sm:px-8 py-8 space-y-12">
                  {/* Image 1 - Left, Introduction/Text - Right */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start"
                  >
                    <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                      <img
                        src={galleryImages[0] || defaultImage}
                        alt={`${project.title} - 1`}
                        className="w-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <h3 className="text-lg font-bold mb-4 bg-[#0A0A0A] shadow-inner shadow-white/20 p-2.5 w-fit text-center rounded-3xl">
                        <span className="text-gray-500 shrink-0 mr-2">•</span>
                        Introduction
                        <span className="text-gray-500 shrink-0 ml-2">•</span>
                      </h3>
                      <p className="text-gray-400 text-sm font-semibold leading-relaxed">
                        {project.introduction}
                      </p>
                      <p className="text-gray-400 text-sm font-semibold leading-relaxed mt-4">
                        {project.introduction2}
                      </p>
                    </div>
                  </motion.div>

                  {/* Image 2 - Right, Text - Left */}
                  {galleryImages.length > 1 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start"
                    >
                      <div className="flex flex-col justify-center md:order-2">
                        <h3 className="text-lg font-bold mb-4 bg-[#0A0A0A] shadow-inner shadow-white/20 p-2.5 w-fit text-center rounded-3xl">
                          <span className="text-gray-500 shrink-0 mr-2">•</span>
                          Problem
                          <span className="text-gray-500 shrink-0 ml-2">•</span>
                        </h3>
                        <p className="text-gray-400 text-sm font-semibold leading-relaxed">
                          {project.problem}
                        </p>
                      </div>
                      <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg md:order-3">
                        <img
                          src={galleryImages[1]}
                          alt={`${project.title} - 2`}
                          className="w-full object-cover"
                        />
                      </div>
                    </motion.div>
                  )}

                  {/* Image 3 - Left */}
                  {galleryImages.length > 2 && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.5 }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start"
                    >
                      <div className="rounded-2xl overflow-hidden border border-white/10 shadow-lg">
                        <img
                          src={galleryImages[2]}
                          alt={`${project.title} - 3`}
                          className="w-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col justify-center md:order-2">
                        <h3 className="text-lg font-bold mb-4 bg-[#0A0A0A] shadow-inner shadow-white/20 p-2.5 w-fit text-center rounded-3xl">
                          <span className="text-gray-500 shrink-0 mr-2">•</span>
                          Solution
                          <span className="text-gray-500 shrink-0 ml-2">•</span>
                        </h3>
                        <p className="text-gray-400 text-sm font-semibold leading-relaxed">
                          {project.solution}
                        </p>
                      </div>
                    </motion.div>
                  )}
                  {/* Bottom Spacing */}
                  <div className="pb-4" />
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BottomSheet;

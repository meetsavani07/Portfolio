/* eslint-disable react-hooks/exhaustive-deps */
import {
  motion,
  AnimatePresence,
  type PanInfo,
  useDragControls,
} from "framer-motion";
import { useState, useEffect } from "react";
import { X, Calendar, Users, Code, Zap } from "lucide-react";
import type { Project } from "../constants/portfolio";
import defaultImage from "../assets/Gallery/none.png";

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
    info: PanInfo
  ) => {
    setIsDragging(true);
    setDragY(info.offset.y > 0 ? info.offset.y : info.offset.y * 0.1);
  };

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo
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
          <div className="fixed inset-0 z-50 flex items-end lg:items-center px-4 sm:px-8 lg:px-16">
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
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-red-500/50 transition"
                  aria-label="Close"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Scroll Content */}
              <div
                className={`px-6 pb-8 overflow-y-auto ${
                  isDesktop ? "max-h-[85vh]" : "max-h-[calc(90vh-60px)]"
                }`}
              >
                {/* HERO */}
                <div
                  className={`grid gap-10 mb-12 ${
                    isDesktop ? "grid-cols-2 items-center" : "grid-cols-1"
                  }`}
                >
                  <div>
                    <h2
                      className={`font-bold text-[#E1E1E1] font-crimson mb-4 ${
                        isDesktop ? "text-4xl" : "text-2xl"
                      }`}
                    >
                      {project.title}
                    </h2>

                    <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xl text-justify">
                      {project.detailedDescription}
                    </p>

                    <div className="grid grid-cols-2 gap-6 mt-8 text-sm text-gray-400">
                      <div>
                        <span className="block text-gray-500">Client</span>
                        {project.category}
                      </div>
                      <div>
                        <span className="block text-gray-500">Service</span>
                        Web Design, Web Development
                      </div>
                    </div>
                  </div>

                  <div className="relative">
                    <div className="rounded-3xl p-4 shadow-inner shadow-white/20 bg-[#0A0A0A]">
                      <img
                        src={project.image || defaultImage}
                        alt={project.title}
                        className="rounded-2xl w-full object-cover"
                      />
                    </div>
                  </div>
                </div>

                {/* TECHNOLOGIES */}
                <div className="mb-10">
                  <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                    <Code size={20} /> Technologies Used
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-2 rounded-full text-sm bg-white/5 text-gray-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* DETAILS */}
                <div
                  className={`grid gap-4 mb-6 ${
                    isDesktop ? "grid-cols-4" : "grid-cols-2"
                  }`}
                >
                  <DetailCard icon={<Calendar />} label="Duration">
                    {project.duration}
                  </DetailCard>
                  <DetailCard icon={<Users />} label="Team">
                    {project.teamSize}
                  </DetailCard>
                  <DetailCard icon={<Code />} label="Status">
                    {project.status.replace("-", " ")}
                  </DetailCard>
                  <DetailCard icon={<Zap />} label="Tech Stack">
                    {project.technologies.length} Technologies
                  </DetailCard>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

const DetailCard = ({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) => (
  <div className="p-4 bg-[#0A0A0A] rounded-3xl shadow-inner shadow-white/20">
    <div className="flex items-center gap-2 mb-2 text-gray-400">
      {icon}
      <span className="font-medium text-sm">{label}</span>
    </div>
    <p className="text-gray-300 text-sm">{children}</p>
  </div>
);

export default BottomSheet;

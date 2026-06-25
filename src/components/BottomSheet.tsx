/* eslint-disable react-hooks/exhaustive-deps */
import {
  motion,
  AnimatePresence,
  type PanInfo,
  useDragControls,
  useMotionValue,
  useTransform,
} from "framer-motion";
import { useState, useEffect, useRef } from "react";
import { ArrowRight, X, Calendar, User, Wrench, Layers, ChevronLeft, ChevronRight, ChevronDown } from "lucide-react";
import type { Project } from "../constants/portfolio";
import defaultImage from "../assets/Gallery/none.png";
import { Link } from "react-router-dom";

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

const BottomSheet: React.FC<BottomSheetProps> = ({ isOpen, onClose, project }) => {
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [activeSection, setActiveSection] = useState<"intro" | "problem" | "solution">("intro");
  const [sliderDirection, setSliderDirection] = useState<1 | -1>(1);
  const [scrollY, setScrollY] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const dragControls = useDragControls();
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useTransform(mouseY, [-200, 200], [4, -4]);
  const rotateY = useTransform(mouseX, [-200, 200], [-4, 4]);

  const galleryImages =
    project?.gallery ||
    (Array.isArray(project?.image)
      ? project.image
      : [project?.image || defaultImage]);

  const hasMultipleImages = galleryImages.length > 1;

  useEffect(() => {
    const check = () => setIsDesktop(window.innerWidth >= 1024);
    check();
    window.addEventListener("resize", check);
    document.body.style.overflow = isOpen ? "hidden" : "unset";
    return () => {
      window.removeEventListener("resize", check);
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) handleClose();
    };
    if (isOpen) document.addEventListener("keydown", handleEsc);
    return () => document.removeEventListener("keydown", handleEsc);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setActiveImage(0);
      setActiveSection("intro");
      setScrollY(0);
      scrollRef.current?.scrollTo({ top: 0 });
    }
  }, [isOpen, project]);

  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => { setIsClosing(false); onClose(); }, 400);
  };

  const handleDrag = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(true);
    setDragY(info.offset.y > 0 ? info.offset.y : info.offset.y * 0.08);
  };

  const handleDragEnd = (_e: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    setIsDragging(false);
    if (info.offset.y > 180 || info.velocity.y > 900) handleClose();
    else setDragY(0);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktop) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    setScrollY(e.currentTarget.scrollTop);
  };

  const goToImage = (idx: number) => {
    setSliderDirection(idx > activeImage ? 1 : -1);
    setActiveImage(idx);
  };

  const prevImage = () => {
    const idx = (activeImage - 1 + galleryImages.length) % galleryImages.length;
    setSliderDirection(-1);
    setActiveImage(idx);
  };

  const nextImage = () => {
    const idx = (activeImage + 1) % galleryImages.length;
    setSliderDirection(1);
    setActiveImage(idx);
  };

  if (!project) return null;

  const sections = [
    { id: "intro" as const, label: "Overview", content: project.introduction, extra: project.introduction2 },
    { id: "problem" as const, label: "Challenge", content: project.problem },
    { id: "solution" as const, label: "Solution", content: project.solution },
  ];

  const metaItems = [
    { icon: Layers, label: "Service", value: project.service },
    { icon: Wrench, label: "Tools", value: project.technologies?.slice(0, 2).join(" · ") },
    { icon: User, label: "Client", value: project.client },
    { icon: Calendar, label: "Date", value: project.datetime },
  ];

  // Sheet open/close spring config
  const sheetSpring = { type: "tween" as const, duration: 0.55, ease: [0.32, 0.72, 0, 1] as [number,number,number,number] };
  const closeSpring = { type: "tween" as const, duration: 0.45, ease: [0.4, 0, 1, 1] as [number,number,number,number] };

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* Backdrop — fades in fast, fades out slightly slower */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-40"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            style={{
              background:
                "radial-gradient(ellipse at 50% 30%, rgba(255,255,255,0.03) 0%, rgba(0,0,0,0.85) 70%)",
            }}
            onClick={handleClose}
          />

          <div className="fixed inset-0 z-50 flex items-end lg:items-center justify-center px-0 lg:px-6">
            <motion.div
              key="sheet"
              drag={isDesktop ? false : "y"}
              dragControls={dragControls}
              dragListener={false}
              dragConstraints={{ top: 0 }}
              dragElastic={{ top: 0.05, bottom: 0.3 }}
              onDrag={handleDrag}
              onDragEnd={handleDragEnd}
              onMouseMove={handleMouseMove}
              onMouseLeave={handleMouseLeave}
              /* ── OPEN animation ── */
              initial={{
                y: "100%",
                opacity: 0,
              }}
              /* ── IDLE / DRAG state ── */
              animate={{
                y: isDragging ? Math.max(0, dragY) : isClosing ? "100%" : 0,
                opacity: 1,
              }}
              /* ── CLOSE animation ── */
              exit={{
                y: "100%",
                opacity: 0,
                transition: closeSpring,
              }}
              transition={isClosing ? closeSpring : sheetSpring}
              style={{ transformPerspective: 1200, transformStyle: "preserve-3d", rotateX: isDesktop ? rotateX : 0, rotateY: isDesktop ? rotateY : 0 }}
              className={`w-full bg-[#080808] border border-white/10 overflow-hidden
                ${isDesktop
                  ? "max-w-6xl rounded-3xl max-h-[90vh] shadow-[0_0_100px_rgba(255,255,255,0.05)]"
                  : "rounded-t-4xl max-h-[94vh] shadow-[0_-24px_80px_rgba(0,0,0,0.6)]"
                }`}
            >
              {/* ── TOP BAR ── */}
              <div
                className="relative flex items-center justify-between px-5 py-3.5 border-b border-white/8 select-none touch-none shrink-0 cursor-grab"
                onPointerDown={(e) => !isDesktop && dragControls.start(e)}
              >
                <div className="flex items-center gap-2">
                  <motion.span
                    animate={{ scale: [1, 1.4, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-1.5 h-1.5 rounded-full bg-green-500 block"
                  />
                  <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-gray-500">
                    {project.category ?? "Project"}
                  </span>
                </div>

                {!isDesktop && (
                  <div className="absolute left-1/2 -translate-x-1/2 w-8 h-0.5 bg-white/15 rounded-full" />
                )}

                <motion.button
                  onClick={handleClose}
                  aria-label="Close"
                  whileHover={{ scale: 1.1, backgroundColor: "rgba(255,255,255,0.12)" }}
                  whileTap={{ scale: 0.92 }}
                  className="w-8 h-8 rounded-full border border-white/10 bg-white/4 flex items-center justify-center transition-colors duration-200"
                >
                  <X size={13} className="text-gray-400" />
                </motion.button>
              </div>

              {/* ── SCROLLABLE BODY ── */}
              <div
                ref={scrollRef}
                onScroll={handleScroll}
                className={`overflow-y-auto overflow-x-hidden ${
                  isDesktop ? "max-h-[calc(90vh-52px)]" : "max-h-[calc(94vh-52px)]"
                }`}
              >

                {/* ── HERO (no parallax, clean static) ── */}
                <div className="relative h-64 sm:h-80 lg:h-96 overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={activeImage}
                      src={galleryImages[activeImage] || defaultImage}
                      alt={`${project.title} — featured visual`}
                      initial={{ opacity: 0, x: sliderDirection * 40 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: sliderDirection * -40 }}
                      transition={{ duration: 0.35 }}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                      style={{ filter: "brightness(0.52)" }}
                    />
                  </AnimatePresence>

                  {/* Overlays */}
                  <div className="absolute inset-0 bg-linear-to-t from-[#080808] via-[#080808]/30 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-linear-to-r from-[#080808]/50 via-transparent to-transparent pointer-events-none" />

                  {/* Arrow nav on hero — only if multiple images */}
                  {hasMultipleImages && (
                    <>
                      <motion.button
                        onClick={prevImage}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="Previous image"
                        className="absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 border border-white/15 flex items-center justify-center backdrop-blur-sm z-10"
                      >
                        <ChevronLeft size={14} className="text-white" />
                      </motion.button>
                      <motion.button
                        onClick={nextImage}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        aria-label="Next image"
                        className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/50 border border-white/15 flex items-center justify-center backdrop-blur-sm z-10"
                      >
                        <ChevronRight size={14} className="text-white" />
                      </motion.button>

                      {/* Dot indicators on hero */}
                      <div className="absolute bottom-22 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                        {galleryImages.map((_: string, i: number) => (
                          <button
                            key={i}
                            onClick={() => goToImage(i)}
                            aria-label={`Go to image ${i + 1}`}
                            className={`rounded-full transition-all duration-300 ${
                              activeImage === i
                                ? "w-5 h-1.5 bg-white"
                                : "w-1.5 h-1.5 bg-white/30 hover:bg-white/60"
                            }`}
                          />
                        ))}
                      </div>
                    </>
                  )}

                  {/* Title on hero */}
                  <div className="absolute bottom-0 left-0 right-0 px-6 sm:px-8 pb-6">
                    <motion.h2
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.18 }}
                      className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-black text-white leading-tight mb-1.5"
                    >
                      {project.title}
                    </motion.h2>
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.28 }}
                      className="text-gray-400 text-sm leading-relaxed max-w-xl line-clamp-2"
                    >
                      {project.description}
                    </motion.p>
                  </div>
                </div>

                {/* Scroll hint */}
                <AnimatePresence>
                  {scrollY < 10 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, y: [0, 5, 0] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                      className="flex justify-center -mt-2 mb-1 pointer-events-none"
                    >
                      <ChevronDown size={15} className="text-white/25" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── META CARDS ── */}
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.22 }}
                  className="px-6 sm:px-8 pt-6 pb-5 grid grid-cols-2 lg:grid-cols-4 gap-3"
                >
                  {metaItems.map(({ icon: Icon, label, value }) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-white/8 bg-white/3 p-4 hover:border-white/15 hover:bg-white/5 transition-all duration-300 group"
                    >
                      <div className="flex items-center gap-1.5 mb-2">
                        <Icon size={11} className="text-gray-600 group-hover:text-gray-400 transition-colors" />
                        <span className="text-[9px] font-mono tracking-[0.2em] uppercase text-gray-600">
                          {label}
                        </span>
                      </div>
                      <p className="text-gray-200 text-xs font-medium leading-snug truncate">
                        {value ?? "—"}
                      </p>
                    </div>
                  ))}
                </motion.div>

                {/* ── SEGMENTED TABS ── */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.28 }}
                  className="px-6 sm:px-8 mb-5"
                >
                  <div className="flex gap-1 p-1 bg-white/4 border border-white/8 rounded-2xl w-fit">
                    {sections.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setActiveSection(s.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                          activeSection === s.id
                            ? "bg-white text-black shadow-sm"
                            : "text-gray-500 hover:text-gray-300"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </motion.div>

                {/* ── SECTION CONTENT ── */}
                <AnimatePresence mode="wait">
                  {sections.map((s) =>
                    s.id === activeSection ? (
                      <motion.div
                        key={s.id}
                        initial={{ opacity: 0, x: 14 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -14 }}
                        transition={{ duration: 0.22 }}
                        className="px-6 sm:px-8 mb-8 grid grid-cols-1 lg:grid-cols-2 gap-6 items-start"
                      >
                        <div>
                          <p className="text-[9px] font-mono tracking-[0.25em] uppercase text-gray-600 mb-3">
                            {s.label}
                          </p>
                          <p className="text-gray-300 text-sm leading-[1.9]">
                            {s.content ?? "—"}
                          </p>
                          {s.extra && (
                            <p className="text-gray-500 text-sm leading-[1.9] mt-4">
                              {s.extra}
                            </p>
                          )}
                        </div>
                        {(() => {
                          const imgIdx = s.id === "intro" ? 0 : s.id === "problem" ? 1 : 2;
                          const img = galleryImages[imgIdx];
                          return img ? (
                            <motion.div
                              whileHover={{ scale: 1.015 }}
                              transition={{ duration: 0.25 }}
                              className="rounded-2xl overflow-hidden border border-white/10 cursor-pointer"
                              onClick={() => goToImage(imgIdx)}
                            >
                              <img
                                src={img}
                                alt={`${project.title} — ${s.label}`}
                                className="w-full object-cover"
                              />
                            </motion.div>
                          ) : null;
                        })()}
                      </motion.div>
                    ) : null
                  )}
                </AnimatePresence>

                {/* ── IMAGE SLIDER (only for projects with multiple images) ── */}
                {hasMultipleImages && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.38 }}
                    className="px-6 sm:px-8 mb-8"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <p className="text-[9px] font-mono tracking-[0.25em] uppercase text-gray-600">
                        Project Gallery
                      </p>
                      <span className="text-[9px] font-mono text-gray-700">
                        {activeImage + 1} / {galleryImages.length}
                      </span>
                    </div>

                    {/* Main slider viewport */}
                    <div className="relative rounded-2xl overflow-hidden border border-white/10 mb-3">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.img
                          key={`slider-${activeImage}`}
                          src={galleryImages[activeImage]}
                          alt={`${project.title} — image ${activeImage + 1}`}
                          initial={{ opacity: 0, x: sliderDirection * 60 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: sliderDirection * -60 }}
                          transition={{ duration: 0.3 }}
                          className="w-full object-cover max-h-80 rounded-2xl"
                        />
                      </AnimatePresence>

                      {/* Prev / Next over slider */}
                      <button
                        onClick={prevImage}
                        aria-label="Previous"
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-white/15 backdrop-blur-sm flex items-center justify-center hover:bg-black/80 transition-all duration-200"
                      >
                        <ChevronLeft size={15} className="text-white" />
                      </button>
                      <button
                        onClick={nextImage}
                        aria-label="Next"
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/60 border border-white/15 backdrop-blur-sm flex items-center justify-center hover:bg-black/80 transition-all duration-200"
                      >
                        <ChevronRight size={15} className="text-white" />
                      </button>
                    </div>

                    {/* Thumbnail strip */}
                    <div className="flex gap-2 overflow-x-auto pb-1">
                      {galleryImages.map((img: string, i: number) => (
                        <motion.button
                          key={i}
                          onClick={() => goToImage(i)}
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                          aria-label={`View image ${i + 1}`}
                          className={`relative shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-250 ${
                            activeImage === i
                              ? "border-white/60 shadow-[0_0_12px_rgba(255,255,255,0.12)]"
                              : "border-transparent opacity-50 hover:opacity-80"
                          }`}
                        >
                          <img
                            src={img}
                            alt={`Thumbnail ${i + 1}`}
                            className="w-16 h-12 object-cover"
                          />
                        </motion.button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* ── BOTTOM CTA ── */}
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.45 }}
                  className="mx-6 sm:mx-8 mb-8 rounded-2xl border border-white/8 bg-white/3 p-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
                >
                  <div>
                    <p className="text-white text-sm font-semibold mb-1">
                      Want something like this?
                    </p>
                    <p className="text-gray-600 text-xs font-mono">
                      Let's build your next project together.
                    </p>
                  </div>
                  <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.96 }} className="shrink-0">
                    <Link
                      to="/contact"
                      className="relative group h-11 px-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 hover:bg-white/10 hover:border-white/30 transition-all duration-250 overflow-hidden"
                    >
                      <motion.div
                        className="absolute inset-0 bg-linear-to-r from-transparent via-white/10 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 0.5 }}
                      />
                      <span className="relative z-10 font-merriweather text-xs text-gray-300">
                        Start a Project
                      </span>
                      <motion.div
                        className="relative z-10"
                        animate={{ x: [0, 3, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <ArrowRight size={12} className="text-gray-500" />
                      </motion.div>
                    </Link>
                  </motion.div>
                </motion.div>

                <div className="pb-6" />
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BottomSheet;
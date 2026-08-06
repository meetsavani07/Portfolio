import {
  motion,
  AnimatePresence,
  type PanInfo,
  useDragControls,
  useReducedMotion,
  // useScroll,
  // useTransform,
} from "framer-motion";
import { useState, useEffect, useRef } from "react";
import {
  ArrowRight,
  X,
  Calendar,
  User,
  Wrench,
  Layers,
  ChevronDown,
  ZoomIn,
  ArrowLeft,
} from "lucide-react";
import type { Project } from "../constants/portfolio";
import defaultImage from "../assets/Gallery/none.png";
import { Link } from "react-router-dom";

/* ─── easing ─── */
const E_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const sheetAnim = {
  type: "tween" as const,
  duration: 0.55,
  ease: [0.32, 0.72, 0, 1] as [number, number, number, number],
};
const closeAnim = {
  type: "tween" as const,
  duration: 0.45,
  ease: [0.4, 0, 1, 1] as [number, number, number, number],
};

/* ─── types ─── */
type SectionId = "intro" | "problem" | "solution";

interface BottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  project: Project | null;
}

/* ══════════════════════════════════════════
   INNER LIGHTBOX
══════════════════════════════════════════ */
const Lightbox: React.FC<{ src: string; onClose: () => void }> = ({
  src,
  onClose,
}) => {
  useEffect(() => {
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
  }, [onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 z-530 bg-black/92 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.button
        onClick={onClose}
        aria-label="Close fullscreen image"
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.92 }}
        className="absolute top-4 right-4 w-9 h-9 rounded-full border border-white/20 bg-white/5 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
      >
        <X size={14} className="text-white" />
      </motion.button>
      <motion.img
        src={src}
        alt="Fullscreen view"
        initial={{ scale: 0.93, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.93, opacity: 0 }}
        transition={{ duration: 0.25, ease: E_OUT }}
        className="max-w-full max-h-[90vh] object-contain rounded-xl"
        onClick={(e) => e.stopPropagation()}
      />
    </motion.div>
  );
};

/* ══════════════════════════════════════════
   SCROLL PROGRESS BAR
   Scoped to the scrollable div via ref
══════════════════════════════════════════ */
const SheetProgress: React.FC<{
  scrollRef: React.RefObject<HTMLDivElement>;
}> = ({ scrollRef }) => {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const update = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      const max = scrollHeight - clientHeight;
      setPct(max > 0 ? scrollTop / max : 0);
    };
    el.addEventListener("scroll", update, { passive: true });
    return () => el.removeEventListener("scroll", update);
  }, [scrollRef]);

  return (
    <div
      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white/6"
      aria-hidden="true"
    >
      <motion.div
        className="h-full bg-white/50 origin-left"
        style={{ scaleX: pct, transformOrigin: "left" }}
      />
    </div>
  );
};

/* ══════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════ */
const BottomSheet: React.FC<BottomSheetProps> = ({
  isOpen,
  onClose,
  project,
}) => {
  const prefersRM = useReducedMotion();

  /* ── drag state ── */
  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const dragControls = useDragControls();

  /* ── ui state ── */
  const [isDesktop, setIsDesktop] = useState(false);
  const [activeImage, setActiveImage] = useState(0);
  const [activeSection, setActiveSection] = useState<SectionId>("intro");
  const [scrolled, setScrolled] = useState(false);
  const [lightboxSrc, setLightboxSrc] = useState<string | null>(null);

  const scrollRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  /* gallery */
  const galleryImages: string[] =
    project?.gallery ||
    (Array.isArray(project?.image)
      ? project!.image
      : [project?.image || defaultImage]);
  const hasMultipleImages = galleryImages.length > 1;

  /* ── effects ── */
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
    const fn = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !lightboxSrc) handleClose();
    };
    if (isOpen) document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, lightboxSrc]);

  useEffect(() => {
    if (isOpen) {
      setActiveImage(0);
      setActiveSection("intro");
      setScrolled(false);
      setLightboxSrc(null);
      scrollRef.current?.scrollTo({ top: 0 });
    }
  }, [isOpen, project]);

  /* ── handlers ── */
  const handleClose = () => {
    setIsClosing(true);
    setTimeout(() => {
      setIsClosing(false);
      onClose();
    }, 400);
  };

  const handleDrag = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    setIsDragging(true);
    setDragY(info.offset.y > 0 ? info.offset.y : info.offset.y * 0.08);
  };

  const handleDragEnd = (
    _e: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    setIsDragging(false);
    if (info.offset.y > 180 || info.velocity.y > 900) handleClose();
    else setDragY(0);
  };

  const sectionImageIdx: Record<SectionId, number> = {
    intro: 0,
    problem: 1,
    solution: 2,
  };

  if (!project) return null;

  /* ── data ── */
  const sections: {
    id: SectionId;
    label: string;
    eyebrow: string;
    content: string | undefined;
    extra?: string;
  }[] = [
    {
      id: "intro",
      label: "Overview",
      eyebrow: "01 — Overview",
      content: project.introduction,
      extra: project.introduction2,
    },
    {
      id: "problem",
      label: "Challenge",
      eyebrow: "02 — Challenge",
      content: project.problem,
    },
    {
      id: "solution",
      label: "Solution",
      eyebrow: "03 — Solution",
      content: project.solution,
    },
  ];

  const metaItems = [
    { icon: Layers, label: "Service", value: project.service },
    {
      icon: Wrench,
      label: "Tools",
      value: project.technologies?.slice(0, 2).join(" · "),
    },
    { icon: User, label: "Client", value: project.client },
    { icon: Calendar, label: "Date", value: project.datetime },
  ];

  /* ── animation helpers ── */
  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: prefersRM ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: prefersRM ? 0.01 : 0.45, ease: E_OUT },
  });

  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          {/* ── BACKDROP ── */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-510"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              background:
                "radial-gradient(ellipse at 50% 20%, rgba(255,255,255,0.02) 0%, rgba(0,0,0,0.88) 70%)",
            }}
            onClick={handleClose}
          />

          <div className="fixed inset-0 z-520 flex items-end lg:items-center justify-center px-0 lg:px-6">
            <motion.div
              key="sheet"
              drag={isDesktop ? false : "y"}
              dragControls={dragControls}
              dragListener={false}
              dragConstraints={{ top: 0 }}
              dragElastic={{ top: 0.05, bottom: 0.3 }}
              onDrag={handleDrag}
              onDragEnd={handleDragEnd}
              initial={{ y: "100%", opacity: 0 }}
              animate={{
                y: isDragging ? Math.max(0, dragY) : isClosing ? "100%" : 0,
                opacity: 1,
              }}
              exit={{ y: "100%", opacity: 0, transition: closeAnim }}
              transition={isClosing ? closeAnim : sheetAnim}
              className={`w-full bg-[#080808] border border-white/9 overflow-hidden ${
                isDesktop
                  ? "max-w-6xl rounded-3xl max-h-[92vh] shadow-[0_0_120px_rgba(0,0,0,0.9)]"
                  : "rounded-t-[28px] max-h-[96vh] shadow-[0_-32px_80px_rgba(0,0,0,0.7)]"
              }`}
            >
              {/* ═══════════════════════════════════════
                  TOP BAR — drag handle + category + close
              ═══════════════════════════════════════ */}
              <div
                className="relative flex items-center justify-between px-5 py-3.5 border-b border-white/[0.07] select-none touch-none shrink-0 cursor-grab"
                onPointerDown={(e) => !isDesktop && dragControls.start(e)}
              >
                {/* Left: pulse dot + category */}
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0 motion-safe:animate-pulse"
                    aria-hidden="true"
                  />
                  <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-gray-500">
                    {project.category ?? "Project"}
                  </span>
                </div>

                {/* Centre drag pill — mobile only */}
                {!isDesktop && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 w-8 h-0.75 bg-white/12 rounded-full"
                    aria-hidden="true"
                  />
                )}

                {/* Right: close */}
                <motion.button
                  onClick={handleClose}
                  aria-label="Close case study"
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgba(255,255,255,0.1)",
                  }}
                  whileTap={{ scale: 0.92 }}
                  className="w-8 h-8 rounded-full border border-white/10 bg-white/4 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <X size={13} className="text-gray-400" />
                </motion.button>

                {/* Reading progress scoped to inner scroll */}
                <SheetProgress scrollRef={scrollRef} />
              </div>

              {/* ═══════════════════════════════════════
                  SCROLLABLE BODY
              ═══════════════════════════════════════ */}
              <div
                ref={scrollRef}
                onScroll={(e) => setScrolled(e.currentTarget.scrollTop > 10)}
                className={`overflow-y-auto overflow-x-hidden ${
                  isDesktop
                    ? "max-h-[calc(92vh-52px)]"
                    : "max-h-[calc(96vh-52px)]"
                }`}
              >
                {/* ── CINEMATIC HERO ── */}
                <div
                  ref={heroRef}
                  className="relative overflow-hidden"
                  style={{ height: isDesktop ? "26rem" : "16rem" }}
                >
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.img
                      key={activeImage}
                      src={galleryImages[activeImage] || defaultImage}
                      alt={`${project.title} — hero`}
                      initial={{ opacity: 0, scale: prefersRM ? 1 : 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.45, ease: E_OUT }}
                      className="absolute inset-0 w-full h-full object-cover object-center"
                      style={{ filter: "brightness(0.42)" }}
                    />
                  </AnimatePresence>

                  {/* Gradient masks */}
                  <div className="absolute inset-0 bg-linear-to-t from-[#080808] via-[#080808]/20 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-linear-to-r from-[#080808]/60 via-transparent to-transparent pointer-events-none" />

                  {/* Title block */}
                  <div className="absolute bottom-0 left-0 right-0 px-6 sm:px-8 lg:px-12 pb-6 lg:pb-8">
                    <motion.p
                      {...fadeUp(0.1)}
                      className="text-[10px] font-mono tracking-[0.26em] uppercase text-gray-400 mb-2"
                    >
                      Case Study
                    </motion.p>
                    {/* gate 38a — no italic heading */}
                    <motion.h2
                      {...fadeUp(0.18)}
                      className="font-playfair font-black text-white tracking-tight leading-[1.06]
                        text-[clamp(1.6rem,5vw,3rem)] mb-2"
                    >
                      {project.title}
                    </motion.h2>
                    {project.description && (
                      <motion.p
                        {...fadeUp(0.26)}
                        className="text-gray-300 font-merriweather text-[13px] sm:text-sm lg:text-base leading-[1.75] lg:leading-[1.7] max-w-xl line-clamp-2"
                      >
                        {project.description}
                      </motion.p>
                    )}
                  </div>

                  {/* Fullscreen hint on hero image */}
                  <motion.button
                    onClick={() =>
                      setLightboxSrc(galleryImages[activeImage] || defaultImage)
                    }
                    aria-label="View image fullscreen"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    className="absolute top-4 right-4 w-8 h-8 rounded-full bg-black/50 border border-white/20 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    <ZoomIn size={13} className="text-white/70" />
                  </motion.button>
                </div>

                {/* Scroll hint */}
                <AnimatePresence>
                  {!scrolled && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1, y: [0, 5, 0] }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.4, repeat: Infinity }}
                      className="flex justify-center -mt-1 mb-1 pointer-events-none"
                      aria-hidden="true"
                    >
                      <ChevronDown size={14} className="text-white/20" />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ── META CARDS ── */}
                <motion.div
                  {...fadeUp(0.22)}
                  className="px-5 sm:px-8 lg:px-12 pt-5 lg:pt-7 pb-5 lg:pb-7 grid grid-cols-2 lg:grid-cols-4 gap-2.5 lg:gap-4"
                >
                  {metaItems.map(({ icon: Icon, label, value }) =>
                    value ? (
                      <div
                        key={label}
                        className="rounded-xl border border-white/[0.07] hover:border-white/[0.14] bg-white/2 hover:bg-white/4 p-3.5 transition-all duration-200 group"
                      >
                        <div className="flex items-center gap-1.5 mb-2">
                          <Icon
                            size={10}
                            aria-hidden="true"
                            className="text-gray-600 group-hover:text-gray-400 transition-colors"
                          />
                          <span className="text-[9px] font-mono tracking-[0.22em] uppercase text-gray-600">
                            {label}
                          </span>
                        </div>
                        <p className="text-gray-200 text-[12px] lg:text-sm font-medium leading-snug truncate">
                          {value}
                        </p>
                      </div>
                    ) : null,
                  )}
                </motion.div>

                {/* ── SECTION TABS ── */}
                <motion.div
                  {...fadeUp(0.28)}
                  className="px-5 sm:px-8 lg:px-12 mb-6"
                >
                  {/* Pill group */}
                  <div className="flex gap-1 p-1 bg-white/3 border border-white/[0.07] rounded-2xl w-fit">
                    {sections.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setActiveSection(s.id)}
                        className={`
                          relative px-4 py-2 rounded-xl text-[12px] font-semibold font-mono
                          tracking-wider transition-all duration-200
                          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40
                          ${
                            activeSection === s.id
                              ? "bg-white text-[#080808] shadow-sm"
                              : "text-gray-500 hover:text-gray-300"
                          }
                        `}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </motion.div>

                {/* ── SECTION CONTENT — editorial alternating grid ── */}
                <AnimatePresence mode="wait">
                  {sections.map((s) =>
                    s.id === activeSection ? (
                      <motion.div
                        key={s.id}
                        initial={{ opacity: 0, y: prefersRM ? 0 : 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: prefersRM ? 0 : -8 }}
                        transition={{ duration: 0.28, ease: E_OUT }}
                        className="px-5 sm:px-8 lg:px-12 mb-8"
                      >
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-14 items-start">
                          {/* Text column */}
                          <div>
                            {/* Section eyebrow with hairline */}
                            <div className="flex items-center gap-3 mb-5">
                              <span className="text-[10px] font-mono text-gray-600 shrink-0">
                                {s.eyebrow}
                              </span>
                              <div
                                className="h-px flex-1 bg-white/6"
                                aria-hidden="true"
                              />
                            </div>

                            <p className="text-gray-300 font-merriweather text-[13px] sm:text-sm lg:text-base leading-[1.9] lg:leading-[1.85] mb-4">
                              {s.content ?? "—"}
                            </p>
                            {s.extra && (
                              <p className="text-gray-500 font-merriweather text-[13px] lg:text-sm leading-[1.9] lg:leading-[1.85]">
                                {s.extra}
                              </p>
                            )}
                          </div>

                          {/* Image column — with lightbox */}
                          {(() => {
                            const img = galleryImages[sectionImageIdx[s.id]];
                            return img ? (
                              <motion.button
                                whileHover={prefersRM ? {} : { scale: 1.015 }}
                                transition={{ duration: 0.22, ease: E_OUT }}
                                onClick={() => setLightboxSrc(img)}
                                className="rounded-2xl overflow-hidden border border-white/8 hover:border-white/18 transition-colors duration-200 w-full block relative group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                                aria-label={`Enlarge ${s.label} image`}
                              >
                                <img
                                  src={img}
                                  alt={`${project.title} — ${s.label}`}
                                  loading="lazy"
                                  className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                                />
                                {/* Zoom overlay on hover */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
                                  <ZoomIn
                                    size={22}
                                    className="text-white opacity-0 group-hover:opacity-80 transition-opacity duration-200"
                                    aria-hidden="true"
                                  />
                                </div>
                              </motion.button>
                            ) : null;
                          })()}
                        </div>
                      </motion.div>
                    ) : null,
                  )}
                </AnimatePresence>

                {/* ── GALLERY STRIP — multiple images only ── */}
                {hasMultipleImages && (
                  <motion.div
                    {...fadeUp(0.35)}
                    className="px-5 sm:px-8 lg:px-12 mb-8"
                  >
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-gray-600 shrink-0">
                        Project Gallery
                      </span>
                      <div
                        className="h-px flex-1 bg-white/6"
                        aria-hidden="true"
                      />
                      <span className="text-[10px] font-mono text-gray-700 shrink-0">
                        {activeImage + 1} / {galleryImages.length}
                      </span>
                    </div>

                    {/* Thumbnail row */}
                    <div className="flex gap-2 overflow-x-auto pb-2 mb-4">
                      {galleryImages.map((img, i) => (
                        <motion.button
                          key={i}
                          onClick={() => setActiveImage(i)}
                          whileHover={prefersRM ? {} : { scale: 1.04 }}
                          whileTap={prefersRM ? {} : { scale: 0.96 }}
                          aria-label={`View image ${i + 1} of ${galleryImages.length}`}
                          className={`
                            shrink-0 rounded-xl overflow-hidden border-2 transition-all duration-200
                            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40
                            ${
                              activeImage === i
                                ? "border-white/60 opacity-100 shadow-[0_0_10px_rgba(255,255,255,0.1)]"
                                : "border-transparent opacity-40 hover:opacity-70"
                            }
                          `}
                        >
                          <img
                            src={img}
                            alt={`Thumbnail ${i + 1}`}
                            loading="lazy"
                            className="w-16 h-12 sm:w-20 sm:h-14 object-cover"
                          />
                        </motion.button>
                      ))}
                    </div>

                    {/* Main viewer */}
                    <div className="rounded-2xl overflow-hidden border border-white/8 relative group cursor-zoom-in">
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.img
                          key={`gallery-main-${activeImage}`}
                          src={galleryImages[activeImage]}
                          alt={`${project.title} — image ${activeImage + 1}`}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.28 }}
                          className="w-full object-contain"
                          onClick={() =>
                            setLightboxSrc(galleryImages[activeImage])
                          }
                        />
                      </AnimatePresence>
                      {/* Prev / Next image arrows */}
                      {hasMultipleImages && (
                        <>
                          <button
                            onClick={() =>
                              setActiveImage((i) => Math.max(0, i - 1))
                            }
                            aria-label="Previous image"
                            disabled={activeImage === 0}
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 disabled:opacity-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                          >
                            <ArrowLeft size={13} className="text-white" />
                          </button>
                          <button
                            onClick={() =>
                              setActiveImage((i) =>
                                Math.min(galleryImages.length - 1, i + 1),
                              )
                            }
                            aria-label="Next image"
                            disabled={activeImage === galleryImages.length - 1}
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 disabled:opacity-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                          >
                            <ArrowRight size={13} className="text-white" />
                          </button>
                        </>
                      )}
                    </div>
                  </motion.div>
                )}

                {/* ── BOTTOM CTA ── full-width editorial ── */}
                <motion.div
                  {...fadeUp(0.42)}
                  className="mx-5 sm:mx-8 lg:mx-12 mb-8 rounded-2xl border border-white/[0.07] bg-white/2 p-6 lg:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5"
                >
                  <div>
                    <p className="text-[10px] font-mono tracking-widest uppercase text-gray-500 mb-2">
                      Want something like this?
                    </p>
                    {/* gate 38a — no italic heading */}
                    <p className="text-white text-sm sm:text-base font-playfair font-semibold leading-snug mb-1">
                      Let's build your next project{" "}
                      <span className="text-gray-400 font-normal">
                        together
                      </span>
                    </p>
                    <p className="text-gray-600 text-[12px] font-mono">
                      Share your vision — I'll come back with a clear plan.
                    </p>
                  </div>

                  <motion.div
                    whileHover={prefersRM ? {} : { scale: 1.04 }}
                    whileTap={prefersRM ? {} : { scale: 0.96 }}
                    className="shrink-0"
                  >
                    <Link
                      to="/contact"
                      className="
                        inline-flex items-center gap-2.5 h-11 px-6
                        bg-[#E1E1E1] text-[#080808] rounded-full
                        font-playfair text-sm font-semibold
                        transition-all duration-200 hover:bg-white
                        focus-visible:outline-none focus-visible:ring-2
                        focus-visible:ring-white/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080808]
                        group
                      "
                    >
                      Start a Project
                      <ArrowRight
                        size={13}
                        aria-hidden="true"
                        className="transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </motion.div>
                </motion.div>

                <div className="pb-6" />
              </div>
            </motion.div>
          </div>

          {/* ── LIGHTBOX ── */}
          <AnimatePresence>
            {lightboxSrc && (
              <Lightbox
                src={lightboxSrc}
                onClose={() => setLightboxSrc(null)}
              />
            )}
          </AnimatePresence>
        </>
      )}
    </AnimatePresence>
  );
};

export default BottomSheet;

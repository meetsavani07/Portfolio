import {
  motion,
  AnimatePresence,
  type PanInfo,
  useDragControls,
  useReducedMotion,
} from "framer-motion";
import { useState, useEffect, useRef } from "react";
import {
  X,
  Clock,
  Eye,
  Calendar,
  Layers,
  ChevronDown,
  Plus,
  Minus,
} from "lucide-react";
import type { BlogArticle } from "../constants/blog";
import defaultImage from "../assets/Gallery/none.png";
import { ContentBlock } from "./BlogComponents";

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

type SectionId = "overview" | "article" | "faq";

interface BlogBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  article: BlogArticle | null;
}

const SheetProgress: React.FC<{
  scrollRef: React.RefObject<HTMLDivElement | null>;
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

const BlogBottomSheet: React.FC<BlogBottomSheetProps> = ({
  isOpen,
  onClose,
  article,
}) => {
  const prefersRM = useReducedMotion();

  const [dragY, setDragY] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const dragControls = useDragControls();

  const [isDesktop, setIsDesktop] = useState(false);
  const [activeSection, setActiveSection] = useState<SectionId>("overview");
  const [scrolled, setScrolled] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const scrollRef = useRef<HTMLDivElement>(null);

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
      if (e.key === "Escape") handleClose();
    };
    if (isOpen) document.addEventListener("keydown", fn);
    return () => document.removeEventListener("keydown", fn);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      setActiveSection("overview");
      setScrolled(false);
      setOpenFaq(0);
      scrollRef.current?.scrollTo({ top: 0 });
    }
  }, [isOpen, article]);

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

  if (!article) return null;

  const sections: { id: SectionId; label: string; eyebrow: string }[] = [
    { id: "overview", label: "Overview", eyebrow: "01 — Overview" },
    { id: "article", label: "Article", eyebrow: "02 — Full Article" },
    { id: "faq", label: "FAQ", eyebrow: "03 — FAQ" },
  ];

  const metaItems = [
    { icon: Layers, label: "Category", value: article.category },
    {
      icon: Clock,
      label: "Read Time",
      value: `${article.readingTime} min`,
    },
    {
      icon: Eye,
      label: "Views",
      value:
        article.views > 1000
          ? `${(article.views / 1000).toFixed(1)}k`
          : String(article.views),
    },
    {
      icon: Calendar,
      label: "Date",
      value: new Date(article.date).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    },
  ];

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: prefersRM ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: prefersRM ? 0.01 : 0.45, ease: E_OUT },
  });



  return (
    <AnimatePresence mode="wait">
      {isOpen && (
        <>
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-40"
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
              {/* TOP BAR */}
              <div
                className="relative flex items-center justify-between px-5 py-3.5 border-b border-white/[0.07] select-none touch-none shrink-0 cursor-grab"
                onPointerDown={(e) => !isDesktop && dragControls.start(e)}
              >
                <div className="flex items-center gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-green-500 shrink-0 motion-safe:animate-pulse"
                    aria-hidden="true"
                  />
                  <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-gray-500">
                    {article.category}
                  </span>
                </div>

                {!isDesktop && (
                  <div
                    className="absolute left-1/2 -translate-x-1/2 w-8 h-0.75 bg-white/12 rounded-full"
                    aria-hidden="true"
                  />
                )}

                <motion.button
                  onClick={handleClose}
                  aria-label="Close article preview"
                  whileHover={{
                    scale: 1.1,
                    backgroundColor: "rgba(255,255,255,0.1)",
                  }}
                  whileTap={{ scale: 0.92 }}
                  className="w-8 h-8 rounded-full border border-white/10 bg-white/4 flex items-center justify-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                >
                  <X size={13} className="text-gray-400" />
                </motion.button>

                <SheetProgress scrollRef={scrollRef} />
              </div>

              {/* SCROLLABLE BODY */}
              <div
                ref={scrollRef}
                onScroll={(e) =>
                  setScrolled(e.currentTarget.scrollTop > 10)
                }
                className={`overflow-y-auto overflow-x-hidden ${
                  isDesktop
                    ? "max-h-[calc(92vh-52px)]"
                    : "max-h-[calc(96vh-52px)]"
                }`}
              >
                {/* HERO */}
                <div
                  className="relative overflow-hidden"
                  style={{ height: isDesktop ? "26rem" : "16rem" }}
                >
                  <img
                    src={article.coverImage || defaultImage}
                    alt={article.title}
                    className="absolute inset-0 w-full h-full object-cover object-center"
                    style={{ filter: "brightness(0.42)" }}
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-[#080808] via-[#080808]/20 to-transparent pointer-events-none" />
                  <div className="absolute inset-0 bg-linear-to-r from-[#080808]/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-0 left-0 right-0 px-6 sm:px-8 lg:px-12 pb-6 lg:pb-8">
                    <motion.p
                      {...fadeUp(0.1)}
                      className="text-[10px] font-mono tracking-[0.26em] uppercase text-gray-400 mb-2"
                    >
                      Article Preview
                    </motion.p>
                    <motion.h2
                      {...fadeUp(0.18)}
                      className="font-playfair font-black text-white tracking-tight leading-[1.06] text-[clamp(1.6rem,5vw,3rem)] mb-2"
                    >
                      {article.title}
                    </motion.h2>
                    {article.description && (
                      <motion.p
                        {...fadeUp(0.26)}
                        className="text-gray-300 font-merriweather text-[13px] sm:text-sm lg:text-base leading-[1.75] lg:leading-[1.7] max-w-xl line-clamp-2"
                      >
                        {article.description}
                      </motion.p>
                    )}
                  </div>
                </div>

                {/* SCROLL HINT */}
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

                {/* META CARDS */}
                <motion.div
                  {...fadeUp(0.22)}
                  className="px-5 sm:px-8 lg:px-12 pt-5 lg:pt-7 pb-5 lg:pb-7 grid grid-cols-2 lg:grid-cols-4 gap-2.5 lg:gap-4"
                >
                  {metaItems.map(({ icon: Icon, label, value }) => (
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
                  ))}
                </motion.div>

                {/* SECTION TABS */}
                <motion.div
                  {...fadeUp(0.28)}
                  className="px-5 sm:px-8 lg:px-12 mb-6"
                >
                  <div className="flex gap-1 p-1 bg-white/3 border border-white/[0.07] rounded-2xl w-fit">
                    {sections.map((s) => (
                      <button
                        key={s.id}
                        onClick={() => setActiveSection(s.id)}
                        className={`relative px-4 py-2 rounded-xl text-[12px] font-semibold font-mono tracking-wider transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                          activeSection === s.id
                            ? "bg-white text-[#080808] shadow-sm"
                            : "text-gray-500 hover:text-gray-300"
                        }`}
                      >
                        {s.label}
                      </button>
                    ))}
                  </div>
                </motion.div>

                {/* SECTION CONTENT */}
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
                        <div className="flex items-center gap-3 mb-5">
                          <span className="text-[10px] font-mono text-gray-600 shrink-0">
                            {s.eyebrow}
                          </span>
                          <div
                            className="h-px flex-1 bg-white/6"
                            aria-hidden="true"
                          />
                        </div>

                        {s.id === "overview" && (
                          <div>
                            <p className="text-gray-300 font-merriweather text-[13px] sm:text-sm lg:text-base leading-[1.9] lg:leading-[1.85] mb-6">
                              {article.description}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {article.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="px-3 py-1 bg-[#0f0f0f] border border-white/10 rounded-full text-xs text-gray-400"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        )}

                        {s.id === "article" && (
                          <div>
                            {article.content.map((block, i) => (
                              <ContentBlock key={i} block={block} />
                            ))}
                          </div>
                        )}

                        {s.id === "faq" && (
                          <div className="space-y-3">
                            {article.faq.map((faq, i) => {
                              const isOpen = openFaq === i;
                              return (
                                <div
                                  key={i}
                                  className="rounded-xl border border-white/[0.07] bg-white/2 overflow-hidden"
                                >
                                  <button
                                    onClick={() =>
                                      setOpenFaq(isOpen ? null : i)
                                    }
                                    className="w-full flex items-center justify-between gap-4 p-4 text-left"
                                    aria-expanded={isOpen}
                                  >
                                    <span className="font-playfair text-sm font-bold text-white">
                                      {faq.question}
                                    </span>
                                    <div className="shrink-0 w-7 h-7 rounded-full bg-[#0f0f0f] border border-white/10 flex items-center justify-center">
                                      {isOpen ? (
                                        <Minus
                                          size={14}
                                          className="text-gray-300"
                                        />
                                      ) : (
                                        <Plus
                                          size={14}
                                          className="text-gray-300"
                                        />
                                      )}
                                    </div>
                                  </button>
                                  <AnimatePresence initial={false}>
                                    {isOpen && (
                                      <motion.div
                                        initial={{
                                          height: 0,
                                          opacity: 0,
                                        }}
                                        animate={{
                                          height: "auto",
                                          opacity: 1,
                                        }}
                                        exit={{
                                          height: 0,
                                          opacity: 0,
                                        }}
                                        transition={{
                                          duration: 0.3,
                                          ease: "easeInOut",
                                        }}
                                      >
                                        <p className="px-4 pb-4 text-sm text-gray-400 font-merriweather leading-relaxed">
                                          {faq.answer}
                                        </p>
                                      </motion.div>
                                    )}
                                  </AnimatePresence>
                                </div>
                              );
                            })}
                          </div>
                        )}
                      </motion.div>
                    ) : null,
                  )}
                </AnimatePresence>

                <div className="pb-6" />
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BlogBottomSheet;

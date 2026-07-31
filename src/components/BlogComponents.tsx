import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Sparkles,
  Clock,
  Eye,
  RefreshCw,
  Share2,
  Bookmark,
  Search,
  X,
  TrendingUp,
  Mail,
  Check,
  Linkedin,
  Twitter,
  Link2,
  Plus,
  Minus,
  ChevronUp,
  ChevronDown,
  Download,
  Type,
  Presentation,
  FileText,
  Palette,
  ShieldCheck,
  Lightbulb,
  TriangleAlert as AlertTriangle,
  CircleCheck as CheckCircle2,
  Info,
  Quote,
  Calendar,
  SquareCheck as CheckSquare,
} from "lucide-react";
import {
  FREE_RESOURCES,
  getCategoryCount,
  type BlogArticle,
  type BlogCategory,
  type BlogFAQ,
  type BlogTOCItem,
} from "../constants/blog";

/* ─────────────────────────────────────────────
   FeaturedArticle
───────────────────────────────────────────── */
export function FeaturedArticle({ article }: { article: BlogArticle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="group relative w-full"
    >
      <Link
        to={`/blog/${article.slug}`}
        className="block shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-500"
      >
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
          <div className="relative aspect-16/10 lg:aspect-auto lg:h-full overflow-hidden">
            <motion.img
              src={article.coverImage}
              alt={article.title}
              loading="lazy"
              className="w-full h-full object-cover"
              initial={{ scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.6, ease: "easeOut" }}
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A] via-transparent to-transparent opacity-60" />
            <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-md rounded-full border border-white/10">
              <Sparkles size={12} className="text-gray-300" />
              <span className="text-[10px] font-mono uppercase tracking-widest text-gray-300">
                Featured
              </span>
            </div>
            <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <button
                onClick={(e) => e.preventDefault()}
                className="w-8 h-8 bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 hover:border-white/20 transition-colors"
                aria-label="Bookmark article"
              >
                <Bookmark size={14} className="text-gray-300" />
              </button>
              <button
                onClick={(e) => e.preventDefault()}
                className="w-8 h-8 bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 hover:border-white/20 transition-colors"
                aria-label="Share article"
              >
                <Share2 size={14} className="text-gray-300" />
              </button>
            </div>
          </div>
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono uppercase tracking-widest text-gray-300">
                {article.category}
              </span>
              <span className="px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono text-gray-400">
                {article.difficulty}
              </span>
            </div>
            <h2 className="font-playfair text-2xl sm:text-3xl lg:text-4xl font-black leading-tight mb-4 text-[#E1E1E1]">
              {article.title}
            </h2>
            <p className="text-sm sm:text-base text-gray-400 font-merriweather leading-relaxed mb-6 line-clamp-3">
              {article.description}
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-6 text-xs text-gray-500 font-mono">
              <span className="flex items-center gap-1.5">
                <Clock size={12} /> {article.readingTime} min read
              </span>
              <span className="flex items-center gap-1.5">
                <Eye size={12} /> {article.views} views
              </span>
              {article.updated && (
                <span className="flex items-center gap-1.5">
                  <RefreshCw size={12} /> Updated{" "}
                  {new Date(article.updated).toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })}
                </span>
              )}
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-full bg-[#0f0f0f] border border-white/10 flex items-center justify-center">
                  <span className="text-xs font-bold text-gray-300">
                    {article.author.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-white font-medium">
                    {article.author.name}
                  </p>
                  <p className="text-xs text-gray-500">
                    {new Date(article.date).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <motion.div
                whileHover={{ x: 4 }}
                className="flex items-center gap-2 text-sm text-gray-400 group-hover:text-white transition-colors"
              >
                <span>Read article</span>
                <ArrowRight size={16} />
              </motion.div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   ArticleCard
───────────────────────────────────────────── */
interface ArticleCardProps {
  article: BlogArticle;
  index?: number;
  variant?: "standard" | "large";
}

export function ArticleCard({
  article,
  index = 0,
  variant = "standard",
}: ArticleCardProps) {
  const isLarge = variant === "large";
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay: (index % 3) * 0.1,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={{ y: -6 }}
      className={`group relative h-full ${isLarge ? "sm:col-span-2 lg:col-span-2" : ""}`}
    >
      <Link
        to={`/blog/${article.slug}`}
        className="block h-full shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl overflow-hidden border border-white/5 hover:border-white/10 transition-all duration-500"
      >
        <div
          className={`relative overflow-hidden ${isLarge ? "aspect-video" : "aspect-16/10"}`}
        >
          <motion.img
            src={article.coverImage}
            alt={article.title}
            loading="lazy"
            className="w-full h-full object-cover"
            initial={{ scale: 1 }}
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          />
          <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A] via-transparent to-transparent opacity-50" />
          <div className="absolute top-3 left-3">
            <span className="px-2.5 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] font-mono uppercase tracking-widest text-gray-300 border border-white/10">
              {article.category}
            </span>
          </div>
          <div className="absolute top-3 left-3 mt-7">
            <span className="px-2 py-0.5 bg-black/60 backdrop-blur-md rounded-full text-[9px] font-mono text-gray-400 border border-white/10">
              {article.difficulty}
            </span>
          </div>
          <button
            onClick={(e) => {
              e.preventDefault();
            }}
            className="absolute top-3 right-3 w-8 h-8 bg-black/60 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:border-white/20"
            aria-label="Bookmark article"
          >
            <Bookmark size={14} className="text-gray-300" />
          </button>
        </div>
        <div className="p-5 sm:p-6 flex flex-col">
          <h3
            className={`font-playfair font-bold leading-snug mb-2 text-[#E1E1E1] group-hover:text-white transition-colors ${isLarge ? "text-xl sm:text-2xl" : "text-lg sm:text-xl"}`}
          >
            {article.title}
          </h3>
          <p className="text-sm text-gray-400 font-merriweather leading-relaxed mb-4 line-clamp-2">
            {article.description}
          </p>
          <div className="mt-auto flex items-center justify-between pt-4 border-t border-white/5">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-full bg-[#0f0f0f] border border-white/10 flex items-center justify-center">
                <span className="text-[10px] font-bold text-gray-300">
                  {article.author.name.charAt(0)}
                </span>
              </div>
              <span className="text-xs text-gray-400">
                {article.author.name}
              </span>
            </div>
            <div className="flex items-center gap-3 text-xs text-gray-500">
              <span className="flex items-center gap-1">
                <Clock size={12} />
                {article.readingTime}m
              </span>
              <span className="flex items-center gap-1">
                <Eye size={12} />
                {article.views > 1000
                  ? `${(article.views / 1000).toFixed(1)}k`
                  : article.views}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-3 mt-3 text-xs text-gray-500 font-mono">
            <span className="flex items-center gap-1">
              <Calendar size={11} />
              {new Date(article.date).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
            {article.updated && (
              <span className="flex items-center gap-1 text-gray-600">
                <RefreshCw size={11} />
                {new Date(article.updated).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                })}
              </span>
            )}
          </div>
        </div>
      </Link>
    </motion.article>
  );
}

/* ─────────────────────────────────────────────
   SearchBar
───────────────────────────────────────────── */
export function SearchBar({
  value,
  onChange,
}: {
  value: string;
  onChange: (v: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (
        e.key === "/" &&
        document.activeElement?.tagName !== "INPUT" &&
        document.activeElement?.tagName !== "TEXTAREA"
      ) {
        e.preventDefault();
        inputRef.current?.focus();
      }
      if (e.key === "Escape" && value) {
        onChange("");
        inputRef.current?.blur();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [value, onChange]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="relative w-full max-w-xl mx-auto"
    >
      <div className="relative flex items-center shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-full border border-white/10 focus-within:border-white/20 transition-colors duration-300">
        <Search
          size={18}
          className="absolute left-5 text-gray-500 pointer-events-none"
        />
        <input
          ref={inputRef}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Search by title, keyword, topic, or category..."
          aria-label="Search articles"
          className="w-full bg-transparent pl-12 pr-20 py-3.5 text-sm text-white placeholder:text-gray-500 focus:outline-none font-merriweather"
        />
        {value ? (
          <button
            onClick={() => onChange("")}
            className="absolute right-4 w-6 h-6 flex items-center justify-center rounded-full hover:bg-white/10 transition-colors"
            aria-label="Clear search"
          >
            <X size={14} className="text-gray-400" />
          </button>
        ) : (
          <kbd className="absolute right-4 hidden sm:flex items-center justify-center w-7 h-5 rounded-md bg-[#0f0f0f] border border-white/10 text-[10px] font-mono text-gray-500">
            /
          </kbd>
        )}
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   CategoryPills
───────────────────────────────────────────── */
interface CategoryPillsProps {
  categories: { label: BlogCategory | "All"; icon: string }[];
  active: BlogCategory | "All";
  onSelect: (cat: BlogCategory | "All") => void;
}

export function CategoryPills({
  categories,
  active,
  onSelect,
}: CategoryPillsProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-wrap justify-center gap-2 sm:gap-3"
    >
      {categories.map((cat, i) => {
        const isActive = active === cat.label;
        const count = getCategoryCount(cat.label);
        return (
          <motion.button
            key={cat.label}
            onClick={() => onSelect(cat.label)}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.04 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 cursor-pointer flex items-center gap-2 ${isActive ? "text-[#0c0c0c]" : "text-gray-400 hover:text-white bg-[#0A0A0A] border border-white/10 hover:border-white/20"}`}
          >
            {isActive && (
              <motion.span
                layoutId="activeCategoryPill"
                className="absolute inset-0 rounded-full"
                style={{
                  background:
                    "linear-gradient(135deg, #f0f0f0 0%, #c8c8c8 100%)",
                  boxShadow: "0 2px 8px rgba(255,255,255,0.15)",
                }}
                transition={{ type: "spring", duration: 0.4, bounce: 0.15 }}
              />
            )}
            <span className="relative z-10">{cat.label}</span>
            <span
              className={`relative z-10 text-[10px] font-mono ${isActive ? "text-[#0c0c0c]/60" : "text-gray-600"}`}
            >
              {count}
            </span>
          </motion.button>
        );
      })}
    </motion.div>
  );
}


/* ─────────────────────────────────────────────
   PopularArticles
───────────────────────────────────────────── */
export function PopularArticles({ articles }: { articles: BlogArticle[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-6 border border-white/5"
    >
      <div className="flex items-center gap-2 mb-4">
        <TrendingUp size={16} className="text-gray-400" />
        <h3 className="font-playfair text-lg font-bold text-white">
          Popular Articles
        </h3>
      </div>
      <div className="space-y-3">
        {articles.map((article, i) => (
          <Link
            key={article.slug}
            to={`/blog/${article.slug}`}
            className="flex gap-3 group"
          >
            <span className="text-2xl font-playfair font-black text-gray-700 group-hover:text-gray-500 transition-colors leading-none">
              0{i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <h4 className="text-sm text-gray-300 group-hover:text-white transition-colors leading-snug line-clamp-2">
                {article.title}
              </h4>
              <p className="text-xs text-gray-500 mt-1 font-mono">
                {article.readingTime} min read · {article.views} views
              </p>
            </div>
          </Link>
        ))}
      </div>
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   Newsletter
───────────────────────────────────────────── */
export function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
      setTimeout(() => setSubmitted(false), 3000);
    }
  };
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-6 border border-white/5"
    >
      <h3 className="font-playfair text-lg font-bold text-white mb-2">
        Newsletter
      </h3>
      <p className="text-sm text-gray-400 font-merriweather leading-relaxed mb-4">
        Get notified when I publish new articles. No spam, ever.
      </p>
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="flex items-center gap-2 text-sm text-green-400"
        >
          <Check size={16} />
          <span>Subscribed. Thank you!</span>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="relative">
            <Mail
              size={16}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              aria-label="Email address"
              className="w-full bg-[#0f0f0f] border border-white/10 rounded-full pl-11 pr-4 py-2.5 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-white/20 transition-colors"
            />
          </div>
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="w-full py-2.5 rounded-full bg-linear-to-r from-gray-200 to-gray-400 text-[#0c0c0c] text-sm font-semibold hover:shadow-lg transition-shadow"
          >
            Subscribe
          </motion.button>
        </form>
      )}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   CTASection
───────────────────────────────────────────── */
interface CTASectionProps {
  title?: string;
  subtitle?: string;
  primaryButton?: { text: string; link: string };
  secondaryButton?: { text: string; link: string };
}

export function CTASection({
  title = "Need a designer who combines branding, UI/UX, and design strategy?",
  subtitle = "Let's build something your customers will remember.",
  primaryButton = { text: "Start a Project", link: "/contact" },
  secondaryButton = { text: "View Portfolio", link: "/portfolio" },
}: CTASectionProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="relative py-20 sm:py-24"
    >
      <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-10 sm:p-14 border border-white/5"
        >
          <h2 className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-4 text-[#E1E1E1]">
            {title}
          </h2>
          <p className="text-base sm:text-lg text-gray-400 font-merriweather mb-8 max-w-xl mx-auto">
            {subtitle}
          </p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <Link
                to={primaryButton.link}
                className="relative group h-12 px-7 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full flex items-center gap-3 transition-all duration-300 font-semibold overflow-hidden"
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
                <span className="relative z-10 font-['Playfair_Display'] text-sm text-[#E1E1E1]">
                  {primaryButton.text}
                </span>
                <motion.div
                  className="relative z-10"
                  animate={{ x: [0, 3, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                >
                  <ArrowRight size={15} className="text-[#E1E1E1]" />
                </motion.div>
              </Link>
            </motion.div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block"
            >
              <Link
                to={secondaryButton.link}
                className="h-12 px-7 bg-[#0A0A0A] border border-white/10 rounded-full flex items-center gap-2 transition-all duration-300 hover:border-white/20"
              >
                <span className="font-['Playfair_Display'] text-sm text-gray-300">
                  {secondaryButton.text}
                </span>
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}

/* ─────────────────────────────────────────────
   ResourceSection
───────────────────────────────────────────── */
const resourceIconMap: Record<string, typeof Download> = {
  CheckSquare,
  Search,
  Type,
  Presentation,
  FileText,
  Palette,
};

export function ResourceSection() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex items-center gap-3 mb-8"
      >
        <Download size={20} className="text-gray-400" />
        <h2 className="font-playfair text-xl sm:text-2xl font-bold text-white">
          Free Resources
        </h2>
        <div className="flex-1 h-px bg-linear-to-r from-white/10 to-transparent" />
      </motion.div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {FREE_RESOURCES.map((resource, i) => {
          const Icon = resourceIconMap[resource.icon] || Download;
          return (
            <motion.div
              key={resource.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 border border-white/5 hover:border-white/10 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0f0f0f] border border-white/10 flex items-center justify-center shrink-0 group-hover:border-white/20 transition-colors">
                  <Icon size={18} className="text-gray-300" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-playfair text-base font-bold text-white mb-1.5 group-hover:text-gray-200 transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-sm text-gray-400 font-merriweather leading-relaxed mb-3">
                    {resource.description}
                  </p>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500 group-hover:text-gray-300 transition-colors">
                    <span>Download</span>
                    <ArrowRight
                      size={12}
                      className="group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}

/* ─────────────────────────────────────────────
   FAQ
───────────────────────────────────────────── */
export function FAQ({ faqs }: { faqs: BlogFAQ[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="space-y-3">
      {faqs.map((faq, i) => {
        const isOpen = open === i;
        return (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl border border-white/5 overflow-hidden"
          >
            <button
              onClick={() => setOpen(isOpen ? null : i)}
              className="w-full flex items-center justify-between gap-4 p-5 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-playfair text-base sm:text-lg font-bold text-white">
                {faq.question}
              </span>
              <div className="shrink-0 w-8 h-8 rounded-full bg-[#0f0f0f] border border-white/10 flex items-center justify-center">
                {isOpen ? (
                  <Minus size={16} className="text-gray-300" />
                ) : (
                  <Plus size={16} className="text-gray-300" />
                )}
              </div>
            </button>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <p className="px-5 pb-5 text-sm text-gray-400 font-merriweather leading-relaxed">
                    {faq.answer}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  );
}

/* ─────────────────────────────────────────────
   ShareButtons
───────────────────────────────────────────── */
export function ShareButtons({ title, slug }: { title: string; slug: string }) {
  const [copied, setCopied] = useState(false);
  const url = `https://meet-savani.netlify.app/blog/${slug}`;
  const share = (platform: string) => {
    const text = encodeURIComponent(title);
    const links: Record<string, string> = {
      twitter: `https://twitter.com/intent/tweet?text=${text}&url=${encodeURIComponent(url)}`,
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
      email: `mailto:?subject=${text}&body=${encodeURIComponent(url)}`,
    };
    window.open(links[platform], "_blank", "noopener,noreferrer");
  };
  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };
  const buttons = [
    {
      icon: Twitter,
      label: "Share on Twitter",
      onClick: () => share("twitter"),
    },
    {
      icon: Linkedin,
      label: "Share on LinkedIn",
      onClick: () => share("linkedin"),
    },
    { icon: Mail, label: "Share via Email", onClick: () => share("email") },
  ];
  return (
    <div className="flex items-center gap-2">
      <span className="text-xs font-mono uppercase tracking-widest text-gray-500 mr-2">
        Share
      </span>
      {buttons.map((btn) => {
        const Icon = btn.icon;
        return (
          <motion.button
            key={btn.label}
            onClick={btn.onClick}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-9 h-9 rounded-full bg-[#0f0f0f] border border-white/10 flex items-center justify-center hover:border-white/20 transition-colors"
            aria-label={btn.label}
          >
            <Icon size={14} className="text-gray-300" />
          </motion.button>
        );
      })}
      <motion.button
        onClick={copyLink}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="w-9 h-9 rounded-full bg-[#0f0f0f] border border-white/10 flex items-center justify-center hover:border-white/20 transition-colors"
        aria-label="Copy link"
      >
        {copied ? (
          <Check size={14} className="text-green-400" />
        ) : (
          <Link2 size={14} className="text-gray-300" />
        )}
      </motion.button>
    </div>
  );
}

/* ─────────────────────────────────────────────
   TOC
───────────────────────────────────────────── */
interface TOCProps {
  items: BlogTOCItem[];
  activeId: string;
  onItemClick: (id: string) => void;
}

export function TOC({ items, activeId, onItemClick }: TOCProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [canScrollUp, setCanScrollUp] = useState(false);
  const [canScrollDown, setCanScrollDown] = useState(false);
  const { scrollYProgress } = useScroll();
  const progressY = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  useEffect(() => {
    const check = () => {
      const el = containerRef.current;
      if (!el) return;
      setCanScrollUp(el.scrollTop > 0);
      setCanScrollDown(el.scrollTop + el.clientHeight < el.scrollHeight - 2);
    };
    const el = containerRef.current;
    if (el) {
      el.addEventListener("scroll", check);
      check();
    }
    return () => el?.removeEventListener("scroll", check);
  }, [items]);

  const scrollBy = (dir: -1 | 1) =>
    containerRef.current?.scrollBy({ top: dir * 60, behavior: "smooth" });

  return (
    <div className="hidden lg:block sticky top-32 self-start">
      <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-5 border border-white/5">
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xs font-mono uppercase tracking-widest text-gray-400">
              Reading Progress
            </h3>
            <motion.div
              style={{ scaleX: progressY }}
              className="h-1 w-16 bg-gray-200 rounded-full origin-left"
            />
          </div>
        </div>
        <h3 className="text-xs font-mono uppercase tracking-widest text-gray-400 mb-3">
          Table of Contents
        </h3>
        <button
          onClick={() => scrollBy(-1)}
          disabled={!canScrollUp}
          className={`w-full flex justify-center py-1 rounded-lg mb-1 ${canScrollUp ? "text-gray-300 hover:bg-white/10" : "text-gray-600"}`}
        >
          <ChevronUp size={16} />
        </button>
        <div
          ref={containerRef}
          className="max-h-[calc(100vh-22rem)] overflow-y-auto space-y-1 scrollbar-hide"
          style={{ scrollbarWidth: "none" }}
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onItemClick(item.id)}
                className={`w-full text-left text-sm transition-all duration-200 cursor-pointer ${item.level === 3 ? "pl-4" : "pl-0"} ${isActive ? "text-white font-medium" : "text-gray-500 hover:text-gray-300"}`}
              >
                <span className="flex items-center gap-2">
                  {isActive && (
                    <motion.span
                      layoutId="tocActive"
                      className="w-1 h-4 bg-gray-200 rounded-full"
                    />
                  )}
                  <span className={isActive ? "" : "ml-5"}>{item.label}</span>
                </span>
              </button>
            );
          })}
        </div>
        <button
          onClick={() => scrollBy(1)}
          disabled={!canScrollDown}
          className={`w-full flex justify-center py-1 rounded-lg mt-1 ${canScrollDown ? "text-gray-300 hover:bg-white/10" : "text-gray-600"}`}
        >
          <ChevronDown size={16} />
        </button>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   ProgressBar
───────────────────────────────────────────── */
export function ProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });
  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-0.5 bg-gray-200 origin-left z-60"
    />
  );
}

/* ─────────────────────────────────────────────
   TrustSignalsBar (used on Blog listing)
───────────────────────────────────────────── */
export function TrustSignalsBar({ signals }: { signals: string[] }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-4 border-y border-white/5"
    >
      {signals.map((signal) => (
        <div key={signal} className="flex items-center gap-2">
          <ShieldCheck size={12} className="text-gray-500" />
          <span className="text-xs text-gray-400 font-mono">{signal}</span>
        </div>
      ))}
    </motion.div>
  );
}

/* ─────────────────────────────────────────────
   ContentBlock (used in BlogPost)
───────────────────────────────────────────── */
const calloutStyles: Record<
  string,
  { icon: typeof Info; bg: string; border: string; text: string }
> = {
  info: {
    icon: Info,
    bg: "bg-blue-500/5",
    border: "border-blue-500/20",
    text: "text-blue-300",
  },
  warning: {
    icon: AlertTriangle,
    bg: "bg-amber-500/5",
    border: "border-amber-500/20",
    text: "text-amber-300",
  },
  success: {
    icon: CheckCircle2,
    bg: "bg-green-500/5",
    border: "border-green-500/20",
    text: "text-green-300",
  },
  tip: {
    icon: Lightbulb,
    bg: "bg-gray-500/5",
    border: "border-gray-500/20",
    text: "text-gray-300",
  },
};

export function ContentBlock({
  block,
}: {
  block: import("../constants/blog").BlogBlock;
}) {
  switch (block.type) {
    case "paragraph":
      return (
        <p className="text-sm sm:text-base text-gray-300 font-merriweather leading-relaxed mb-6">
          {block.text}
        </p>
      );
    case "heading": {
      const Tag = (block.level === 3 ? "h3" : "h2") as "h2" | "h3";
      return (
        <Tag
          id={block.id}
          className={`scroll-mt-32 font-playfair font-bold text-[#E1E1E1] mb-4 mt-10 ${block.level === 3 ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"}`}
        >
          {block.text}
        </Tag>
      );
    }
    case "quote":
      return (
        <blockquote className="relative my-8 pl-6 border-l-2 border-gray-600">
          <Quote size={20} className="text-gray-600 mb-2" />
          <p className="text-lg sm:text-xl font-playfair italic text-gray-300 leading-relaxed">
            {block.text}
          </p>
        </blockquote>
      );
    case "callout": {
      const style = calloutStyles[block.variant || "info"];
      const Icon = style.icon;
      return (
        <div
          className={`my-6 ${style.bg} ${style.border} border rounded-2xl p-5 flex gap-4`}
        >
          <Icon size={20} className={`${style.text} shrink-0 mt-0.5`} />
          <p className="text-sm text-gray-300 font-merriweather leading-relaxed">
            {block.text}
          </p>
        </div>
      );
    }
    case "code":
      return (
        <pre className="my-6 bg-[#0f0f0f] border border-white/10 rounded-2xl p-5 overflow-x-auto">
          <code className="text-sm font-mono text-gray-300 block whitespace-pre">
            {block.text}
          </code>
        </pre>
      );
    case "list":
      return (
        <ul className="space-y-2 mb-6">
          {block.items?.map((item, i) => (
            <li
              key={i}
              className="flex gap-3 text-sm sm:text-base text-gray-300 font-merriweather leading-relaxed"
            >
              <span className="text-gray-500 shrink-0 mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "pros-cons":
      return (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
          <div className="bg-green-500/5 border border-green-500/20 rounded-2xl p-5">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-green-300 mb-3">
              <CheckCircle2 size={16} /> Pros
            </h4>
            <ul className="space-y-2">
              {block.pros?.map((p, i) => (
                <li
                  key={i}
                  className="text-sm text-gray-300 font-merriweather flex gap-2"
                >
                  <span className="text-green-400 shrink-0">+</span>
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-red-500/5 border border-red-500/20 rounded-2xl p-5">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-red-300 mb-3">
              <AlertTriangle size={16} /> Cons
            </h4>
            <ul className="space-y-2">
              {block.cons?.map((c, i) => (
                <li
                  key={i}
                  className="text-sm text-gray-300 font-merriweather flex gap-2"
                >
                  <span className="text-red-400 shrink-0">−</span>
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      );
    case "image":
      return (
        <figure className="my-8">
          <img
            src={block.src}
            alt={block.alt || ""}
            loading="lazy"
            className="w-full rounded-2xl border border-white/10"
          />
          {block.alt && (
            <figcaption className="text-xs text-gray-500 mt-2 text-center font-mono">
              {block.alt}
            </figcaption>
          )}
        </figure>
      );
    default:
      return null;
  }
}

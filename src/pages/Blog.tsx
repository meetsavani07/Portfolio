import { useState, useMemo } from "react";
import { Helmet } from "react-helmet-async";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  ShieldCheck,
  Sparkles,
  Eye,
  Clock,
} from "lucide-react";
import { Link } from "react-router-dom";
import {
  BLOG_ARTICLES,
  BLOG_CATEGORIES,
  BLOG_AUTHOR,
  TRUST_METRICS,
  TRUST_SIGNALS,
  CATEGORY_SERVICE_MAP,
  getFeaturedArticle,
  getAllTags,
  getCategoryCount,
  type BlogCategory,
  type BlogArticle,
} from "../constants/blog";
import { SITE_CONFIG, OG_IMAGE } from "../constants/seo";
import {
  FeaturedArticle,
  SearchBar,
  CTASection,
} from "../components/BlogComponents";
import BlogBottomSheet from "../components/BlogBottomSheet";

const Blog = () => {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState<BlogCategory | "All">(
    "All",
  );
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(
    null,
  );
  const [isBottomSheetOpen, setIsBottomSheetOpen] = useState(false);

  const featuredArticle = getFeaturedArticle();
  const allTags = getAllTags();

  const openArticlePreview = (article: BlogArticle) => {
    setSelectedArticle(article);
    setIsBottomSheetOpen(true);
  };

  const closeArticlePreview = () => {
    setSelectedArticle(null);
    setIsBottomSheetOpen(false);
  };

  const filteredArticles = useMemo(() => {
    return BLOG_ARTICLES.filter((a) => {
      const matchesCategory =
        activeCategory === "All" || a.category === activeCategory;
      const q = search.toLowerCase();
      const matchesSearch =
        !search ||
        a.title.toLowerCase().includes(q) ||
        a.description.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q)) ||
        a.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [search, activeCategory]);

  const activeService =
    activeCategory !== "All" ? CATEGORY_SERVICE_MAP[activeCategory] : null;

  return (
    <>
      <Helmet>
        <title>
          Blog — Insights on Design, Branding & Case Studies | Meet Savani
        </title>
        <meta
          name="description"
          content="Original articles, case studies, UI breakdowns, branding systems, and design audits based on real-world client work by Meet Savani — not generic AI content."
        />
        <link rel="canonical" href={`${SITE_CONFIG.url}/blog`} />
        <meta
          property="og:title"
          content="Blog — Insights on Design, Branding & Case Studies | Meet Savani"
        />
        <meta
          property="og:description"
          content="Original articles, case studies, UI breakdowns, branding systems, and design audits based on real-world client work."
        />
        <meta property="og:url" content={`${SITE_CONFIG.url}/blog`} />
        <meta property="og:image" content={OG_IMAGE} />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Blog",
            name: "Meet Savani — Blog",
            description:
              "Insights on design, branding, and case studies from real client work.",
            url: `${SITE_CONFIG.url}/blog`,
            author: {
              "@type": "Person",
              name: BLOG_AUTHOR.name,
              jobTitle: BLOG_AUTHOR.role,
            },
          })}
        </script>
      </Helmet>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="pt-20 relative overflow-hidden"
      >
        {/* ── HERO ── */}
        <div className="relative min-h-[60vh] flex items-center overflow-hidden">
          {/* Background gradient blur + mesh */}
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-500/10 rounded-full blur-[120px]"
              animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-gray-400/5 rounded-full blur-[100px]"
              animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
              transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-16 relative z-10 flex flex-col items-center text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="max-w-3xl flex flex-col items-center text-center"
            >
              {/* Trust label */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="flex items-center gap-2 mb-6 justify-center"
              >
                <ShieldCheck size={16} className="text-gray-400" />
                <p className="text-xs font-mono tracking-[0.15em] text-gray-400 uppercase">
                  Trusted by startups & growing businesses
                </p>
              </motion.div>

              <h1 className="font-playfair leading-[1.05] mb-6 text-[clamp(2rem,6vw,4.5rem)] text-center">
                <span className="text-[#E1E1E1] block">Insights on</span>
                <span className="text-gray-400 font-normal">
                  Design, Branding &
                </span>
                <span className="text-[#E1E1E1]">Case Studies</span>
              </h1>
              <p className="text-sm sm:text-base text-gray-400 font-merriweather leading-relaxed max-w-xl mb-8 text-center mx-auto">
                Original insights, case studies, UI breakdowns, branding
                systems, and design audit frameworks based on real-world client
                work — not generic AI content.
              </p>

              {/* Trust metrics */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="grid grid-cols-4 gap-3 sm:gap-6 mb-8 max-w-lg mx-auto"
              >
                {TRUST_METRICS.map((metric, i) => (
                  <motion.div
                    key={metric.label}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                  >
                    <p className="text-xl sm:text-2xl font-black text-white font-playfair">
                      {metric.value}
                    </p>
                    <p className="text-[10px] sm:text-xs text-gray-500 font-mono uppercase tracking-widest mt-1">
                      {metric.label}
                    </p>
                  </motion.div>
                ))}
              </motion.div>

              {/* CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-3 sm:gap-4 justify-center"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group inline-block"
                >
                  <a
                    href="#articles"
                    onClick={(e) => {
                      e.preventDefault();
                      document
                        .getElementById("articles")
                        ?.scrollIntoView({
                          behavior: "smooth",
                          block: "start",
                        });
                    }}
                    className="relative group h-11 sm:h-12 px-5 sm:px-7 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full flex items-center gap-3 transition-all duration-300 font-semibold overflow-hidden"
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
                      Explore Articles
                    </span>
                    <motion.div
                      className="relative z-10"
                      animate={{ y: [0, 3, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowDown size={15} className="text-[#E1E1E1]" />
                    </motion.div>
                  </a>
                </motion.div>

                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group inline-block"
                >
                  <Link
                    to="/contact"
                    className="relative group h-11 sm:h-12 px-5 sm:px-7 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full flex items-center gap-3 transition-all duration-300 font-semibold overflow-hidden hover:border-white/20"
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
                    <span className="relative z-10 font-['Playfair_Display'] text-sm text-gray-300">
                      Hire Me
                    </span>
                    <motion.div
                      className="relative z-10"
                      animate={{ y: [0, 3, 0] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight size={15} className="text-gray-300" />
                    </motion.div>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* ── TRUST SIGNALS BAR ── */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 py-4 border-y border-white/5"
          >
            {TRUST_SIGNALS.map((signal) => (
              <div key={signal} className="flex items-center gap-2">
                <Sparkles size={12} className="text-gray-500" />
                <span className="text-xs text-gray-400 font-mono">
                  {signal}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── FEATURED ARTICLE ── */}
        {featuredArticle && (
          <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-6"
            >
              <h2 className="font-playfair text-xl sm:text-2xl font-bold text-white">
                Featured Article
              </h2>
              <div className="flex-1 h-px bg-linear-to-r from-white/10 to-transparent" />
            </motion.div>
            <FeaturedArticle
              article={featuredArticle}
              onOpen={openArticlePreview}
            />
          </div>
        )}

        {/* ── SEARCH & FILTERS ── */}
        <div
          id="articles"
          className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-12 scroll-mt-32"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-8"
          >
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-white">
              All Articles
            </h2>
            <div className="flex-1 h-px bg-linear-to-r from-white/10 to-transparent" />
            <span className="text-xs text-gray-500 font-mono">
              {filteredArticles.length}{" "}
              {filteredArticles.length === 1 ? "article" : "articles"}
            </span>
          </motion.div>

          <div className="space-y-8">
            <SearchBar value={search} onChange={setSearch} />
            {/* FILTER TABS — matching portfolio style */}
            <div className="flex flex-wrap justify-center gap-4">
              {BLOG_CATEGORIES.map((cat) => (
                <motion.div
                  key={cat.label}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 0.5 }}
                  className="relative group"
                >
                  {activeCategory === cat.label && (
                    <motion.div className="absolute -inset-1 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full" />
                  )}
                  <button
                    onClick={() => setActiveCategory(cat.label)}
                    className={`relative px-4 py-2 rounded-full text-xs font-trade sm:tracking-wider transition-all duration-300 overflow-hidden ${
                      activeCategory === cat.label
                        ? "shadow-inner shadow-white/20 bg-[#0A0A0A] text-white"
                        : "shadow-inner shadow-white/10 bg-[#0F0F0F] text-gray-400"
                    }`}
                  >
                    {activeCategory === cat.label && (
                      <motion.div
                        className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -skew-x-12"
                        animate={{ x: ["-100%", "100%"] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatDelay: 2,
                        }}
                      />
                    )}
                    <span className="relative z-10">{cat.label}</span>
                    <span
                      className={`relative z-10 ml-1.5 text-[10px] font-mono ${activeCategory === cat.label ? "text-gray-500" : "text-gray-600"}`}
                    >
                      {getCategoryCount(cat.label)}
                    </span>
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* CRO: Service suggestion based on active category */}
          {activeService && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 flex items-center justify-center gap-3 p-3 bg-[#0A0A0A] border border-white/5 rounded-2xl"
            >
              <span className="text-xs text-gray-400 font-mono">
                Reading about {activeCategory}?
              </span>
              <Link
                to={activeService.path}
                className="flex items-center gap-1.5 text-xs text-gray-200 hover:text-white transition-colors font-medium"
              >
                Explore {activeService.label}
                <ArrowRight size={12} />
              </Link>
            </motion.div>
          )}
        </div>

        {/* ── ARTICLE MASONRY GRID ── */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-8">
          {filteredArticles.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 font-merriweather">
                No articles found. Try a different search or category.
              </p>
            </div>
          ) : (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeCategory + search}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="columns-1 sm:columns-2 lg:columns-3 gap-5"
              >
                {filteredArticles.map((article, i) => (
                  <motion.div
                    key={article.slug}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.3, delay: i * 0.03 }}
                    className="mb-5 break-inside-avoid group rounded-2xl overflow-hidden"
                  >
                    <div
                      className="relative overflow-hidden rounded-2xl cursor-pointer"
                      onClick={() => openArticlePreview(article)}
                    >
                      <img
                        src={article.coverImage}
                        alt={article.title}
                        loading="lazy"
                        className="w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4 gap-1">
                        <div className="absolute top-3 left-3">
                          <span className="px-2.5 py-1 bg-black/60 backdrop-blur-md rounded-full text-[10px] font-mono uppercase tracking-widest text-gray-300 border border-white/10">
                            {article.category}
                          </span>
                        </div>
                        <p className="text-white text-sm font-semibold leading-tight translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                          {article.title}
                        </p>
                        <p className="text-gray-400 text-xs flex items-center gap-3 translate-y-2 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                          <span className="flex items-center gap-1">
                            <Clock size={11} />
                            {article.readingTime}m
                          </span>
                          <span className="flex items-center gap-1">
                            <Eye size={11} />
                            {article.views > 1000
                              ? `${(article.views / 1000).toFixed(1)}k`
                              : article.views}
                          </span>
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          )}
        </div>

        {/* ── BROWSE BY TOPIC ── */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-3 mb-6"
          >
            <h2 className="font-playfair text-xl sm:text-2xl font-bold text-white">
              Browse by Topic
            </h2>
            <div className="flex-1 h-px bg-linear-to-r from-white/10 to-transparent" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-wrap gap-2.5"
          >
            {allTags.map((tag, i) => (
              <motion.button
                key={tag}
                onClick={() => setSearch(tag)}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.03 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer border ${
                  search.toLowerCase() === tag.toLowerCase()
                    ? "bg-linear-to-r from-gray-200 to-gray-400 text-[#0c0c0c] border-transparent"
                    : "bg-[#0A0A0A] text-gray-400 hover:text-white border-white/10 hover:border-white/20"
                }`}
              >
                {tag}
              </motion.button>
            ))}
          </motion.div>
        </div>
        {/* ── CTA ── */}
        <CTASection
          title="Need a designer who combines branding, UI/UX, and design strategy?"
          subtitle="Let's build something your customers will remember."
          primaryButton={{ text: "Start a Project", link: "/contact" }}
          secondaryButton={{ text: "View Portfolio", link: "/portfolio" }}
        />
      </motion.section>

      <BlogBottomSheet
        isOpen={isBottomSheetOpen}
        onClose={closeArticlePreview}
        article={selectedArticle}
      />
    </>
  );
};

export default Blog;

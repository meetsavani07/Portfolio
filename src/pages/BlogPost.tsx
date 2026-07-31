import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Clock, Eye, Calendar, } from "lucide-react";
import {
  getArticleBySlug,
  getRelatedArticles,
  BLOG_ARTICLES,
} from "../constants/blog";
import { SITE_CONFIG } from "../constants/seo";
import {
  ProgressBar,
  TOC,
  ShareButtons,
  FAQ,
  ArticleCard,
  CTASection,
  ContentBlock,
} from "../components/BlogComponents";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("");

  const article = slug ? getArticleBySlug(slug) : undefined;

  useEffect(() => {
    if (!article) return;
    const handleScroll = () => {
      const sections = article.toc.map((t) => t.id);
      const scrollPos = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [article]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!article) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h1 className="font-playfair text-3xl text-white mb-4">Article not found</h1>
        <button
          onClick={() => navigate("/blog")}
          className="text-gray-400 hover:text-white transition-colors"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  const relatedArticles = getRelatedArticles(article.slug, 3);
  const currentIndex = BLOG_ARTICLES.findIndex((a) => a.slug === article.slug);
  const prevArticle = currentIndex > 0 ? BLOG_ARTICLES[currentIndex - 1] : null;
  const nextArticle =
    currentIndex < BLOG_ARTICLES.length - 1 ? BLOG_ARTICLES[currentIndex + 1] : null;

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.description,
    datePublished: article.date,
    dateModified: article.updated || article.date,
    author: {
      "@type": "Person",
      name: article.author.name,
      jobTitle: article.author.role,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
    mainEntityOfPage: `${SITE_CONFIG.url}/blog/${article.slug}`,
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE_CONFIG.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_CONFIG.url}/blog` },
      { "@type": "ListItem", position: 3, name: article.title, item: `${SITE_CONFIG.url}/blog/${article.slug}` },
    ],
  };

  return (
    <>
      <Helmet>
        <title>{article.seoTitle}</title>
        <meta name="description" content={article.seoDescription} />
        <link rel="canonical" href={article.canonical || `${SITE_CONFIG.url}/blog/${article.slug}`} />
        <meta property="og:title" content={article.title} />
        <meta property="og:description" content={article.description} />
        <meta property="og:url" content={`${SITE_CONFIG.url}/blog/${article.slug}`} />
        <meta property="og:image" content={article.coverImage} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={article.title} />
        <meta name="twitter:description" content={article.description} />
        <meta name="twitter:image" content={article.coverImage} />
        <script type="application/ld+json">{JSON.stringify(articleSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
        <script type="application/ld+json">{JSON.stringify(breadcrumbSchema)}</script>
      </Helmet>

      <ProgressBar />

      <motion.article
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="pt-20 relative overflow-hidden"
      >
        {/* ── HERO ── */}
        <div className="relative overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <motion.div
              className="absolute top-1/4 left-1/4 w-96 h-96 bg-gray-500/10 rounded-full blur-[120px]"
              animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>

          <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-16 py-12 relative z-10">
            {/* Breadcrumb */}
            <motion.nav
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-8"
            >
              <Link to="/" className="hover:text-gray-300 transition-colors">Home</Link>
              <span>/</span>
              <Link to="/blog" className="hover:text-gray-300 transition-colors">Blog</Link>
              <span>/</span>
              <span className="text-gray-300 truncate max-w-50">{article.category}</span>
            </motion.nav>

            {/* Category + meta */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-wrap items-center gap-3 mb-4"
            >
              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] font-mono uppercase tracking-widest text-gray-300">
                {article.category}
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <Calendar size={12} />
                {new Date(article.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <Clock size={12} />
                {article.readingTime} min read
              </span>
              <span className="flex items-center gap-1 text-xs text-gray-500">
                <Eye size={12} />
                {article.views} views
              </span>
            </motion.div>

            {/* Title */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="font-playfair text-3xl sm:text-4xl lg:text-5xl font-black leading-tight mb-6 text-[#E1E1E1]"
            >
              {article.title}
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="text-base sm:text-lg text-gray-400 font-merriweather leading-relaxed max-w-2xl mb-8"
            >
              {article.description}
            </motion.p>

            {/* Author + Share */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/5"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#0f0f0f] border border-white/10 flex items-center justify-center">
                  <span className="text-sm font-bold text-gray-300">
                    {article.author.name.charAt(0)}
                  </span>
                </div>
                <div>
                  <p className="text-sm text-white font-medium">{article.author.name}</p>
                  <p className="text-xs text-gray-500">{article.author.role}</p>
                </div>
              </div>
              <ShareButtons title={article.title} slug={article.slug} />
            </motion.div>
          </div>
        </div>

        {/* ── COVER IMAGE ── */}
        <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-16 mb-12">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="relative aspect-video rounded-3xl overflow-hidden border border-white/10"
          >
            <img
              src={article.coverImage}
              alt={article.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-[#0A0A0A] via-transparent to-transparent opacity-40" />
          </motion.div>
        </div>

        {/* ── CONTENT + TOC ── */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* TOC sidebar */}
            <div className="lg:col-span-1 order-2 lg:order-1">
              <TOC
                items={article.toc}
                activeId={activeSection}
                onItemClick={handleNavClick}
              />
            </div>

            {/* Article content */}
            <div className="lg:col-span-3 order-1 lg:order-2">
              <div className="max-w-none">
                {article.content.map((block, i) => (
                  <ContentBlock key={i} block={block} />
                ))}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-10 pt-8 border-t border-white/5">
                {article.tags.map((tag) => (
                  <Link
                    key={tag}
                    to="/blog"
                    className="px-3 py-1 bg-[#0f0f0f] border border-white/10 rounded-full text-xs text-gray-400 hover:text-white hover:border-white/20 transition-colors"
                  >
                    #{tag}
                  </Link>
                ))}
              </div>

              {/* FAQ */}
              <section id="faq" className="mt-16 scroll-mt-32">
                <h2 className="font-playfair text-2xl sm:text-3xl font-black text-white mb-6">
                  Frequently Asked Questions
                </h2>
                <FAQ faqs={article.faq} />
              </section>

              {/* Prev / Next */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-12">
                {prevArticle ? (
                  <Link
                    to={`/blog/${prevArticle.slug}`}
                    className="group shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <span className="flex items-center gap-2 text-xs text-gray-500 mb-2">
                      <ArrowLeft size={14} /> Previous
                    </span>
                    <p className="text-sm text-gray-300 group-hover:text-white transition-colors line-clamp-2">
                      {prevArticle.title}
                    </p>
                  </Link>
                ) : (
                  <div />
                )}
                {nextArticle && (
                  <Link
                    to={`/blog/${nextArticle.slug}`}
                    className="group shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-colors text-right"
                  >
                    <span className="flex items-center justify-end gap-2 text-xs text-gray-500 mb-2">
                      Next <ArrowRight size={14} />
                    </span>
                    <p className="text-sm text-gray-300 group-hover:text-white transition-colors line-clamp-2">
                      {nextArticle.title}
                    </p>
                  </Link>
                )}
              </div>

              {/* Related Articles */}
              {relatedArticles.length > 0 && (
                <section className="mt-16">
                  <h2 className="font-playfair text-2xl sm:text-3xl font-black text-white mb-6">
                    Related Articles
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {relatedArticles.map((a, i) => (
                      <ArticleCard key={a.slug} article={a} index={i} />
                    ))}
                  </div>
                </section>
              )}
            </div>
          </div>
        </div>

        {/* CTA */}
        <CTASection
          title="Want results like this for your brand?"
          subtitle="I help founders build brands that look like the market leader they're becoming."
          primaryButton={{ text: "Start a Project", link: "/contact" }}
          secondaryButton={{ text: "View Portfolio", link: "/portfolio" }}
        />
      </motion.article>
    </>
  );
};

export default BlogPost;


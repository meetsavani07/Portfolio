import React from "react";
import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";
import {
  Monitor,
  ArrowRight,
  MapPin,
  Sparkles,
  Fingerprint,
  LayoutDashboard,
  Megaphone,
  Presentation,
} from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../constants/portfolio";
import { stats } from "../constants/about";
import avatar from "../assets/avatar/main.png";
import { SEOHead } from "../components/SEOHead";
import { SEOContent } from "../components/SEOContent";
import { SITE_CONFIG, SITE_FAQS, SERVICES_SEO } from "../constants/seo";
import {
  buildBreadcrumbSchema,
  buildProfileSchema,
  buildFAQSchema,
  buildAllServicesSchema,
} from "../utils/schema";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6 } as const,
});

const featuredProjects = projects
  .filter((p) => p.category !== "Concept Work" && p.image)
  .slice(0, 3);

const marqueeProjects = projects
  .filter((p) => p.category !== "Concept Work" && p.image)
  .slice(0, 10);

const serviceLinks = [
  { icon: Fingerprint, label: "Branding", path: "/portfolio", category: "Branding" },
  { icon: LayoutDashboard, label: "UI/UX", path: "/portfolio", category: "UI/UX Design" },
  { icon: Megaphone, label: "Promotional", path: "/portfolio", category: "Promotional Design" },
  { icon: Presentation, label: "Pitch Deck", path: "/portfolio", category: "Pitch Deck Design" },
];

const Home: React.FC = () => {
  const projectCount = projects.filter(
    (p) => p.category !== "Concept Work",
  ).length;

  return (
    <>
      <SEOHead
        title="Meet Savani — Graphic Designer & Brand Identity Designer in Surat, India"
        description={SITE_CONFIG.description}
        keywords={SITE_CONFIG.keywords}
        canonicalPath="/"
        jsonLd={[
          buildProfileSchema(),
          buildBreadcrumbSchema([{ name: "Home", path: "/" }]),
          buildFAQSchema(SITE_FAQS),
          ...buildAllServicesSchema(),
        ]}
      />
      <SEOContent as="main">
        <h2>
          Meet Savani — Graphic Designer, Brand Identity Designer & UI/UX
          Designer in Surat, India
        </h2>
        <p>
          Meet Savani is a freelance graphic designer and brand identity
          designer based in Surat, Gujarat, India. He specializes in logo
          design, brand guidelines, UI/UX design, website design, pitch deck
          design, promotional design, design review, and design improvement for
          startups, SaaS companies, agencies, restaurants, furniture brands,
          manufacturing companies, and e-commerce brands.
        </p>
        <h2>Services Offered</h2>
        <ul>
          {SERVICES_SEO.map((s) => (
            <li key={s.slug}>
              {s.title}: {s.metaDescription}
            </li>
          ))}
        </ul>
        <h2>Frequently Asked Questions</h2>
        <dl>
          {SITE_FAQS.map((faq, i) => (
            <div key={i}>
              <dt>{faq.question}</dt>
              <dd>{faq.answer}</dd>
            </div>
          ))}
        </dl>
        <p>
          Location: {SITE_CONFIG.location.full}. Contact: {SITE_CONFIG.email},{" "}
          {SITE_CONFIG.phone}. Available for freelance design projects locally
          in Surat and remotely across India and internationally.
        </p>
      </SEOContent>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 1.2, ease: "easeInOut" }}
        id="home"
        className="min-h-screen pt-10 relative overflow-hidden"
      >
        {/* Ambient background */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[min(900px,90vw)] h-[500px] rounded-full bg-white/[0.03] blur-[120px]" />
          <div className="absolute top-1/3 -right-32 w-80 h-80 rounded-full bg-white/[0.02] blur-[100px]" />
          <div className="absolute bottom-0 -left-20 w-72 h-72 rounded-full bg-white/[0.015] blur-[90px]" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-16 sm:py-20 lg:py-24">
          {/* Hero header */}
          <motion.div {...fadeUp(0.1)} className="text-center mb-12 sm:mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/10 bg-white/[0.03] mb-6">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] sm:text-xs font-mono text-gray-400 tracking-wider">
                Available for new projects
              </span>
              <span className="hidden sm:inline text-gray-600">·</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-[10px] sm:text-xs font-mono text-gray-500">
                <MapPin size={10} />
                Surat, India
              </span>
            </div>

            <h1
              className="font-playfair font-black leading-[1.08] mb-5 text-[clamp(2.25rem,7vw,4.75rem)]"
              style={{ textWrap: "balance" } as React.CSSProperties}
            >
              <span className="text-[#F8F8F8]">Design that drives </span>
              <span className="text-gray-400 font-transcity font-normal sm:tracking-wider">
                Impact
              </span>
            </h1>

            <p className="text-gray-500 text-sm sm:text-base font-merriweather max-w-2xl mx-auto leading-relaxed mb-8">
              I merge bold strategy, compelling storytelling, and timeless
              design to craft unforgettable brand experiences that truly
              resonate.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/contact"
                  className="relative group h-11 sm:h-12 px-5 sm:px-7 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full inline-flex items-center gap-2 sm:gap-3 transition-all duration-300 font-semibold overflow-hidden"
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
                  <span className="relative z-10 font-playfair text-sm sm:text-base text-[#E1E1E1]">
                    Let&apos;s Talk
                  </span>
                  <ArrowRight size={15} className="relative z-10 text-[#E1E1E1]" />
                </Link>
              </motion.div>

              <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                <Link
                  to="/portfolio"
                  className="relative group h-11 sm:h-12 px-5 sm:px-7 shadow-inner shadow-white/20 bg-[#0A0A0A] border border-white/10 rounded-full inline-flex items-center gap-2 sm:gap-3 transition-all duration-300 font-semibold overflow-hidden hover:border-white/20"
                >
                  <span className="relative z-10 font-playfair text-sm sm:text-base text-[#E1E1E1]">
                    View Work
                  </span>
                  <Monitor size={15} className="relative z-10 text-gray-400" />
                </Link>
              </motion.div>
            </div>
          </motion.div>

          {/* Bento grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 mb-10 sm:mb-14">
            {/* Featured project — large */}
            <motion.div
              {...fadeUp(0.2)}
              className="lg:col-span-7 lg:row-span-2"
            >
              <Link
                to="/portfolio"
                className="group block relative h-full min-h-[280px] sm:min-h-[360px] rounded-3xl overflow-hidden shadow-inner shadow-white/20 bg-[#0A0A0A] border border-white/5"
              >
                <img
                  src={featuredProjects[0]?.image}
                  alt={`${featuredProjects[0]?.title} — ${featuredProjects[0]?.category}`}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                  <span className="inline-block text-[10px] font-mono tracking-widest text-gray-400 uppercase mb-2">
                    Featured Project
                  </span>
                  <h2 className="text-xl sm:text-2xl font-playfair font-black text-white mb-1">
                    {featuredProjects[0]?.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-gray-400 font-mono">
                    {featuredProjects[0]?.category}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 text-xs text-gray-300 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                    View case study
                    <ArrowRight size={12} />
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* Profile card */}
            <motion.div
              {...fadeUp(0.25)}
              className="lg:col-span-5 rounded-3xl shadow-inner shadow-white/20 bg-[#0A0A0A] border border-white/5 p-5 sm:p-6 flex flex-col"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="relative shrink-0">
                  <img
                    src={avatar}
                    alt="Meet Savani"
                    className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover object-top ring-1 ring-white/10"
                  />
                  <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 rounded-full border-2 border-[#0A0A0A]" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-mono tracking-[0.2em] text-gray-500 uppercase mb-1">
                    Meet Savani
                  </p>
                  <h3 className="text-lg sm:text-xl font-playfair font-black text-[#F8F8F8] leading-tight">
                    Graphic & UI/UX Designer
                  </h3>
                  <p className="text-xs text-gray-500 font-mono mt-1">
                    Brand Identity · UI/UX · Pitch Deck · Promotional
                  </p>
                </div>
              </div>

              <p className="text-gray-400 text-sm font-merriweather leading-relaxed flex-1 mb-5">
                Freelance designer helping startups and brands build cohesive
                identities, intuitive interfaces, and high-impact visuals.
              </p>

              <div className="flex items-center justify-between pt-4 border-t border-white/5">
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-gray-500" />
                  <span className="text-xs sm:text-sm text-gray-300 font-medium">
                    {projectCount}+ projects shipped
                  </span>
                </div>
                <Link
                  to="/about"
                  className="text-xs text-gray-400 hover:text-white transition-colors inline-flex items-center gap-1"
                >
                  About me
                  <ArrowRight size={11} />
                </Link>
              </div>
            </motion.div>

            {/* Stats row */}
            <motion.div
              {...fadeUp(0.3)}
              className="lg:col-span-5 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-3"
            >
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  className="rounded-2xl shadow-inner shadow-white/20 bg-[#0A0A0A] border border-white/5 p-4 text-center sm:text-left"
                >
                  <div className="text-xl sm:text-2xl font-black text-white mb-0.5">
                    {value}
                  </div>
                  <div className="text-[10px] sm:text-xs text-gray-500 leading-tight">
                    {label}
                  </div>
                </div>
              ))}
            </motion.div>

            {/* Secondary project previews */}
            {featuredProjects.slice(1, 3).map((project, i) => (
              <motion.div
                key={project.id}
                {...fadeUp(0.35 + i * 0.05)}
                className="lg:col-span-3"
              >
                <Link
                  to="/portfolio"
                  className="group block relative h-full min-h-[180px] rounded-3xl overflow-hidden shadow-inner shadow-white/20 bg-[#0A0A0A] border border-white/5"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.category}`}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <p className="text-[10px] font-mono text-gray-400 uppercase tracking-wider mb-0.5">
                      {project.category}
                    </p>
                    <h3 className="text-sm sm:text-base font-playfair font-bold text-white">
                      {project.title}
                    </h3>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Service quick links */}
          <motion.div {...fadeUp(0.45)} className="mb-10 sm:mb-12">
            <p className="text-[10px] font-mono tracking-[0.3em] text-gray-600 uppercase text-center mb-4">
              What I do
            </p>
            <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
              {serviceLinks.map(({ icon: Icon, label, path, category }) => (
                <Link
                  key={label}
                  to={path}
                  state={{ category }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium text-gray-400 bg-[#0A0A0A] border border-white/10 hover:border-white/20 hover:text-gray-200 transition-all duration-200 shadow-inner shadow-white/10"
                >
                  <Icon size={14} className="text-gray-500" />
                  {label}
                </Link>
              ))}
              <Link
                to="/services"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-medium text-gray-300 bg-white/5 border border-white/10 hover:bg-white/10 transition-all duration-200"
              >
                All services
                <ArrowRight size={12} />
              </Link>
            </div>
          </motion.div>

          {/* Work marquee */}
          <motion.div {...fadeUp(0.5)}>
            <div className="flex items-center justify-between mb-4 px-1">
              <p className="text-[10px] font-mono tracking-[0.3em] text-gray-600 uppercase">
                Recent work
              </p>
              <Link
                to="/portfolio"
                className="text-xs text-gray-500 hover:text-gray-300 transition-colors inline-flex items-center gap-1"
              >
                See all
                <ArrowRight size={11} />
              </Link>
            </div>
            <div className="rounded-3xl overflow-hidden shadow-inner shadow-white/15 bg-[#0A0A0A] border border-white/5 py-4">
              <Marquee
                gradient
                gradientWidth={60}
                gradientColor="#0A0A0A"
                speed={35}
              >
                {marqueeProjects.map((project) => (
                  <Link
                    key={project.id}
                    to="/portfolio"
                    className="mx-2 sm:mx-3 shrink-0 group"
                  >
                    <img
                      src={project.image}
                      alt={project.title}
                      className="h-36 sm:h-44 rounded-xl object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </Link>
                ))}
              </Marquee>
            </div>
          </motion.div>
        </div>
      </motion.section>
    </>
  );
};

export default Home;

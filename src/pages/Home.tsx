import React from "react";
import { motion } from "framer-motion";
import {
  Monitor,
  ArrowRight,
  TrendingUp,
  BarChart3,
  Target,
  CheckCircle2,
  Circle,
  Briefcase,
} from "lucide-react";
import { Link } from "react-router-dom";
import { projects } from "../constants/portfolio";
import { SEOHead } from "../components/SEOHead";
import { SEOContent } from "../components/SEOContent";
import { SITE_CONFIG, SITE_FAQS, SERVICES_SEO } from "../constants/seo";
import {
  buildBreadcrumbSchema,
  buildProfileSchema,
  buildFAQSchema,
  buildAllServicesSchema,
} from "../utils/schema";

const Home: React.FC = () => {
  const projectCount = projects.filter(
    (p) => p.category !== "Concept Work",
  ).length;

  const process = [
    { label: "Discovery & Brief", done: true },
    { label: "Concept & Direction", done: true },
    { label: "Design & Iteration", done: false, active: true },
    { label: "Handoff & Support", done: false, active: false },
  ];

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
        className="min-h-screen flex items-center relative overflow-hidden"
      >
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16 py-20 sm:py-24 lg:py-28 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-14 lg:gap-16 items-center">
            {/* ── LEFT CONTENT ── */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-6 sm:space-y-8"
            >
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.8 }}
              >
                <h1
                className="font-playfair leading-[1.1] mb-4 sm:mb-6 text-[clamp(2rem,6vw,4.5rem)]"
                style={{ textWrap: "balance" } as React.CSSProperties}
              >
                <span className="text-[#E1E1E1] block">Building brands</span>
                <span className="text-[#E1E1E1]">to drive </span>
                <span className="text-gray-400 italic font-normal">
                  Results
                </span>
              </h1>
                <p className="text-xs sm:text-sm font-mono tracking-[0.2em] text-gray-500 uppercase mt-2">
                  Brand Identity · UI/UX · Pitch Deck · Promotional Design
                </p>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="text-gray-400 font-merriweather leading-relaxed max-w-xl text-[clamp(0.9rem,2vw,1.15rem)]"
              >
                I merge bold strategy, compelling storytelling, and timeless
                design to craft unforgettable brand experiences that truly
                resonate.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap gap-3 sm:gap-4 pt-2"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group inline-block"
                >
                  <Link
                    to="/contact"
                    className="relative group h-11 sm:h-12 px-5 sm:px-7 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full flex items-center gap-2 sm:gap-3 transition-all duration-300 font-semibold overflow-hidden"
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
                    <span className="relative z-10 font-['Playfair_Display'] text-sm sm:text-base text-[#E1E1E1]">
                      Let's Talk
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
                  className="relative group inline-block"
                >
                  <Link
                    to="/portfolio"
                    className="relative group h-11 sm:h-12 px-5 sm:px-7 shadow-inner shadow-white/30 bg-[#0f0f0f] rounded-full flex items-center gap-2 sm:gap-3 transition-all duration-300 font-semibold overflow-hidden"
                  >
                    <motion.div
                      className="absolute inset-0 bg-linear-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 2,
                        ease: "easeInOut",
                      }}
                    />
                    <span className="relative z-10 font-['Playfair_Display'] text-sm sm:text-base text-[#E1E1E1]">
                      My Work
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
                      <Monitor size={15} className="text-[#E1E1E1]" />
                    </motion.div>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* ── RIGHT CONTENT (dashboard-style, same layout as reference) ── */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="flex flex-col gap-3 sm:gap-4"
            >
              {/* Status bar */}
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="shadow-inner shadow-white/25 bg-[#0A0A0A] rounded-2xl px-4 sm:px-5 py-3 sm:py-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                  <motion.div
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-2 h-2 bg-green-500 rounded-full shrink-0"
                  />
                  <span className="text-xs sm:text-sm font-semibold text-white truncate">
                    Currently Designing
                  </span>
                  <span className="hidden sm:inline-block px-2.5 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] text-gray-400 shrink-0">
                    Surat, IN
                  </span>
                </div>
                <span className="px-3 py-1 bg-green-500/10 border border-green-500/30 rounded-full text-[10px] sm:text-xs text-green-400 font-medium shrink-0">
                  Accepting New Clients
                </span>
              </motion.div>

              {/* Stat cards */}
              <div className="grid grid-cols-3 gap-2 sm:gap-3">
                {[
                  {
                    icon: TrendingUp,
                    value: `${projectCount}+`,
                    label: "Projects Shipped",
                  },
                  { icon: BarChart3, value: "5.0", label: "Client Rating" },
                  { icon: Target, value: "6", label: "Core Services" },
                ].map(({ icon: Icon, value, label }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + i * 0.1 }}
                    className="shadow-inner shadow-white/25 bg-[#0A0A0A] rounded-2xl p-3 sm:p-4"
                  >
                    <Icon size={16} className="text-gray-500 mb-2" />
                    <div className="text-lg sm:text-xl font-black text-white mb-0.5">
                      {value}
                    </div>
                    <div className="text-[10px] sm:text-xs text-gray-400 leading-tight">
                      {label}
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Process card */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="shadow-inner shadow-white/25 bg-[#0A0A0A] rounded-2xl p-4 sm:p-5"
              >
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  <h4 className="text-sm sm:text-base font-semibold text-white">
                    How I Work
                  </h4>
                  <span className="text-[10px] sm:text-xs text-gray-500">
                    4-step process
                  </span>
                </div>
                <div className="space-y-2.5 sm:space-y-3">
                  {process.map((step) => (
                    <div key={step.label} className="flex items-center gap-2.5">
                      {step.done ? (
                        <CheckCircle2
                          size={16}
                          className="text-green-500 shrink-0"
                        />
                      ) : (
                        <Circle
                          size={16}
                          className={`shrink-0 ${step.active ? "text-white" : "text-gray-600"}`}
                        />
                      )}
                      <span
                        className={`text-xs sm:text-sm ${
                          step.done
                            ? "text-gray-500 line-through"
                            : step.active
                              ? "text-white font-medium"
                              : "text-gray-600"
                        }`}
                      >
                        {step.label}
                      </span>
                      {step.active && (
                        <span className="ml-auto px-2 py-0.5 bg-white/5 border border-white/10 rounded-full text-[10px] text-gray-300">
                          Active
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Bottom stat bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1 }}
                className="shadow-inner shadow-white/25 bg-[#0A0A0A] rounded-2xl px-4 sm:px-5 py-3 sm:py-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <Briefcase size={16} className="text-gray-500" />
                  <span className="text-xs sm:text-sm text-white font-medium">
                    1–3 Yrs Freelance
                  </span>
                </div>
                <span className="text-xs sm:text-sm text-gray-400">
                  6 Services Offered
                </span>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default Home;

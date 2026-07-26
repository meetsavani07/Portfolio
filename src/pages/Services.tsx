import { motion, useReducedMotion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import {
  marqueeItems1,
  marqueeItems2,
  auditMetrics,
  beforeMetrics,
  afterMetrics,
  marqueeImages,
} from "../constants/service";
import Marquee from "react-fast-marquee";
import {
  Fingerprint,
  LayoutDashboard,
  Megaphone,
  Presentation,
  Search,
  TrendingUp,
  ArrowRight,
  Quote,
} from "lucide-react";

import image1 from "../assets/Gallery/COFFEA/COFFEA Branding Benner.png";
import image2 from "../assets/Gallery/Ace Automation/Ace Automation Mockup.png";
import image3 from "../assets/Gallery/Vanshi Infotech/Vanshi Infotech Pitch Deck.jpeg";

import { SEOHead } from "../components/SEOHead";
import { SEOContent } from "../components/SEOContent";
import { SERVICES_SEO, SERVICE_FAQS } from "../constants/seo";
import {
  buildBreadcrumbSchema,
  buildAllServicesSchema,
  buildFAQSchema,
} from "../utils/schema";

const E_OUT: [number, number, number, number] = [0.23, 1, 0.32, 1];

const Card = ({
  children,
  className = "",
  onClick,
}: {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}) => (
  <div
    onClick={onClick}
    className={`
      relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl border border-white/10
      overflow-hidden h-full text-justify
      ${onClick ? "cursor-pointer" : ""}
      ${className}
    `}
  >
    {children}
  </div>
);

const CardHeader = ({
  num,
  icon,
  title,
}: {
  num: string;
  icon: React.ReactNode;
  title: string;
}) => (
  <div className="flex flex-col gap-4 mb-4">
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-full border border-white/10 bg-white/5 flex items-center justify-center shrink-0 text-gray-400">
        {icon}
      </div>
      <span className="text-[11px] font-mono text-gray-600">{num}</span>
    </div>
    <h3 className="text-xl sm:text-2xl font-playfair font-black text-[#E1E1E1] leading-tight">
      {title}
    </h3>
  </div>
);

const Desc = ({ text }: { text: string }) => (
  <p className="text-gray-400 text-[13px] sm:text-sm leading-[1.78] font-merriweather">
    {text}
  </p>
);

const Services = () => {
  const navigate = useNavigate();
  const prefersRM = useReducedMotion();

  const goTo = (category: string) =>
    navigate("/portfolio", { state: { category } });

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: prefersRM ? 0 : 22 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: prefersRM ? 0.01 : 0.55, ease: E_OUT },
  });

  return (
    <>
      <SEOHead
        title="Design Services in Surat, India | Brand Identity, UI/UX, Pitch Deck & Promotional Design"
        description="Professional design services by Meet Savani in Surat, India. Brand identity design, UI/UX design, pitch deck design, promotional design, design review, and design improvement for startups, SaaS, agencies, and businesses."
        keywords={[
          "design services surat",
          "brand identity design",
          "ui ux design",
          "pitch deck design india",
          "promotional design india",
          "design review",
          "design improvement",
          "graphic designer surat",
        ]}
        canonicalPath="/services"
        jsonLd={[
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
          ]),
          ...buildAllServicesSchema(),
          buildFAQSchema(Object.values(SERVICE_FAQS).flat()),
        ]}
      />
      <SEOContent as="section">
        <h1>Design Services by Meet Savani in Surat, India</h1>
        <p>
          Meet Savani offers six professional design services: Brand Identity
          Design, UI/UX Design, Pitch Deck Design, Promotional Design, Design
          Audit &amp; Review, and Design Optimization.
        </p>
        {SERVICES_SEO.map((s) => (
          <div key={s.slug}>
            <h2>{s.h1}</h2>
            <p>{s.metaDescription}</p>
            <h3>Frequently Asked Questions — {s.title}</h3>
            <dl>
              {(SERVICE_FAQS[s.slug] || []).map((faq, i) => (
                <div key={i}>
                  <dt>{faq.question}</dt>
                  <dd>{faq.answer}</dd>
                </div>
              ))}
            </dl>
          </div>
        ))}
      </SEOContent>

      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: prefersRM ? 0.01 : 0.5, ease: E_OUT }}
        id="services"
        className="min-h-screen pt-10 relative overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          {/* Header */}
          <motion.div {...fadeUp(0.1)} className="text-center mb-20">
            <p className="text-[11px] font-mono tracking-[0.28em] uppercase text-gray-600 mb-4">
              Services
            </p>
            <h2 className="font-playfair font-black text-[clamp(2.2rem,5vw,3.8rem)] leading-tight tracking-tight mb-3">
              <span className="text-[#E1E1E1]">Services &amp; </span>
              <span className="text-gray-400 font-transcity font-normal sm:tracking-wider">
                Expertise
              </span>
            </h2>
            <div className="flex items-center justify-center mb-5">
              <div
                className="w-2.5 h-2.5 bg-[#E1E1E1] rotate-45"
                aria-hidden="true"
              />
            </div>
            <p className="text-gray-500 text-sm sm:text-base font-merriweather max-w-2xl mx-auto leading-[1.8]">
              Crafting beautiful, functional designs that bridge creativity and
              technology.
              <br className="hidden sm:block" />
              Each service tailored to bring your vision to life with precision.
            </p>
          </motion.div>

          <div className="flex flex-col gap-4 lg:gap-5 mb-20">
            {/* Row 1: Brand Identity + UI/UX */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
              {/* Brand Identity — no portfolio category, not clickable */}
              <motion.div {...fadeUp(0.2)} className="min-h-105">
                <Card onClick={() => goTo("Branding")}>
                  <div className="p-6 sm:p-8 flex flex-col h-full">
                    <CardHeader
                      num="01"
                      icon={<Fingerprint size={16} />}
                      title="Brand Identity Design"
                    />
                    <Desc text="I design cohesive brand identities including logos, typography, and color systems that communicate your brand's personality clearly and build long-term recognition and trust across all platforms." />
                    <div className="mt-auto pt-6 -mx-6 sm:-mx-8 mb-0 overflow-hidden rounded-b-2xl">
                      <img
                        src={image1}
                        alt="Brand Identity Design — COFFEA branding work"
                        loading="lazy"
                        className="mt-6 rounded-2xl sm:w-130 sm:h-55 mx-auto"
                        style={{ maxHeight: "220px" }}
                      />
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* UI/UX — whole card navigates to UI/UX Design category */}
              <motion.div {...fadeUp(0.25)} className="min-h-105">
                <Card onClick={() => goTo("UI/UX Design")}>
                  <div className="p-6 sm:p-8 flex flex-col h-full">
                    <CardHeader
                      num="02"
                      icon={<LayoutDashboard size={16} />}
                      title="UI/UX Design"
                    />
                    <Desc text="I craft intuitive and user-focused interfaces through research, wireframing, and visual design, ensuring seamless user experiences that improve usability, engagement, and conversion across web and digital products." />
                    <div className="mt-auto pt-6 -mx-6 sm:-mx-8 mb-0 overflow-hidden rounded-b-2xl">
                      <img
                        src={image2}
                        alt="UI/UX Design — Ace Automation dashboard"
                        loading="lazy"
                        className="rounded-2xl sm:w-130 sm:h-auto mx-auto"
                        style={{ maxHeight: "200px" }}
                      />
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Row 2: Promotional — whole card navigates to Promotional Design */}
            <motion.div {...fadeUp(0.3)}>
              <div
                onClick={() => goTo("Promotional Design")}
                className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl border border-white/10 overflow-hidden cursor-pointer hover:border-white/16 transition-colors duration-200"
              >
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
                  <div className="p-6 sm:p-8 flex flex-col">
                    <CardHeader
                      num="03"
                      icon={<Megaphone size={16} />}
                      title="Promotional Design"
                    />
                    <Desc text="I design high-impact marketing materials including banners, ads, and promotional graphics that capture attention, communicate value quickly, and support campaigns focused on growth, visibility, and conversions." />
                  </div>

                  <div className="relative flex items-center overflow-hidden py-6 lg:py-8 min-h-55">
                    <div className="absolute left-0 top-5 bottom-0 w-20 bg-linear-to-r from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
                    <div className="absolute right-0 top-5 bottom-0 w-20 bg-linear-to-l from-[#0A0A0A] to-transparent z-10 pointer-events-none" />
                    <Marquee gradient={false} speed={38} pauseOnHover>
                      {marqueeImages.map((src, i) => (
                        <img
                          key={i}
                          src={src}
                          alt={`Promotional design sample ${i + 1}`}
                          loading="lazy"
                          className="h-44 w-auto mx-2 rounded-xl object-cover shrink-0"
                        />
                      ))}
                    </Marquee>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Row 3: Startup Deck + Design Audit */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 lg:gap-5">
              {/* Startup Deck — whole card navigates to Startup Deck Design */}
              <motion.div {...fadeUp(0.35)}>
                <Card onClick={() => goTo("Startup Deck Design")}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 h-full">
                    <div className="p-6 sm:p-8 flex flex-col">
                      <CardHeader
                        num="04"
                        icon={<Presentation size={16} />}
                        title="Startup Deck Design"
                      />
                      <Desc text="I design structured, visually refined presentations and pitch decks that transform complex information into clear, persuasive storytelling for clients, investors, and business stakeholders." />
                    </div>
                    <div className="hidden sm:flex items-center justify-center p-5">
                      <div className="rounded-xl overflow-hidden border border-white/8 w-full">
                        <img
                          src={image3}
                          alt="Vanshi Infotech pitch deck"
                          loading="lazy"
                          className="w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Design Audit — whole card navigates to all portfolio */}
              <motion.div {...fadeUp(0.4)}>
                <Card onClick={() => goTo("all")}>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 h-full">
                    <div className="p-6 sm:p-8 flex flex-col">
                      <CardHeader
                        num="05"
                        icon={<Search size={16} />}
                        title="Design Audit & Review"
                      />
                      <Desc text="I audit your existing design — evaluating visual hierarchy, consistency, usability, and brand alignment — then deliver a clear, actionable report with prioritized improvements to elevate your product." />
                    </div>
                    <div className="hidden sm:flex items-center justify-center p-5">
                      <div className="w-full rounded-xl border border-white/8 bg-[#080808] p-4">
                        <p className="text-[11px] font-mono text-gray-500 mb-3 tracking-wide">
                          Design Audit Report
                        </p>
                        <div className="flex items-center gap-4 mb-4">
                          <div className="relative w-14 h-14 shrink-0">
                            <svg
                              viewBox="0 0 56 56"
                              className="w-full h-full -rotate-90"
                            >
                              <circle
                                cx="28"
                                cy="28"
                                r="22"
                                fill="none"
                                stroke="rgba(255,255,255,0.06)"
                                strokeWidth="4"
                              />
                              <circle
                                cx="28"
                                cy="28"
                                r="22"
                                fill="none"
                                stroke="#22c55e"
                                strokeWidth="4"
                                strokeDasharray={`${2 * Math.PI * 22 * 0.86} ${2 * Math.PI * 22 * 0.22}`}
                                strokeLinecap="round"
                              />
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-[13px] font-black text-white">
                              86%
                            </span>
                          </div>
                          <span className="text-[11px] text-gray-500 font-mono leading-tight">
                            Overall Design Score
                          </span>
                        </div>
                        {auditMetrics.map((m) => (
                          <div key={m.label} className="mb-2">
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-[10px] text-gray-500">
                                {m.label}
                              </span>
                              <span className="text-[10px] text-green-500 font-mono">
                                {m.pct}%
                              </span>
                            </div>
                            <div className="h-0.75 bg-white/6 rounded-full overflow-hidden">
                              <div
                                className="h-full bg-green-600 rounded-full"
                                style={{ width: `${m.pct}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* Row 4: Design Optimization + Quote + Stats */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-5">
              {/* Design Optimization — whole card navigates to UI/UX Design */}
              <motion.div {...fadeUp(0.45)} className="lg:col-span-2">
                <Card onClick={() => goTo("UI/UX Design")}>
                  <div className="p-6 sm:p-8 h-full">
                    <div className="grid lg:grid-cols-[1.2fr_1fr] gap-8 h-full items-center">
                      {/* Left Content */}
                      <div className="flex flex-col h-full">
                        <CardHeader
                          num="06"
                          icon={<TrendingUp size={16} />}
                          title="Design Optimization"
                        />

                        <Desc text="I identify friction points in your existing UI/UX and redesign them for better clarity, flow, and conversion — turning confusing experiences into intuitive, user-friendly interfaces." />
                      </div>

                      {/* Right Report */}
                      <div className="hidden sm:block">
                        <div className="flex items-center justify-between mb-4">
                          <span className="text-[10px] uppercase tracking-[0.25em] text-zinc-500">
                            Optimization Report
                          </span>

                          <span className="text-[10px] font-mono text-green-500">
                            +38%
                          </span>
                        </div>

                        <div className="flex items-center gap-3">
                          {/* Before */}
                          <div className="flex-1 rounded-xl border border-white/10 bg-[#080808] p-4">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                              <span className="text-[9px] font-mono text-gray-500 tracking-widest uppercase">
                                Before
                              </span>
                            </div>

                            {beforeMetrics.map(([l, p, c]) => (
                              <div key={l} className="mb-2">
                                <div className="flex justify-between mb-0.5">
                                  <span className="text-[9px] text-gray-600">
                                    {l}
                                  </span>
                                  <span
                                    className="text-[9px] font-mono"
                                    style={{ color: c }}
                                  >
                                    {p}%
                                  </span>
                                </div>

                                <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
                                  <div
                                    className="h-full rounded-full"
                                    style={{
                                      width: `${p}%`,
                                      backgroundColor: c,
                                    }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>

                          {/* Arrow */}
                          <div className="flex flex-col items-center gap-1 shrink-0">
                            <div className="w-px h-5 bg-white/10" />

                            <div className="relative">
                              <div className="absolute inset-0 rounded-full bg-green-500/20 blur-md" />

                              <div className="relative w-7 h-7 rounded-full border border-green-700/50 bg-green-950/40 flex items-center justify-center">
                                <ArrowRight
                                  size={11}
                                  className="text-green-500 transition-transform duration-300 group-hover:translate-x-0.5"
                                />
                              </div>
                            </div>

                            <div className="w-px h-5 bg-white/10" />
                          </div>

                          {/* After */}
                          <div className="flex-1 rounded-xl border border-green-900/40 bg-linear-to-br from-green-950/20 to-[#080808] p-4 shadow-[0_0_40px_rgba(34,197,94,0.06)]">
                            <div className="flex items-center gap-2 mb-3">
                              <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
                              <span className="text-[9px] font-mono text-green-500 tracking-widest uppercase">
                                After
                              </span>
                            </div>

                            {afterMetrics.map(([l, p, c]) => (
                              <div key={l} className="mb-2">
                                <div className="flex justify-between mb-0.5">
                                  <span className="text-[9px] text-gray-600">
                                    {l}
                                  </span>
                                  <span
                                    className="text-[9px] font-mono"
                                    style={{ color: c }}
                                  >
                                    {p}%
                                  </span>
                                </div>

                                <div className="h-0.5 bg-white/5 rounded-full overflow-hidden">
                                  <div
                                    className="h-full rounded-full"
                                    style={{
                                      width: `${p}%`,
                                      backgroundColor: c,
                                    }}
                                  />
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              </motion.div>

              {/* Quote column */}
              <div className="flex flex-col gap-4 lg:gap-5">
                <motion.div {...fadeUp(0.5)}>
                  <div
                    className=" shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl relative overflow-hidden p-5"
                    style={{
                      background:
                        "linear-gradient(160deg, #0b1f0f 0%, #0A0A0A 70%)",
                    }}
                  >
                    <div
                      className="absolute bottom-0 right-0 w-28 h-28 rounded-full pointer-events-none"
                      style={{
                        background:
                          "radial-gradient(circle, rgba(34,197,94,0.1) 0%, transparent 70%)",
                      }}
                      aria-hidden="true"
                    />
                    <Quote
                      size={22}
                      className="text-green-700 mb-3 shrink-0"
                      aria-hidden="true"
                    />
                    <blockquote className="relative z-10">
                      <p className="text-[#E1E1E1] font-playfair font-semibold text-[15px] leading-normal mb-4">
                        Great design is not just what it looks like, but how it
                        works and performs.
                      </p>
                      <footer className="flex items-center gap-2">
                        <div
                          className="w-4 h-px bg-green-600"
                          aria-hidden="true"
                        />
                        <cite className="text-green-500 text-[11px] font-mono not-italic tracking-wide">
                          Meet Savani
                        </cite>
                      </footer>
                    </blockquote>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>

          {/* Marquee strips */}
          <div className="space-y-3">
            <p className="text-[11px] font-mono tracking-[0.28em] uppercase text-gray-500 mb-8">
              Areas I Work In
            </p>

            <div className="relative overflow-hidden rounded-xl">
              <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 bg-linear-to-r from-black to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 bg-linear-to-l from-black to-transparent z-10 pointer-events-none" />
              <Marquee speed={38}>
                {marqueeItems1.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="mx-3 flex items-center gap-2.5 px-5 py-3 bg-[#0A0A0A] border border-white/[0.07] rounded-xl whitespace-nowrap"
                    >
                      <Icon
                        size={15}
                        aria-hidden="true"
                        className="text-gray-500"
                      />
                      <span className="text-[13px] font-medium text-gray-400">
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </Marquee>
            </div>

            <div className="relative overflow-hidden rounded-xl">
              <div className="absolute left-0 top-0 bottom-0 w-12 sm:w-32 bg-linear-to-r from-black to-transparent z-10 pointer-events-none" />
              <div className="absolute right-0 top-0 bottom-0 w-12 sm:w-32 bg-linear-to-l from-black to-transparent z-10 pointer-events-none" />
              <Marquee direction="right" speed={30}>
                {marqueeItems2.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={i}
                      className="mx-3 flex items-center gap-2.5 px-5 py-3 bg-[#0A0A0A] border border-white/[0.07] rounded-xl whitespace-nowrap"
                    >
                      <Icon
                        size={15}
                        aria-hidden="true"
                        className="text-gray-500"
                      />
                      <span className="text-[13px] font-medium text-gray-400">
                        {item.name}
                      </span>
                    </div>
                  );
                })}
              </Marquee>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default Services;

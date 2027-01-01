import type React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import avatar from '../assets/myImage/main.png';
import { skills, tools, journey } from '../constants/about';
import { Mail, MessageSquareText, Linkedin, ArrowRight, Globe as Globe2, Briefcase } from 'lucide-react';
import { SEOHead } from '../seo/SEOHead';
import { SEOContent } from '../seo/SEOContent';
import { buildAboutSchema, buildBreadcrumbSchema } from '../utils/schema';

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.6 } as const,
});

const About: React.FC = () => {
  return (
    <>
      <SEOHead
        title="About Meet Savani — Brand & UI/UX Designer + React / Next.js Developer"
        description="Meet Savani is a brand identity and UI/UX designer and React / Next.js front-end developer working with startups, SaaS companies, and brands worldwide. Learn about his journey, skills, tools, and experience."
        keywords={[
          'about meet savani',
          'brand identity designer',
          'ui ux designer',
          'freelance designer',
          'designer portfolio',
        ]}
        canonicalPath="/about"
        ogType="profile"
        jsonLd={[
          buildAboutSchema(),
          buildBreadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'About', path: '/about' },
          ]),
        ]}
      />
      <SEOContent as="section">
        {/*
        This hidden/crawlable block is the page's single semantic H1 —
        the visible stylized "Let Me Introduce Myself" heading below has
        been changed to an h2 so the page only has one H1, which is best
        practice for on-page SEO.
      */}
        <h1>
          About Meet Savani — Brand & UI/UX Designer for Startups Worldwide
        </h1>
        <p>
          Meet Savani is a freelance brand identity designer and UI/UX designer
          working with startups, SaaS companies, and brands worldwide. He
          specializes in creating cohesive brand identities, intuitive user
          interfaces, persuasive pitch decks, and high-impact promotional
          designs. His design skills include {skills.join(', ')}, and he works
          with tools including {tools.join(', ')}. He works remotely with
          clients across the globe.
        </p>
      </SEOContent>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        id="about"
        className="pt-10 relative overflow-hidden"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
          {/* HEADER */}
          <motion.div {...fadeUp(0.1)} className="mb-16 text-center">
            <p className="text-xs font-mono tracking-[0.3em] text-gray-500 uppercase mb-4">
              About Me
            </p>
            {/* Changed from h1 → h2: the true page H1 lives in the hidden
              SEOContent block above so there's exactly one H1 per page */}
            <h2 className="text-3xl sm:text-4xl lg:text-[3rem] text-[#F8F8F8] font-playfair font-black mb-4">
              Let Me Introduce{' '}
              <span className="text-gray-400 font-transcity font-normal sm:tracking-wider">
                Myself
              </span>
            </h2>
            <p className="text-gray-500 text-sm sm:text-base font-merriweather max-w-xl mx-auto leading-relaxed">
              A passionate designer crafting meaningful digital experiences
              through creativity and precision.
            </p>
          </motion.div>

          {/* BENTO GRID */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* LEFT: Profile card — 4 cols */}
            <motion.div
              {...fadeUp(0.2)}
              className="lg:col-span-4 flex flex-col gap-5"
            >
              {/* Profile image + identity */}
              <div className="rounded-3xl overflow-hidden shadow-inner shadow-white/20 bg-[#0A0A0A] flex flex-col items-center pt-8 px-6 pb-6">
                <div className="relative mb-5">
                  <div className="absolute inset-0 rounded-2xl ring-1 ring-white/10 pointer-events-none z-10" />
                  <img
                    src={avatar}
                    alt="Meet Savani — Brand & UI/UX Designer working with clients worldwide"
                    className="w-80 h-80 object-cover object-top rounded-2xl"
                  />
                  <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 bg-[#111] border border-white/10 rounded-full px-3 py-1.5 whitespace-nowrap">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-xs text-gray-300 font-mono">
                      Available for work
                    </span>
                  </div>
                </div>

                <h3 className="text-xl font-playfair font-black text-gray-200 mt-6 mb-1 text-center">
                  Meet Savani
                </h3>
                <p className="text-gray-500 text-xs font-mono text-center mb-1">
                  Brand & UI/UX Designer
                </p>
                {/* "Surat, India" replaced with remote/global framing to match
                  positioning goal, consistent with Home page */}
                <div className="flex items-center gap-1 text-gray-600 text-xs font-mono mb-6">
                  <Globe2 size={11} />
                  Remote · Worldwide
                </div>

                {/* Social links */}
                <div className="flex items-center gap-3 mb-6">
                  {[
                    {
                      href: 'mailto:savanimeet11@gmail.com',
                      icon: Mail,
                      label: 'Email Meet Savani',
                    },
                    {
                      href: 'https://wa.me/919824357565',
                      icon: MessageSquareText,
                      label: 'WhatsApp Meet Savani',
                    },
                    {
                      href: 'https://www.linkedin.com/in/meet-savani-design/',
                      icon: Linkedin,
                      label: 'LinkedIn profile',
                    },
                  ].map(({ href, icon: Icon, label }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className="w-10 h-10 flex items-center justify-center shadow-inner shadow-white/30 bg-[#0A0A0A] rounded-xl transition-all duration-200"
                    >
                      <Icon size={16} className="text-gray-400" />
                    </a>
                  ))}
                </div>

                {/* CTA */}
                <div className="flex flex-col sm:flex-row gap-3 w-full">
                  <motion.div
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="flex-1"
                  >
                    <Link
                      to="/contact"
                      className="relative group w-full h-11 flex items-center justify-center gap-2 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-full overflow-hidden transition-all duration-300 font-semibold"
                    >
                      <motion.div
                        className="absolute inset-0 bg-linear-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                        animate={{ x: ['-100%', '100%'] }}
                        transition={{
                          duration: 1.5,
                          repeat: Infinity,
                          repeatDelay: 0.5,
                        }}
                      />
                      <span className="relative z-10 font-merriweather text-gray-300 text-sm">
                        Let's Talk
                      </span>
                      <ArrowRight
                        size={13}
                        className="relative z-10 text-gray-400"
                      />
                    </Link>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* RIGHT: Bio + Skills + Tools + Journey — 8 cols */}
            <div className="lg:col-span-8 flex flex-col gap-5">
              {/* Bio card */}
              <motion.div
                {...fadeUp(0.25)}
                className="rounded-3xl bg-[#0A0A0A] shadow-inner shadow-white/20 p-7 sm:p-9"
              >
                <p className="text-xs font-mono tracking-widest uppercase text-gray-500 mb-4">
                  Who I Am
                </p>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-4">
                  I’m Meet Savani, a graphic and digital designer focused on
                  creating clear, functional design that helps businesses
                  communicate better and connect with their audience. My
                  approach starts with understanding the problem, simplifying
                  the message, and building visual systems that are easy to use
                  and consistent across platforms.
                </p>
                <p className="text-gray-500 text-sm leading-relaxed">
                  I work across brand identity, UI/UX, and pitch decks, treating
                  each project as a practical design problem. The goal is
                  simple: create work that looks considered, communicates
                  clearly, and supports what the business needs to achieve.
                </p>
              </motion.div>

              {/* Skills + Tools side by side */}
              <div className="grid sm:grid-cols-2 gap-5">
                <motion.div
                  {...fadeUp(0.35)}
                  className="rounded-3xl bg-[#0A0A0A] shadow-inner shadow-white/20 p-7"
                >
                  <p className="text-xs font-mono tracking-widest uppercase text-gray-500 mb-5">
                    Skills
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + index * 0.04 }}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/30 bg-black text-[#E1E1E1] text-xs font-medium transition-all duration-200 cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>

                <motion.div
                  {...fadeUp(0.4)}
                  className="rounded-3xl bg-[#0A0A0A] shadow-inner shadow-white/20 p-7"
                >
                  <p className="text-xs font-mono tracking-widest uppercase text-gray-500 mb-5">
                    Tools
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {tools.map((tool, index) => (
                      <motion.span
                        key={index}
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.4 + index * 0.04 }}
                        whileHover={{ scale: 1.05 }}
                        className="px-3 py-1.5 rounded-lg border border-white/10 hover:border-white/30 bg-black text-[#E1E1E1] text-xs font-medium transition-all duration-200 cursor-default"
                      >
                        {tool}
                      </motion.span>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Journey timeline */}
              <motion.div
                {...fadeUp(0.45)}
                className="rounded-3xl bg-[#0A0A0A] shadow-inner shadow-white/20 p-7 sm:p-9"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Briefcase size={15} className="text-gray-500" />
                  <p className="text-xs font-mono tracking-widest uppercase text-gray-500">
                    My Journey
                  </p>
                </div>
                <div className="relative pl-5">
                  <div className="absolute left-1 top-0 bottom-0 w-px bg-white/10" />
                  <div className="space-y-7">
                    {journey.map((item, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.5 + i * 0.1 }}
                        className="relative"
                      >
                        <div className="absolute -left-5.25 top-1 w-2.5 h-2.5 rounded-full bg-white/20 border border-white/30" />
                        <p className="text-xs font-mono text-gray-500 mb-1">
                          {item.year}
                        </p>
                        <p className="text-sm text-gray-300 leading-relaxed">
                          {item.event}
                        </p>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default About;

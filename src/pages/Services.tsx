import { motion } from 'framer-motion';
import Marquee from 'react-fast-marquee';
import {
  FileText,
  Fingerprint,
  LayoutDashboard,
  Monitor,
  Share2,
  Megaphone,
  Presentation,
  PenTool,
  DraftingCompass,
  Figma,
  Framer,
  Layout,
  Lightbulb,
  Palette,
  SplinePointer,
  Zap,
} from 'lucide-react';
import image1 from '../assets/Gallery/none.png';
import image2 from '../assets/Gallery/none.png';
import image3 from '../assets/Gallery/none.png';
import image4 from '../assets/Gallery/none.png';
import image5 from '../assets/Gallery/none.png';
import image6 from '../assets/Gallery/none.png';
import image7 from '../assets/Gallery/none.png';
import image8 from '../assets/Gallery/none.png';
import image9 from '../assets/Gallery/none.png';

const Services = () => {
  const services = [
    {
      icon: <Fingerprint />,
      title: 'Brand Identity Design',
      description:
        'I design cohesive brand identities including logos, typography, and color systems that communicate your brand’s personality clearly and build long-term recognition and trust across all platforms.',
    },
    {
      icon: <LayoutDashboard />,
      title: 'UI/UX Design',
      description:
        'I craft intuitive and user-focused interfaces through research, wireframing, and visual design, ensuring seamless user experiences that improve usability, engagement, and conversion across web and digital products.',
    },
    {
      icon: <Megaphone />,
      title: 'Promotional Design',
      description:
        'I design high-impact marketing materials including banners, ads, and promotional graphics that capture attention, communicate value quickly, and support campaigns focused on growth, visibility, and conversions.',
    },
    {
      icon: <Monitor />,
      title: 'Website Design',
      description:
        'I design modern, responsive websites that balance aesthetics and performance, creating visually compelling layouts that clearly communicate your message and provide smooth, engaging experiences on all devices.',
    },
    {
      icon: <Share2 />,
      title: 'Social Media Design',
      description:
        'I create eye-catching social media creatives and visual systems that strengthen brand presence, maintain consistency, and increase engagement across platforms while aligning with your marketing goals.',
    },

    {
      icon: <Presentation />,
      title: 'Pitch Deck Design',
      description:
        'I design structured, visually refined presentations and pitch decks that transform complex information into clear, persuasive storytelling for clients, investors, and business stakeholders.',
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      id="services"
      className="min-h-screen pt-10 relative overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-3 xs:px-4 sm:px-6 lg:px-8 py-8 sm:py-12 lg:py-20">
        {/* ================= HEADER ================= */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="mb-12 sm:mb-16 lg:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="relative"
          >
            <h2 className="text-2xl xs:text-3xl sm:text-4xl lg:text-[3.2rem] text-center font-playfair font-black mb-3 sm:mb-4">
              Services &{' '}
              <span className="text-gray-400 font-tinos">Expertise</span>
            </h2>
            <p className="text-gray-500 text-xs xs:text-sm sm:text-base lg:text-lg text-center font-merriweather max-w-2xl mx-auto px-2">
              I craft beautiful, functional designs and solutions that bridge
              creativity and technology. Each service is tailored to bring your
              vision to life with precision and passion.
            </p>
          </motion.div>
        </motion.section>

        {/* ================= SERVICES GRID ================= */}
        <div className="relative mb-12 sm:mb-16 lg:mb-20">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 lg:grid-rows-3 gap-3 xs:gap-4 sm:gap-5 lg:gap-6">
            {/* Service 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="col-span-1 sm:col-span-2 lg:col-span-3 lg:row-span-2"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 h-full">
                <div className="flex flex-col gap-4 sm:gap-6">
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 text-[#ffffff] bg-white/10 shadow-inner shadow-slate-50 opacity-25 rounded-full flex items-center justify-center shrink-0">
                      {services[0].icon}
                    </div>
                    <h3 className="text-base xs:text-lg sm:text-xl lg:text-2xl font-bold text-[#E1E1E1] leading-tight">
                      {services[0].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs xs:text-sm leading-relaxed text-justify">
                    {services[0].description}
                  </p>
                </div>
                <img
                  src={image1}
                  alt="Website Design"
                  className="mt-4 sm:mt-6 rounded-lg sm:rounded-2xl w-full max-w-full shadow-lg"
                />
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-1 sm:col-span-2 lg:col-span-3"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 h-full">
                <div className="flex flex-col gap-4 sm:gap-6">
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 bg-white/10 rounded-full flex items-center justify-center shadow-inner shadow-slate-50 opacity-25 shrink-0">
                      {services[1].icon}
                    </div>
                    <h3 className="text-base xs:text-lg sm:text-xl lg:text-2xl font-bold text-[#E1E1E1] leading-tight">
                      {services[1].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs xs:text-sm leading-relaxed text-justify">
                    {services[1].description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Service 3 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="col-span-1 sm:col-span-2 lg:col-span-3 lg:row-span-2"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/10 h-full overflow-hidden">
                <div className="flex flex-col gap-4 sm:gap-6 mb-4 sm:mb-6">
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 text-[#ffffff] bg-white/10 shadow-inner shadow-slate-50 opacity-25 rounded-full flex items-center justify-center shrink-0">
                      {services[2].icon}
                    </div>
                    <h3 className="text-base xs:text-lg sm:text-xl lg:text-2xl font-bold text-[#E1E1E1] leading-tight">
                      {services[2].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs xs:text-sm leading-relaxed text-justify">
                    {services[2].description}
                  </p>
                </div>

                <Marquee
                  className="mt-4 sm:mt-6"
                  gradient={true}
                  gradientWidth={40}
                  gradientColor="#0A0A0A"
                >
                  {[
                    <img
                      key="img2"
                      src={image2}
                      className="h-32 xs:h-40 sm:h-48 mx-1 xs:mx-2 sm:mx-3 rounded-lg"
                    />,
                    <img
                      key="img3"
                      src={image3}
                      className="h-32 xs:h-40 sm:h-48 mx-1 xs:mx-2 sm:mx-3 rounded-lg"
                    />,
                    <img
                      key="img4"
                      src={image4}
                      className="h-32 xs:h-40 sm:h-48 mx-1 xs:mx-2 sm:mx-3 rounded-lg"
                    />,
                    <img
                      key="img5"
                      src={image5}
                      className="h-32 xs:h-40 sm:h-48 mx-1 xs:mx-2 sm:mx-3 rounded-lg"
                    />,
                    <img
                      key="img6"
                      src={image6}
                      className="h-32 xs:h-40 sm:h-48 mx-1 xs:mx-2 sm:mx-3 rounded-lg"
                    />,
                    <img
                      key="img7"
                      src={image7}
                      className="h-32 xs:h-40 sm:h-48 mx-1 xs:mx-2 sm:mx-3 rounded-lg"
                    />,
                    <img
                      key="img8"
                      src={image8}
                      className="h-32 xs:h-40 sm:h-48 mx-1 xs:mx-2 sm:mx-3 rounded-lg"
                    />,
                    <img
                      key="img9"
                      src={image9}
                      className="h-32 xs:h-40 sm:h-48 mx-1 xs:mx-2 sm:mx-3 rounded-lg"
                    />,
                  ]}
                </Marquee>
              </div>
            </motion.div>

            {/* Service 4 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-1 sm:col-span-1 lg:col-span-3"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-4 sm:gap-6">
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 text-[#ffffff] bg-white/10 shadow-inner shadow-slate-50 opacity-25 rounded-full flex items-center justify-center shrink-0">
                      {services[3].icon}
                    </div>
                    <h3 className="text-base xs:text-lg sm:text-xl lg:text-2xl font-bold text-[#E1E1E1] leading-tight">
                      {services[3].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs xs:text-sm leading-relaxed text-justify">
                    {services[3].description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Service 5 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-1 sm:col-span-1 lg:col-span-3"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-4 sm:gap-6">
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 text-[#ffffff] bg-white/10 shadow-inner shadow-slate-50 opacity-25 rounded-full flex items-center justify-center shrink-0">
                      {services[4].icon}
                    </div>
                    <h3 className="text-base xs:text-lg sm:text-xl lg:text-2xl font-bold text-[#E1E1E1] leading-tight">
                      {services[4].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs xs:text-sm leading-relaxed text-justify">
                    {services[4].description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Service 6 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-1 sm:col-span-2 lg:col-span-3"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl sm:rounded-3xl p-4 sm:p-6 lg:p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-4 sm:gap-6">
                  <div className="flex items-start sm:items-center gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 text-[#ffffff] bg-white/10 shadow-inner shadow-slate-50 opacity-25 rounded-full flex items-center justify-center shrink-0">
                      {services[5].icon}
                    </div>
                    <h3 className="text-base xs:text-lg sm:text-xl lg:text-2xl font-bold text-[#E1E1E1] leading-tight">
                      {services[5].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs xs:text-sm leading-relaxed text-justify">
                    {services[5].description}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        {/* ================= MARQUEE ================= */}
        <div className="relative overflow-hidden mb-6 sm:mb-8">
          <div className="absolute left-0 top-0 bottom-0 w-8 xs:w-12 sm:w-24 lg:w-48 bg-linear-to-r from-black via-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 xs:w-12 sm:w-24 lg:w-48 bg-linear-to-l from-black via-black to-transparent z-10 pointer-events-none" />
          <Marquee>
            {[
              { name: 'Brand Identity Design', icon: Fingerprint },
              { name: 'UI/UX Design', icon: LayoutDashboard },
              { name: 'Website Design', icon: Monitor },
              { name: 'Social Media Design', icon: Share2 },
              { name: 'Marketing & Campaign Design', icon: Megaphone },
              { name: 'Presentation & Pitch Decks', icon: Presentation },
              { name: 'Logo Design', icon: PenTool },
              { name: 'Posters & Flyers', icon: FileText },
            ].map((item, index) => (
              <div
                key={index}
                className="mx-2 xs:mx-3 sm:mx-4 flex items-center gap-2 xs:gap-2.5 sm:gap-3 px-4 xs:px-5 sm:px-6 py-2 sm:py-3 lg:py-4 rounded-xl sm:rounded-2xl shadow-inner transition-colors whitespace-nowrap text-xs xs:text-sm sm:text-base"
              >
                <item.icon size={16} className="text-white/80 shrink-0 hidden xs:block" />
                <span className="font-medium text-gray-300">
                  {item.name}
                </span>
              </div>
            ))}
          </Marquee>
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-8 xs:w-12 sm:w-24 lg:w-48 bg-linear-to-r from-black via-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-8 xs:w-12 sm:w-24 lg:w-48 bg-linear-to-l from-black via-black to-transparent z-10 pointer-events-none" />
          <Marquee direction="right">
            {[
              { name: 'Website Design', icon: Layout },
              { name: 'Graphic Design', icon: Palette },
              { name: 'Framer Design', icon: Framer },
              { name: 'Fignma Design', icon: Figma },
              { name: 'Landing Page', icon: Layout },
              { name: 'Logo Design', icon: DraftingCompass },
              { name: 'Campaign', icon: SplinePointer },
              { name: 'Braning', icon: Zap },
              { name: 'Posters', icon: FileText },
              { name: 'Flyer', icon: Lightbulb },
            ].map((item, index) => (
              <div
                key={index}
                className="mx-2 xs:mx-3 sm:mx-4 flex items-center gap-2 xs:gap-2.5 sm:gap-3 px-4 xs:px-5 sm:px-6 py-2 sm:py-3 lg:py-4 rounded-xl sm:rounded-2xl shadow-inner transition-colors whitespace-nowrap text-xs xs:text-sm sm:text-base"
              >
                <item.icon size={16} className="text-white/80 shrink-0 hidden xs:block" />
                <span className="font-medium text-gray-300">
                  {item.name}
                </span>
              </div>
            ))}
          </Marquee>
        </div>
      </div>
    </motion.section>
  );
};

export default Services;

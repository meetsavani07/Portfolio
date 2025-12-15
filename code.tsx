import { motion } from "framer-motion";
import {
  Layout,
  DraftingCompass,
  Framer,
  SplinePointer,
  Figma,
  Palette,
  FileText,
  Lightbulb,
  Zap,
} from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Layout />,
      title: "Website Design",
      description:
        "Designing breathtaking, user-centric websites that boost engagement, conversions, and growth, perfectly aligned with your brand.",
    },
    {
      icon: <DraftingCompass />,
      title: "Logo Design & Branding",
      description:
        "Crafting distinctive, scalable, and impactful logos that embody your brand's identity and vision.",
    },
    {
      icon: <Framer />,
      title: "Framer Design",
      description:
        "Bringing ideas to life with interactive, user-centered Framer designs that simplify complexity and elevate user experience.",
    },
    {
      icon: <SplinePointer />,
      title: "Graphic Design",
      description:
        "Crafting bold, engaging, and versatile graphic designs that elevate your brand and captivate your audience.",
    },
  ];

  const keywords = [
    { label: "Website Design", icon: <Layout size={20} /> },
    { label: "Logo Design", icon: <DraftingCompass size={20} /> },
    { label: "Branding", icon: <Zap size={20} /> },
    { label: "Graphic Design", icon: <Palette size={20} /> },
    { label: "Figma Design", icon: <Figma size={20} /> },
    { label: "Framer Design", icon: <Framer size={20} /> },
    { label: "Landing Page", icon: <Layout size={20} /> },
    { label: "Posters", icon: <FileText size={20} /> },
    { label: "Flyer", icon: <Lightbulb size={20} /> },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      id="services"
      className="min-h-screen pt-16 bg-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-20"
        >
          {/* Main heading */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="relative mb-16"
          >
            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black text-[#E1E1E1] mb-4 font-playfair">
              Services & <span className="italic font-normal">Expertise</span>
            </h2>
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="h-1 bg-gradient-to-r from-white/60 via-white/20 to-transparent"
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-gray-400 text-lg max-w-3xl leading-relaxed"
          >
            I craft beautiful, functional designs and solutions that bridge
            creativity and technology. Each service is tailored to bring your
            vision to life with precision and passion.
          </motion.p>
        </motion.section>

        {/* Services Grid - Asymmetric Layout */}
        <div className="relative mb-16">
          <div className="grid sm:grid-cols-6 sm:grid-rows-6 gap-4 lg:gap-6 min-h-[600px] lg:min-h-[70px]">
            {/* Service 1 - Top Right (Tall) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                opacity: { delay: 0.4, duration: 0.5 },
                scale: { delay: 0.4, duration: 0.5 },
              }}
              className="col-span-3 row-span-4 group"
            >
              <motion.div className="relative shadow-inner shadow-white/10 bg-[#0f0f0f] rounded-3xl p-8 border border-white/10 overflow-hidden h-full">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <motion.div className="mb-6 inline-flex items-center gap-4">
                      <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white/15 transition-colors duration-300 border border-white/20">
                        {services[0].icon}
                      </div>
                      <h3 className="text-2xl font-bold text-[#E1E1E1]">
                        {services[0].title}
                      </h3>
                    </motion.div>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      {services[0].description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Service 2 - Top Left (Large) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                opacity: { delay: 0.3, duration: 0.5 },
                scale: { delay: 0.3, duration: 0.5 },
              }}
              className="col-span-3 row-span-3 group"
            >
              <motion.div className="relative shadow-inner shadow-white/10 bg-[#0f0f0f] rounded-3xl p-8 overflow-hidden h-full">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <motion.div className="mb-6 inline-flex items-center gap-4">
                      <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white transition-colors duration-300 border border-white/20">
                        {services[1].icon}
                      </div>
                      <h3 className="text-2xl font-bold text-[#E1E1E1]">
                        {services[1].title}
                      </h3>
                    </motion.div>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      {services[1].description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Service 3 - Bottom Left (Wide) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                opacity: { delay: 0.4, duration: 0.5 },
                scale: { delay: 0.4, duration: 0.5 },
              }}
              className="col-span-3 row-span-4 group"
            >
              <motion.div className="relative shadow-inner shadow-white/10 bg-[#0f0f0f] rounded-3xl p-8 border border-white/10 overflow-hidden h-full">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <motion.div className="mb-6 inline-flex items-center gap-4">
                      <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white/15 transition-colors duration-300 border border-white/20">
                        {services[2].icon}
                      </div>
                      <h3 className="text-2xl font-bold text-[#E1E1E1]">
                        {services[2].title}
                      </h3>
                    </motion.div>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      {services[2].description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Service 4 - Bottom Center (Medium) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                opacity: { delay: 0.3, duration: 0.5 },
                scale: { delay: 0.3, duration: 0.5 },
              }}
              className="col-span-3 row-span-3 group"
            >
              <motion.div className="relative shadow-inner shadow-white/10 bg-[#0f0f0f] rounded-3xl p-8 overflow-hidden h-full">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <motion.div className="mb-6 inline-flex items-center gap-4">
                      <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white transition-colors duration-300 border border-white/20">
                        {services[3].icon}
                      </div>
                      <h3 className="text-2xl font-bold text-[#E1E1E1]">
                        {services[3].title}
                      </h3>
                    </motion.div>

                    <p className="text-gray-400 text-sm leading-relaxed">
                      {services[3].description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Marquee Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mt-32 py-16"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mb-12"
          >
            <h3 className="text-3xl font-bold text-[#E1E1E1] text-center">
              Skills & Services
            </h3>
          </motion.div>

          <div className="relative overflow-hidden bg-gradient-to-r from-black via-[#0f0f0f] to-black rounded-2xl py-8">
            <div className="flex gap-8 whitespace-nowrap">
              <motion.div
                animate={{ x: [0, -2000] }}
                transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                className="flex gap-8 flex-shrink-0"
              >
                {[...keywords, ...keywords].map((keyword, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-3 px-6 py-3 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors duration-300 cursor-pointer flex-shrink-0"
                  >
                    <span className="text-white/70">{keyword.icon}</span>
                    <span className="text-white font-medium text-sm">
                      {keyword.label}
                    </span>
                  </div>
                ))}
              </motion.div>
            </div>

            <div className="absolute left-0 top-0 bottom-0 w-20 bg-gradient-to-r from-black to-transparent pointer-events-none"></div>
            <div className="absolute right-0 top-0 bottom-0 w-20 bg-gradient-to-l from-black to-transparent pointer-events-none"></div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Services;

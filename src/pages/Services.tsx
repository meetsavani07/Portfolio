import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";
import {
  Layout,
  DraftingCompass,
  Framer,
  SplinePointer,
  Figma,
  FileText,
  Lightbulb,
  Palette,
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

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      id="services"
      className="min-h-screen pt-16 bg-black relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* ================= HEADER ================= */}
        <motion.section
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-20"
        >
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

        {/* ================= SERVICES GRID ================= */}
        <div className="relative mb-16">
          <div className="grid sm:grid-cols-6 sm:grid-rows-6 gap-4 lg:gap-6 min-h-[600px]">
            {/* Service 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="col-span-3 row-span-4 group"
            >
              <div className="relative shadow-inner shadow-white/10 bg-[#0f0f0f] rounded-3xl p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
                      {services[0].icon}
                    </div>
                    <h3 className="text-2xl font-bold text-[#E1E1E1]">
                      {services[0].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {services[0].description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-3 row-span-3 group"
            >
              <div className="relative shadow-inner shadow-white/10 bg-[#0f0f0f] rounded-3xl p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
                      {services[1].icon}
                    </div>
                    <h3 className="text-2xl font-bold text-[#E1E1E1]">
                      {services[1].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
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
              className="col-span-3 row-span-4 group"
            >
              <div className="relative shadow-inner shadow-white/10 bg-[#0f0f0f] rounded-3xl p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
                      {services[2].icon}
                    </div>
                    <h3 className="text-2xl font-bold text-[#E1E1E1]">
                      {services[2].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {services[2].description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Service 4 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-3 row-span-3 group"
            >
              <div className="relative shadow-inner shadow-white/10 bg-[#0f0f0f] rounded-3xl p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center border border-white/20">
                      {services[3].icon}
                    </div>
                    <h3 className="text-2xl font-bold text-[#E1E1E1]">
                      {services[3].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-sm leading-relaxed">
                    {services[3].description}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
        {/* ================= MARQUEE ================= */}
        <div className="relative mb-10 overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

          <Marquee className="[--duration:40s]">
            {[
              { name: "Website Design", icon: Layout },
              { name: "Logo Design", icon: DraftingCompass },
              { name: "Braning", icon: Zap },
              { name: "Graphic Design", icon: Palette },
              { name: "Fignma Design", icon: Figma },
              { name: "Framer Design", icon: Framer },
              { name: "Landing Page", icon: Layout },
              { name: "Posters", icon: FileText },
              { name: "Flyer", icon: Lightbulb },              
            ].map((item, index) => (
              <div
                key={index}
                className="mx-4 flex items-center gap-3 px-6 py-4
                           bg-[#0f0f0f] border border-white/10
                           rounded-2xl shadow-inner shadow-white/5
                           hover:bg-white/5 transition-colors
                           whitespace-nowrap cursor-target"
              >
                <item.icon size={18} className="text-white/80" />
                <span className="text-sm font-medium text-gray-300">
                  {item.name}
                </span>
              </div>
            ))}
          </Marquee>
        </div>

        {/* ================= MARQUEE ================= */}
        <div className="relative">
          <div className="absolute left-0 top-0 bottom-0 w-40 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-40 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

          <Marquee direction="right" className="[--duration:40s]">
            {[
              { name: "Website Design", icon: Layout },
              { name: "Logo Design", icon: DraftingCompass },
              { name: "Braning", icon: Zap },
              { name: "Graphic Design", icon: Palette },
              { name: "Fignma Design", icon: Figma },
              { name: "Framer Design", icon: Framer },
              { name: "Landing Page", icon: Layout },
              { name: "Posters", icon: FileText },
              { name: "Flyer", icon: Lightbulb },              
            ].map((item, index) => (
              <div
                key={index}
                className="mx-4 flex items-center gap-3 px-6 py-4
                           bg-[#0f0f0f] border border-white/10
                           rounded-2xl shadow-inner shadow-white/5
                           hover:bg-white/5 transition-colors
                           whitespace-nowrap cursor-target"
              >
                <item.icon size={18} className="text-white/80" />
                <span className="text-sm font-medium text-gray-300">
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

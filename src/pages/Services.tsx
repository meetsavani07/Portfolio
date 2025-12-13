import { motion } from "framer-motion";
import {
  PenTool,
  Layout,
  Database,
  Globe,
  Settings,
  ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

const Services = () => {
  const services = [
    {
      icon: <PenTool size={28} />,

      title: "Brand Identity Design",
      description:
        "Creating memorable and cohesive brand identities that communicate your brand’s personality and values.",
      technologies: [
        "Logo Design",
        "Brand Guidelines",
        "Color Theory",
        "Typography",
        "Visual Identity Systems",
      ],
      color: "from-pink-500 to-rose-500",
    },
    {
      icon: <Layout size={28} />,

      title: "Graphic & Print Design",
      description:
        "High-quality print and digital designs that deliver clear messages and reflect your brand professionally.",
      technologies: [
        "Adobe Illustrator",
        "Adobe Photoshop",
        "Canva",
        "Brochure Design",
        "Business Cards",
        "Posters",
        "Flyers",
      ],
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Database size={28} />,

      title: "Illustration & Digital Art",
      description:
        "Custom illustrations and digital artwork tailored to your brand, project, or creative vision.",
      technologies: [
        "Procreate",
        "Adobe Fresco",
        "Vector Illustration",
        "Character Design",
        "Digital Painting",
      ],
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: <Globe size={28} />,
      title: "Social Media Design",
      description:
        "Eye-catching social media graphics optimized for engagement, branding, and content consistency.",
      technologies: [
        "Instagram Templates",
        "Facebook Ads",
        "YouTube Thumbnails",
        "Content Layout Design",
        "Brand Assets",
      ],
      color: "from-purple-500 to-indigo-500",
    },
    {
      icon: <Settings size={28} />,
      title: "Creative Consulting",
      description:
        "Professional guidance on visual strategy, brand enhancement, and design workflows.",
      technologies: [
        "Brand Strategy",
        "Design Direction",
        "Creative Review",
        "Visual Communication",
      ],
      color: "from-yellow-500 to-orange-500",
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
          <div className="grid grid-cols-6 grid-rows-6 gap-4 lg:gap-6 min-h-[600px] lg:min-h-[700px]">
            {/* Service 1 - Top Left (Large) */}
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
                    <motion.div className="mb-6 inline-block">
                      <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white transition-colors duration-300 border border-white/20">
                        {services[0].icon}
                      </div>
                    </motion.div>
                    <h3 className="text-2xl font-bold text-[#E1E1E1] mb-3">
                      {services[0].title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {services[0].description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Service 2 - Top Right (Tall) */}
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
                    <motion.div className="mb-6 inline-block">
                      <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white/15 transition-colors duration-300 border border-white/20">
                        {services[1].icon}
                      </div>
                    </motion.div>
                    <h3 className="text-2xl font-bold text-[#E1E1E1] mb-3">
                      {services[1].title}
                    </h3>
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
                opacity: { delay: 0.5, duration: 0.5 },
                scale: { delay: 0.5, duration: 0.5 },
              }}
              className="col-span-2 row-span-3 group"
            >
              <motion.div className="relative shadow-inner shadow-white/10 bg-[#0f0f0f] rounded-3xl p-8 overflow-hidden h-full">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <motion.div className="mb-6 inline-block">
                      <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white/15 transition-colors duration-300 border border-white/20">
                        {services[2].icon}
                      </div>
                    </motion.div>
                    <h3 className="text-2xl font-bold text-[#E1E1E1] mb-3">
                      {services[2].title}
                    </h3>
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
                opacity: { delay: 0.6, duration: 0.5 },
                scale: { delay: 0.6, duration: 0.5 },
              }}
              className="col-span-2 row-span-2 group"
            >
              <motion.div className="relative shadow-inner shadow-white/10 bg-[#0f0f0f] rounded-3xl p-8  overflow-hidden h-full">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <motion.div className="mb-6 inline-block">
                      <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white/15 transition-colors duration-300 border border-white/20">
                        {services[3].icon}
                      </div>
                    </motion.div>
                    <h3 className="text-2xl font-bold text-[#E1E1E1] mb-3">
                      {services[3].title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">
                      {services[3].description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>

            {/* Service 5 - Bottom Right (Small) */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                opacity: { delay: 0.7, duration: 0.5 },
                scale: { delay: 0.7, duration: 0.5 },
              }}
              className="col-span-2 row-span-2 group"
            >
              <motion.div className="relative shadow-inner shadow-white/10 bg-[#0f0f0f] rounded-3xl p-6  overflow-hidden h-full">
                <div className="relative z-10 h-full flex flex-col justify-between">
                  <div>
                    <motion.div className="mb-4 inline-block">
                      <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center text-white group-hover:bg-white/15 transition-colors duration-300 border border-white/20">
                        {services[4].icon}
                      </div>
                    </motion.div>
                    <h3 className="text-lg font-bold text-[#E1E1E1] mb-2">
                      {services[4].title}
                    </h3>
                    <p className="text-gray-400 text-xs leading-relaxed line-clamp-1">
                      {services[4].description}
                    </p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Signature CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="relative"
        >
          <div className="relative shadow-inner shadow-white/10 bg-[#0f0f0f] rounded-3xl p-12 overflow-hidden">
            {/* Corner decorations */}
            <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-white/20 rounded-tl-3xl"></div>
            <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-white/20 rounded-br-3xl"></div>

            <div className="relative z-10">
              <motion.h3
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2 }}
                className="text-3xl sm:text-4xl font-bold text-[#E1E1E1] mb-4"
              >
                Let's Bring Your Vision to Life
              </motion.h3>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.3 }}
                className="text-gray-400 mb-8 max-w-2xl leading-relaxed"
              >
                Ready to transform your ideas into reality? Let's collaborate
                and create something extraordinary together.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.4 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block"
              >
                <Link
                  to="/contact"
                  className="relative group h-12 bg-white text-black px-8 rounded-full flex items-center gap-2 transition-all duration-300 font-semibold overflow-hidden hover:bg-gray-100 shadow-lg"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                    animate={{ x: ["-100%", "100%"] }}
                    transition={{
                      duration: 1.5,
                      repeat: Infinity,
                      repeatDelay: 2,
                      ease: "easeInOut",
                    }}
                  />

                  <span className="relative z-10">Let's Connect</span>

                  <motion.div
                    className="relative z-10"
                    animate={{ x: [0, 3, 0] }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }}
                  >
                    <ArrowRight size={18} />
                  </motion.div>
                </Link>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Services;

import { motion } from "framer-motion";
import Marquee from "react-fast-marquee";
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
} from "lucide-react";
import image1 from "../assets/Gallery/COFFEA/COFFEA Branding Benner.png";
import image2 from "../assets/Gallery/Client/Street Feast food truck.png";
import image3 from "../assets/Gallery/TableLight/Table Light.png";
import image4 from "../assets/Gallery/Client/Snip_Hair salon.png";
import image5 from "../assets/Gallery/Client/Applis Sandaliz.png";
import image6 from "../assets/Gallery/COFFEA/Coffee Poster.jpg";
import image7 from "../assets/Gallery/Client/Avira Furniture.png";
import image8 from "../assets/Gallery/Client/Reusable Cup.png";
import image9 from "../assets/Gallery/Client/Flight Ticket Booking Services Instagram Post.png";
import image10 from "../assets/Gallery/Client/Mobile House.png";
import image11 from "../assets/Gallery/Ace Automation/Ace Automation.png";


// Concept Works
import image12 from "../assets/Gallery/Concept Work/Medicare.png";
import image13 from "../assets/Gallery/Concept Work/Drapora.jpg";
import image14 from "../assets/Gallery/Concept Work/Beauty-Makeup.jpg"
import image15 from "../assets/Gallery/Concept Work/Deliciously Simple.png";

const Services = () => {
  const services = [
    {
      icon: <Fingerprint />,
      title: "Brand Identity Design",
      description:
        "I design cohesive brand identities including logos, typography, and color systems that communicate your brand’s personality clearly and build long-term recognition and trust across all platforms.",
    },
    {
      icon: <LayoutDashboard />,
      title: "UI/UX Design",
      description:
        "I craft intuitive and user-focused interfaces through research, wireframing, and visual design, ensuring seamless user experiences that improve usability, engagement, and conversion across web and digital products.",
    },
    {
      icon: <Megaphone />,
      title: "Promotional Design",
      description:
        "I design high-impact marketing materials including banners, ads, and promotional graphics that capture attention, communicate value quickly, and support campaigns focused on growth, visibility, and conversions.",
    },
    {
      icon: <Presentation />,
      title: "Pitch Deck Design",
      description:
        "I design structured, visually refined presentations and pitch decks that transform complex information into clear, persuasive storytelling for clients, investors, and business stakeholders.",
    },
    // {
    //   icon: <Monitor />,
    //   title: 'Website Design',
    //   description:
    //     'I design modern, responsive websites that balance aesthetics and performance, creating visually compelling layouts that clearly communicate your message and provide smooth, engaging experiences on all devices.',
    // },
    // {
    //   icon: <Share2 />,
    //   title: 'Social Media Design',
    //   description:
    //     'I create eye-catching social media creatives and visual systems that strengthen brand presence, maintain consistency, and increase engagement across platforms while aligning with your marketing goals.',
    // },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      id="services"
      className="min-h-screen pt-10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* ================= HEADER ================= */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="mb-20"
        >
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="relative"
          >
            <h2 className="text-3xl sm:text-4xl lg:text-[3.2rem] text-center font-playfair font-black mb-4">
              Services &{" "}
              <span className="text-gray-400 font-transcity font-normal sm:tracking-wider">
                Expertise
              </span>
            </h2>
            <p className="text-gray-500 text-sm sm:text-lg text-center font-merriweather max-w-2xl mx-auto">
              Crafting beautiful, functional designs that bridge creativity and
              technology. Each service tailored to bring your vision to life
              with precision.
            </p>
          </motion.div>
        </motion.section>

        {/* ================= SERVICES GRID ================= */}
        <div className="relative mb-16">
          <div className="grid sm:grid-cols-6 sm:grid-rows-3 gap-4 lg:gap-6 min-h-150">
            {/* Service 1 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="col-span-3 row-span-2 group"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-4 sm:p-8 h-full">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 text-[#ffffff] bg-white/10 shadow-inner shadow-slate-50 opacity-25 rounded-full flex items-center justify-center">
                      {services[0].icon}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#E1E1E1]">
                      {services[0].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs font-bold sm:text-sm leading-relaxed text-justify">
                    {services[0].description}
                  </p>
                </div>
                <img
                  src={image1}
                  alt="Website Design"
                  className="mt-6 rounded-2xl sm:w-130 sm:h-55 mx-auto"
                />
              </div>
            </motion.div>

            {/* Service 2 */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-3 row-span-0 group"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-4 sm:p-8 h-full">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center shadow-inner shadow-slate-50 opacity-25">
                      {services[1].icon}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#E1E1E1]">
                      {services[1].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs sm:text-sm font-bold leading-relaxed text-justify">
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
              className="col-span-3 row-span-2 group"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-4 sm:p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 text-[#ffffff] bg-white/10 shadow-inner shadow-slate-50 opacity-25 rounded-full flex items-center justify-center">
                      {services[2].icon}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#E1E1E1]">
                      {services[2].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs sm:text-sm font-bold leading-relaxed text-justify">
                    {services[2].description}
                  </p>
                </div>

                <Marquee
                  className="absolute bottom-4 left-0 w-full mt-10 "
                  // speed={50}
                  gradient={true}
                  gradientWidth={70}
                  gradientColor="#0A0A0A"
                >
                  {[
                    <img
                      src={image2}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image3}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image4}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image5}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image6}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image7}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image8}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image9}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image10}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image11}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image12}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image13}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image14}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
                    />,
                    <img
                      src={image15}
                      className="h-50 mx-2 sm:mx-4 rounded-lg"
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
              className="col-span-3 row-span-1 group"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-4 sm:p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 text-[#ffffff] bg-white/10 shadow-inner shadow-slate-50 opacity-25 rounded-full flex items-center justify-center">
                      {services[3].icon}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#E1E1E1]">
                      {services[3].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs sm:text-sm font-bold leading-relaxed text-justify">
                    {services[3].description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Service 5 */}
            {/* <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-3 row-span-1 group"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-4 sm:p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 text-[#ffffff] bg-white/10 shadow-inner shadow-slate-50 opacity-25 rounded-full flex items-center justify-center">
                      {services[4].icon}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#E1E1E1]">
                      {services[4].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs sm:text-sm font-bold leading-relaxed text-justify">
                    {services[4].description}
                  </p>
                </div>
              </div>
            </motion.div> */}

            {/* Service 6 */}
            {/* <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-3 row-span-1 group"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-4 sm:p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-6">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 text-[#ffffff] bg-white/10 shadow-inner shadow-slate-50 opacity-25 rounded-full flex items-center justify-center">
                      {services[5].icon}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#E1E1E1]">
                      {services[5].title}
                    </h3>
                  </div>
                  <p className="text-gray-400 text-xs sm:text-sm font-bold leading-relaxed text-justify">
                    {services[5].description}
                  </p>
                </div>
              </div>
            </motion.div> */}
          </div>
        </div>
        {/* ================= MARQUEE ================= */}
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-48 bg-linear-to-r from-black via-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-48 bg-linear-to-l from-black via-black to-transparent z-10 pointer-events-none" />
          <Marquee>
            {[
              { name: "Brand Identity Design", icon: Fingerprint },
              { name: "UI/UX Design", icon: LayoutDashboard },
              { name: "Website Design", icon: Monitor },
              { name: "Social Media Design", icon: Share2 },
              { name: "Marketing & Campaign Design", icon: Megaphone },
              { name: "Presentation & Pitch Decks", icon: Presentation },
              { name: "Logo Design", icon: PenTool },
              { name: "Posters & Flyers", icon: FileText },
            ].map((item, index) => (
              <div
                key={index}
                className="mx-4 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-inner transition-colors whitespace-nowrap"
              >
                <item.icon size={18} className="text-white/80" />
                <span className="text-sm font-medium text-gray-300">
                  {item.name}
                </span>
              </div>
            ))}
          </Marquee>
        </div>
        <div className="relative overflow-hidden">
          <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-48 bg-linear-to-r from-black via-black to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-48 bg-linear-to-l from-black via-black to-transparent z-10 pointer-events-none" />
          <Marquee direction="right">
            {[
              { name: "Website Design", icon: Layout },
              { name: "Graphic Design", icon: Palette },
              { name: "Framer Design", icon: Framer },
              { name: "Fignma Design", icon: Figma },
              { name: "Landing Page", icon: Layout },
              { name: "Logo Design", icon: DraftingCompass },
              { name: "Campaign", icon: SplinePointer },
              { name: "Braning", icon: Zap },
              { name: "Posters", icon: FileText },
              { name: "Flyer", icon: Lightbulb },
            ].map((item, index) => (
              <div
                key={index}
                className="mx-4 flex items-center gap-3 px-6 py-4 rounded-2xl shadow-inner transition-colors whitespace-nowrap"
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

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
  Search,
  TrendingUp,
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

const ServiceIcon = ({ icon }: { icon: React.ReactNode }) => (
  <div className="w-10 h-10 text-white bg-white/10 shadow-inner shadow-slate-50/20 rounded-full flex items-center justify-center shrink-0">
    {icon}
  </div>
);

const ServiceHeader = ({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) => (
  <div className="flex items-center gap-4">
    <ServiceIcon icon={icon} />
    <h3 className="text-xl sm:text-2xl font-bold text-[#E1E1E1]">{title}</h3>
  </div>
);

const Services = () => {
  const services = [
    {
      icon: <Fingerprint size={18} />,
      title: "Brand Identity Design",
      description:
        "I design cohesive brand identities including logos, typography, and color systems that communicate your brand's personality clearly and build long-term recognition and trust across all platforms.",
    },
    {
      icon: <LayoutDashboard size={18} />,
      title: "UI/UX Design",
      description:
        "I craft intuitive and user-focused interfaces through research, wireframing, and visual design, ensuring seamless user experiences that improve usability, engagement, and conversion across web and digital products.",
    },
    {
      icon: <Megaphone size={18} />,
      title: "Promotional Design",
      description:
        "I design high-impact marketing materials including banners, ads, and promotional graphics that capture attention, communicate value quickly, and support campaigns focused on growth, visibility, and conversions.",
    },
    {
      icon: <Presentation size={18} />,
      title: "Pitch Deck Design",
      description:
        "I design structured, visually refined presentations and pitch decks that transform complex information into clear, persuasive storytelling for clients, investors, and business stakeholders.",
    },
    {
      icon: <Search size={18} />,
      title: "Design Review",
      description:
        "I audit your existing design — evaluating visual hierarchy, consistency, usability, and brand alignment — then deliver a clear, actionable report with prioritized improvements to elevate your product.",
    },
    {
      icon: <TrendingUp size={18} />,
      title: "UI/UX Improvement",
      description:
        "I identify friction points in your existing UI/UX and redesign them for better clarity, flow, and conversion — turning confusing experiences into intuitive, user-friendly interfaces.",
    },
  ];

  const marqueeImages = [
    { src: image2, alt: "Street Feast food truck promotional design" },
    { src: image3, alt: "Table Light product visual" },
    { src: image4, alt: "Snip Hair Salon social media design" },
    { src: image5, alt: "Applis Sandaliz brand visual" },
    { src: image6, alt: "COFFEA coffee poster" },
    { src: image7, alt: "Avira Furniture ad design" },
    { src: image8, alt: "Reusable Cup promotional graphic" },
    { src: image9, alt: "Flight Ticket Booking Instagram post" },
    { src: image10, alt: "Mobile House promotion" },
    { src: image11, alt: "Ace Automation website design" },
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
        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-20 text-center"
        >
          <p className="text-xs font-mono tracking-[0.3em] text-gray-500 uppercase mb-4">
            Service
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[3.2rem] font-playfair font-black mb-4">
            Services &{" "}
            <span className="text-gray-400 font-transcity font-normal sm:tracking-wider">
              Expertise
            </span>
          </h2>
          <p className="text-gray-500 text-sm sm:text-lg font-merriweather max-w-2xl mx-auto">
            Crafting beautiful, functional designs that bridge creativity and
            technology. Each service tailored to bring your vision to life with
            precision.
          </p>
        </motion.div>

        {/* SERVICES GRID */}
        <div className="relative mb-16">
          <div className="grid sm:grid-cols-6 sm:grid-rows-4 gap-4 lg:gap-6 min-h-200">

            {/* Service 1 — Brand Identity: large card with static image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="col-span-3 row-span-2 group"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-4 sm:p-8 h-full flex flex-col">
                <div className="flex flex-col gap-6">
                  <ServiceHeader icon={services[0].icon} title={services[0].title} />
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {services[0].description}
                  </p>
                </div>
                <img
                  src={image1}
                  alt="COFFEA brand identity system — logo, typography, and packaging design"
                  className="mt-6 rounded-2xl sm:w-130 sm:h-55 mx-auto object-cover"
                />
              </div>
            </motion.div>

            {/* Service 2 — UI/UX Design: text-only card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-3 row-span-1 group"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-4 sm:p-8 h-full">
                <div className="flex flex-col gap-6">
                  <ServiceHeader icon={services[1].icon} title={services[1].title} />
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {services[1].description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Service 3 — Promotional Design: marquee of portfolio images */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="col-span-3 row-span-2 group"
            >
              {/* FIX: flex-col layout instead of absolute-positioning the marquee.
                  Text now always reserves its own space, so the marquee can never
                  overlap the description — it just sits below it in normal flow. */}
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-4 sm:p-8 border border-white/10 h-full overflow-hidden flex flex-col">
                <div className="flex flex-col gap-6">
                  <ServiceHeader icon={services[2].icon} title={services[2].title} />
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {services[2].description}
                  </p>
                </div>
                <div className="mt-auto pt-6 -mx-4 sm:-mx-8 -mb-4 sm:-mb-8">
                  <Marquee
                    gradient={true}
                    gradientWidth={70}
                    gradientColor="#0A0A0A"
                  >
                    {marqueeImages.map((img, i) => (
                      <img
                        key={i}
                        src={img.src}
                        alt={img.alt}
                        width={200}
                        height={200}
                        loading="lazy"
                        // FIX: explicit width alongside height so react-fast-marquee
                        // measures the correct total width before images finish
                        // loading — without this, the loop distance is wrong and
                        // images jump/gap once they pop in.
                        className="h-32 sm:h-40 md:h-50 w-32 sm:w-40 md:w-50 mx-1.5 sm:mx-4 rounded-lg object-cover shrink-0"
                      />
                    ))}
                  </Marquee>
                </div>
              </div>
            </motion.div>

            {/* Service 4 — Pitch Deck */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-3 row-span-1 group"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-4 sm:p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-6">
                  <ServiceHeader icon={services[3].icon} title={services[3].title} />
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {services[3].description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Service 5 — Design Review */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-3 row-span-1 group"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-4 sm:p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-6">
                  <ServiceHeader icon={services[4].icon} title={services[4].title} />
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {services[4].description}
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Service 6 — UI/UX Improvement */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="col-span-3 row-span-1 group"
            >
              <div className="relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-4 sm:p-8 border border-white/10 h-full">
                <div className="flex flex-col gap-6">
                  <ServiceHeader icon={services[5].icon} title={services[5].title} />
                  <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
                    {services[5].description}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* MARQUEE ROWS */}
        <div className="space-y-0">
          {/* Row 1 — scrolls left */}
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-32 bg-linear-to-r from-black to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-32 bg-linear-to-l from-black to-transparent z-10 pointer-events-none" />
            <Marquee speed={40}>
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
                  className="mx-4 flex items-center gap-3 px-6 py-4 rounded-2xl whitespace-nowrap"
                >
                  <item.icon size={18} className="text-white/60 shrink-0" />
                  <span className="text-sm font-medium text-gray-400">
                    {item.name}
                  </span>
                </div>
              ))}
            </Marquee>
          </div>

          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-10 sm:w-32 bg-linear-to-r from-black to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-10 sm:w-32 bg-linear-to-l from-black to-transparent z-10 pointer-events-none" />
            <Marquee direction="right" speed={40}>
              {[
                { name: "Website Design", icon: Layout },
                { name: "Graphic Design", icon: Palette },
                { name: "Framer Design", icon: Framer },
                { name: "Figma Design", icon: Figma },
                { name: "Landing Page", icon: Layout },
                { name: "Logo Design", icon: DraftingCompass },
                { name: "Campaign", icon: SplinePointer },
                { name: "Branding", icon: Zap },
                { name: "Posters", icon: FileText },
                { name: "Flyer", icon: Lightbulb },
              ].map((item, index) => (
                <div
                  key={index}
                  className="mx-4 flex items-center gap-3 px-6 py-4 rounded-2xl whitespace-nowrap"
                >
                  <item.icon size={18} className="text-white/60 shrink-0" />
                  <span className="text-sm font-medium text-gray-400">
                    {item.name}
                  </span>
                </div>
              ))}
            </Marquee>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default Services;
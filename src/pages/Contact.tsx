import { motion } from "framer-motion";
import contact from "../assets/BackGround/contact1.png";

const socials = [
  { href: "https://www.instagram.com/", label: "Instagram", icon: "IG" },
  { href: "https://www.behance.net/", label: "Behance", icon: "Be" },
  { href: "https://dribbble.com/", label: "Dribbble", icon: "Dr" },
  { href: "mailto:hello@email.com", label: "Email", icon: "@" },
  { href: "https://linkedin.com/", label: "LinkedIn", icon: "In" },
];

const Contact = () => {
  const radius = 180;

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-10 "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-satoshi mb-6">
            Let’s Work{" "}
            <span className="text-gray-400 italic font-normal">
              Together
            </span>
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto text-lg font-mono leading-relaxed mb-6">
            Looking for a graphic designer who builds brands, not just visuals?
            Let’s create design that communicates clearly and converts.
          </p>

          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 max-w-2xl mx-auto border border-slate-700/50">
            <p className="text-purple-400 font-medium">
              💼 Freelance Services: Click any method below for project discussions
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Or fill out the form for detailed project requirements and quotes
            </p>
          </div>
        </motion.div>

        {/* CENTER IMAGE + SOCIAL LINKS */}
        <div className="relative flex justify-center items-center">
          {/* Image */}
          <img
            src={contact}
            alt="Contact"
            width={420}
            className="rounded-full relative z-10"
          />

          {/* Social Icons */}
          {socials.map((item, index) => {
            const angle =
              (index / socials.length) * Math.PI * 2 - Math.PI / 2;

            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                className="absolute w-12 h-12 flex items-center justify-center
                           rounded-full bg-white/10 backdrop-blur
                           border border-white/20 text-white text-sm font-medium
                           hover:scale-110 hover:bg-purple-500/30
                           transition-all duration-300"
                style={{
                  transform: `translate(${x}px, ${y}px)`,
                }}
              >
                {item.icon}
              </a>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;

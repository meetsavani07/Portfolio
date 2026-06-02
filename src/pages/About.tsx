import type React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import avatar from "../assets/avatar/Photo.png";
import { skills, experience } from "../constants/about";
import { Mail, MessageSquareText, Linkedin } from "lucide-react";

const About: React.FC = () => {
  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      id="about"
      className="pt-10 relative overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-16"
        >
          <h1 className="text-2xl sm:text-4xl lg:text-[3rem] text-[#F8F8F8] text-center font-playfair font-black mb-4">
            Let Me Introduce{" "}
            <span className="text-gray-400 font-tinos">Myself</span>
          </h1>
          <p className="text-gray-500 text-sm sm:text-lg text-center font-merriweather max-w-2xl mx-auto">
            A passionate designer crafting meaningful digital experiences through creativity and precision.
          </p>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column - Profile Card */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="flex justify-center"
          >
            {/* Combined Profile Card */}
            <div className="w-full max-w-sm sm:max-w-md rounded-2xl overflow-hidden shadow-inner shadow-white/20 bg-[#0A0A0A]">
              {/* Profile Image Section */}
              <div className="relative">
                <div className="flex items-center justify-center p-4 sm:p-8">
                  <img
                    src={avatar}
                    alt="Meet Savani"
                    className="w-full h-full object-contain rounded-2xl"
                  />
                </div>
              </div>

              {/* Profile Info Section */}
              <div className="px-4 sm:px-6">
                <h2 className="text-xl sm:text-2xl font-playfair font-black text-gray-300 mb-2 text-center">
                  Hello I am Meet Savani
                </h2>
                <p className="text-gray-400 text-sm font-merriweather mb-6 text-center">
                  UI/UX Interaction Designer Based in Surat, India.
                </p>

                {/* Social Icons */}
                <div className="flex items-center justify-center gap-4 mb-4">
                  <a
                    href="mailto:savanimeet11@gmail.com"
                    className="p-3 hover:bg-white/10 rounded-lg transition-colors duration-200"
                  >
                    <Mail
                      size={18}
                      className="text-gray-400 hover:text-[#E1E1E1]"
                    />
                  </a>
                  <a
                    href="https://wa.me/9824357565"
                    className="p-3 hover:bg-white/10 rounded-lg transition-colors duration-200"
                  >
                    <MessageSquareText
                      size={18}
                      className="text-gray-400 hover:text-[#E1E1E1]"
                    />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/meet-savani-30088931b/"
                    className="p-3 hover:bg-white/10 rounded-lg transition-colors duration-200"
                  >
                    <Linkedin
                      size={18}
                      className="text-gray-400 hover:text-[#E1E1E1]"
                    />
                  </a>
                </div>

                {/* Connect Button */}
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex justify-center items-center pb-4 sm:pb-6"
                >
                  <Link
                    to="/contact"
                    className="relative group h-12 px-7 py-3 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-full flex items-center gap-3 transition-all duration-300 font-semibold overflow-hidden"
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
                    <motion.span className="relative z-10 font-merriweather text-gray-300">
                      Let's Talk
                    </motion.span>
                  </Link>
                </motion.div>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Bio & Experience */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            {/* Bio Section Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="p-6 sm:p-8 rounded-2xl shadow-inner shadow-white/20 bg-[#0A0A0A] justify-center"
            >
              <p className="text-gray-300 text-sm sm:text-base leading-relaxed text-justify">
                I’m Meet Savani, a graphic and digital designer who builds
                clean, functional, conversion-focused design systems. My work is
                rooted in problem-solving—clarifying messages, strengthening
                brand perception, and driving users toward meaningful action.
              </p>
            </motion.div>

            {/* Skills Section Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="p-6 sm:p-8 rounded-2xl shadow-inner shadow-white/20 bg-[#0A0A0A]"
            >
              <h3 className="text-sm font-mono text-gray-500 tracking-widest uppercase mb-6">
                Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill, index) => (
                  <motion.span
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.4 + index * 0.05 }}
                    className="px-2 sm:px-4 py-1 sm:py-2 rounded-lg bg-black text-[#E1E1E1] text-sm  transition-all duration-200 cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Experience Section Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="p-6 sm:p-8 rounded-2xl shadow-inner shadow-white/20 bg-[#0A0A0A]"
            >
              <h3 className="text-sm font-mono text-gray-500 tracking-widest uppercase mb-6">
                Experience
              </h3>
              <div className="space-y-5">
                {experience.map((exp, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.08 }}
                    className="flex items-start justify-between gap-4"
                  >
                    <div className="flex-1 min-w-0">
                      <p className="text-gray-400 text-xs sm:text-sm">
                        {exp.role}
                      </p>
                      <p className="font-semibold">{exp.company}</p>
                    </div>
                    <div className="text-gray-500 text-xs sm:text-sm whitespace-nowrap ml-4">
                      {exp.year}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default About;

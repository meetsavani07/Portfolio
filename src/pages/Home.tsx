import React from "react";
import { motion } from "framer-motion";
import { useProjectStats } from "../hooks/useProjectStats";
import { skills } from "../constants/journey";
import {
  ArrowRight,
  Linkedin,
  Twitter,
  MailCheck,
  MessageSquareText,
} from "lucide-react";
import { Link } from "react-router-dom";
import WordListSwap from "../components/WordListSwap";

const Home: React.FC = () => {
  const projectStats = useProjectStats();

  return (
    <>
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen flex items-center bg-gradient-to-br from-black relative overflow-hidden"
      >
        {/* Content Layer */}
        <div className="w-full px-4 sm:px-6 lg:px-8 py-20 flex justify-center items-center relative z-10">
          <div className="w-full flex justify-center">
            {/* Content */}
            <motion.div
              initial={{ x: -100, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="max-w-2xl text-center"
            >
              <motion.div
                initial={{ scale: 0.8 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mb-6"
              >
                <h1 className="text-4xl md:text-5xl font-black mb-6">
                  <span className="text-4xl ml-6">Hi There!</span>
                  <motion.span
                    className="wave text-4xl ml-3 inline-block"
                    role="img"
                    aria-labelledby="wave"
                    animate={{ rotate: [10, 30, 10] }}
                    transition={{ repeat: Infinity, duration: 2 }}
                  >
                    👋🏻
                  </motion.span>
                  <br />
                  <span className="text-white">I'm </span>
                  <span className="bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
                    Meet Savani
                  </span>
                  <div className="text-3xl md:text-4xl mt-7 -mb-5 h-14">
                    {/* <RotatingText
                      texts={["UI & UX Designer", "Graphic Designer", "Creative Mind"]}
                      mainClassName="px-2 sm:px-2 md:px-3 overflow-hidden py-0.5 sm:py-1 md:py-2 justify-center rounded-lg"
                      staggerFrom={"last"}
                      initial={{ y: "100%" }}
                      animate={{ y: 0 }}
                      exit={{ y: "-120%" }}
                      staggerDuration={0.025}
                      splitLevelClassName="overflow-hidden pb-0.5 sm:pb-1 md:pb-1"
                      transition={{
                        type: "spring",
                        damping: 30,
                        stiffness: 400,
                      }}
                      rotationInterval={3000}
                    /> */}
                    <WordListSwap
                      words={[
                        "UI & UX Designer",
                        "Graphic Designer",
                        "Creative Mind",
                        "Visual Storyteller",
                        "Brand Strategist",
                        "Product Innovator",
                        "Digital Artist",
                        "Creative Thinker",
                        "Design Enthusiast",
                        "Illustrator",
                      ]}
                      animation="scroll-vertical"
                      interval={2000}
                      className="text-purple-500"
                    />
                  </div>
                </h1>
              </motion.div>

              <motion.p
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-gray-300 text-lg mb-8 font-mono leading-relaxed"
              >
                Crafting digital experiences that blend creativity with
                technical excellence. With {projectStats.completedProjects}+
                completed projects and expertise in {skills.length}+
                technologies, let's bring your vision to life.
              </motion.p>

              {/* Buttons & Social Links */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-6"
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="relative group inline-block"
                >
                  {/* Animated background glow */}
                  <motion.div
                    className="absolute -inset-1 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 rounded-xl blur opacity-0 group-hover:opacity-75 transition-all duration-500"
                    animate={{
                      background: [
                        "linear-gradient(45deg, #8b5cf6, #ec4899, #8b5cf6)",
                        "linear-gradient(45deg, #ec4899, #8b5cf6, #ec4899)",
                        "linear-gradient(45deg, #8b5cf6, #ec4899, #8b5cf6)",
                      ],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Infinity,
                      ease: "linear",
                    }}
                  />

                  {/* Floating particles effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute w-1 h-1 bg-white rounded-full"
                        style={{
                          left: `${20 + i * 15}%`,
                          top: `${30 + (i % 2) * 40}%`,
                        }}
                        animate={{
                          y: [-10, -20, -10],
                          opacity: [0, 1, 0],
                          scale: [0, 1, 0],
                        }}
                        transition={{
                          duration: 2,
                          repeat: Infinity,
                          delay: i * 0.2,
                          ease: "easeInOut",
                        }}
                      />
                    ))}
                  </div>

                  <Link
                    to="/contact"
                    className="relative group bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 px-8 py-4 rounded-xl flex items-center gap-3 transition-all duration-300 shadow-lg hover:shadow-purple-500/50 font-semibold overflow-hidden"
                  >
                    {/* Shimmer effect */}
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                      animate={{
                        x: ["-100%", "100%"],
                      }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 2,
                        ease: "easeInOut",
                      }}
                    />

                    {/* Button content */}
                    <motion.span
                      className="relative z-10"
                      animate={{
                        color: ["#ffffff", "#f0f0f0", "#ffffff"],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      Get in touch
                    </motion.span>

                    <motion.div
                      className="relative z-10"
                      animate={{
                        x: [0, 5, 0],
                        rotate: [0, 15, 0],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    >
                      <ArrowRight
                        size={20}
                        className="group-hover:translate-x-1 transition-transform duration-300"
                      />
                    </motion.div>

                    {/* Ripple effect on hover */}
                    <motion.div
                      className="absolute inset-0 bg-white/10 rounded-xl opacity-0 group-hover:opacity-100"
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                    />
                  </Link>
                </motion.div>

                <div className="flex gap-4">
                  {[
                    {
                      href: "https://www.linkedin.com/in/meet-savani-30088931b/",
                      icon: Linkedin,
                      label: "LinkedIn",
                    },
                    {
                      href: "https://x.com/meetsavani07",
                      icon: Twitter,
                      label: "Twitter",
                    },
                    {
                      href: "mailto:savanimeet11@gmail.com",
                      icon: MailCheck,
                      label: "Email",
                    },
                    {
                      href: "https://wa.me/9824357565",
                      icon: MessageSquareText,
                      label: "WhatsApp",
                    },
                  ].map((social, index) => (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={social.label}
                      className="p-3 bg-slate-800/50 hover:bg-slate-700/50 rounded-xl text-gray-400 hover:text-purple-400 transition-all duration-300 
             border border-slate-700/50 hover:border-purple-500/50 group shadow-md hover:shadow-purple-500/20"
                      // Initial mount animation
                      initial={{ opacity: 0, y: 20, scale: 0.9 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      // Hover + Tap animations
                      whileHover={{
                        scale: 1.15,
                        y: -4,
                        rotate: 2,
                        boxShadow: "0px 8px 20px rgba(168, 85, 247, 0.3)",
                        transition: {
                          type: "spring",
                          stiffness: 260,
                          damping: 15,
                        },
                      }}
                      whileTap={{
                        scale: 0.9,
                        rotate: -2,
                        transition: { type: "spring", stiffness: 300 },
                      }}
                      // Stagger-friendly delay
                      transition={{
                        delay: 0.8 + index * 0.1,
                        type: "spring",
                        stiffness: 120,
                      }}
                    >
                      <motion.div
                        whileHover={{
                          rotate: -6,
                          transition: { type: "spring", stiffness: 200 },
                        }}
                        className="flex items-center justify-center"
                      >
                        <social.icon size={20} />
                      </motion.div>
                    </motion.a>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* About Section */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="min-h-screen bg-gradient-to-br from-black flex flex-col items-center px-4 sm:px-6 lg:px-8"
      >
        <div className="flex flex-col items-center justify-center w-full max-w-6xl min-h-screen py-20">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="w-full px-4"
          >
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-center mb-12"
            >
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black leading-tight mb-8">
                LET ME{" "}
                <span className="bg-gradient-to-r from-pink-400 via-purple-500 to-purple-600 bg-clip-text text-transparent">
                  INTRODUCE{" "}
                </span>
                MYSELF
              </h1>
            </motion.div>

            <div className="bg-slate-800/30 backdrop-blur-sm rounded-2xl mb-10 p-4 sm:p-6 lg:p-8 border border-slate-700/50 hover:border-purple-500/30 transition-all duration-300">
              <div className="space-y-4 sm:space-y-6 text-gray-300 font-mono leading-relaxed text-sm sm:text-base">
                {[
                  "I'm a passionate graphic designer with a creative mindset and a dedication to crafting visually stunning and impactful designs. 🎨",
                  "My expertise lies in modern design tools, particularly Adobe Creative Suite Photoshop, Illustrator, XD and Figma. I love transforming concepts into visually engaging designs that resonate with audiences.",
                  "I have a strong foundation in typography, color-theory, and visual-storytelling, and I'm constantly refining my skills and exploring new design trends.",
                  "My approach combines clean, minimalistic design principles with innovative design trends to create unique and memorable visuals. I'm particularly focused on user-centered design and ensuring accessibility in my work.",
                  "Currently exploring motion graphics and animation to add dynamic elements to my design projects.",
                  "I believe in the power of continuous creativity and staying updated with the latest design trends and tools. 💡",
                ].map((text, index) => (
                  <motion.p
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    className="hover:text-white transition-colors duration-300 p-2 sm:p-4 rounded-lg hover:bg-slate-700/20"
                  >
                    {text.split(" ").map((word, wordIndex) => {
                      const isHighlight = [
                        "Photoshop",
                        "Illustrator",
                        "XD",
                        "Figma",
                        "CSS3",
                        "typography",
                        "color-theory",
                        "visual-storytelling",
                      ].includes(word.replace(",", "").replace(".", ""));
                      return (
                        <span
                          key={wordIndex}
                          className={
                            isHighlight ? "text-purple-400 font-semibold" : ""
                          }
                        >
                          {word}{" "}
                        </span>
                      );
                    })}
                  </motion.p>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
};

export default Home;

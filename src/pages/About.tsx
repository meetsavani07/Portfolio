import type React from 'react';
import { motion } from 'framer-motion';
import { Github, Instagram, Twitter } from 'lucide-react';
import avatar from '../assets/avatar/home-main.svg';

const About: React.FC = () => {
  const skills = [
    'Product Design',
    'UX Design',
    'UI Design',
    'Framer',
    'Branding',
    'Webflow',
  ];

  const experience = [
    { role: 'Freelance', company: 'GreenLeaf Co', year: '2021' },
    { role: 'UX/UI Designer', company: 'UrbanFit Studio', year: '2022' },
    { role: 'Product Designer', company: 'PixelCraft Studios', year: '2023' },
    { role: 'Graphic Designer', company: 'VistaWorks', year: '2024' },
  ];

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      id="about"
      className="min-h-screen relative overflow-hidden bg-[#0A0A0A]"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mb-16"
        >
          <p className=" text-gray-400 text-sm text-center font-inter font-black tracking-widest uppercase mb-4">
            Expert Designer
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-5xl text-center font-satoshi mb-4">
            Meet Savani,{' '}
            <span className="text-gray-400 font-['Playfair_Display'] italic font-normal">
              Your Designer
            </span>
          </h1>
          <p className="text-gray-500 text-base text-center font-inter max-w-2xl mx-auto">
            Brief initial presentation of myself and my previous experiences.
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
            <div className="w-full max-w-sm sm:max-w-md rounded-2xl overflow-hidden shadow-inner shadow-white/10 bg-[#0f0f0f]">
              {/* Profile Image Section */}
              <div className="relative">
                <div className="aspect-[3/4] flex items-center justify-center p-4 sm:p-8">
                  <img
                    src={avatar}
                    alt="Meet Savani"
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>

              {/* Profile Info Section */}
              <div className="px-4 sm:px-6">
                <h2 className="text-xl sm:text-2xl font-black text-[#E1E1E1] mb-2 text-center">
                  Hello I am Meet Savani
                </h2>
                <p className="text-gray-400 text-sm mb-6 text-center">
                  UI/UX Interaction Designer Based in Berlin.
                </p>

                {/* Social Icons */}
                <div className="flex items-center justify-center gap-4 mb-6 sm:mb-8">
                  <a
                    href="#"
                    className="p-3 hover:bg-white/10 rounded-lg transition-colors duration-200"
                  >
                    <Twitter
                      size={18}
                      className="text-gray-400 hover:text-[#E1E1E1]"
                    />
                  </a>
                  <a
                    href="#"
                    className="p-3 hover:bg-white/10 rounded-lg transition-colors duration-200"
                  >
                    <Instagram
                      size={18}
                      className="text-gray-400 hover:text-[#E1E1E1]"
                    />
                  </a>
                  <a
                    href="#"
                    className="p-3 hover:bg-white/10 rounded-lg transition-colors duration-200"
                  >
                    <Github
                      size={18}
                      className="text-gray-400 hover:text-[#E1E1E1]"
                    />
                  </a>
                </div>

                {/* Connect Button */}
                <div className="flex justify-center items-center pb-4 sm:pb-6">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="py-3 px-5 font-semibold bg-black shadow-[#FFFAFA] shadow-sm rounded-full transition-colors duration-200"
                  >
                    Connect with me
                  </motion.button>
                </div>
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
              className="p-6 sm:p-8 rounded-2xl shadow-inner shadow-white/10 bg-[#0f0f0f]"
            >
              <p className="text-gray-300 text-base leading-relaxed">
                I'm Meet Savani, a dedicated Web Designer & Developer based in
                the vibrant city of Berlin, Germany. I specialize in creative
                design with seamless technical execution to craft exceptional
                digital experiences.
              </p>
            </motion.div>

            {/* Skills Section Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="p-6 sm:p-8 rounded-2xl shadow-inner shadow-white/10 bg-[#0f0f0f]"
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
                    className="px-4 py-2 rounded-lg bg-black text-[#E1E1E1]] text-sm  transition-all duration-200 cursor-default"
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
              className="p-6 sm:p-8 rounded-2xl shadow-inner shadow-white/10 bg-[#0f0f0f]"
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
                      <p className="text-gray-400 text-sm">{exp.role}</p>
                      <p className="ttext-[#E1E1E1] font-semibold">
                        {exp.company}
                      </p>
                    </div>
                    <div className="text-gray-500 text-sm whitespace-nowrap ml-4">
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

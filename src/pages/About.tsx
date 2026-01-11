import type React from "react";
import { motion } from "framer-motion";
import avatar from "../assets/avatar/Photo.png";
import { skills, experience } from "../constants/about";
import styled from "styled-components";
import globe from "../assets/icons/globe.png";
import mail from "../assets/icons/mail.png";
import whatsapp from "../assets/icons/whatsapp.png";
import call from "../assets/icons/call.png";
import linkedin from "../assets/icons/linkedin.png";
import pinterest from "../assets/icons/pinterest.png";
import dribbble from "../assets/icons/dribbble.png";
import behance from "../assets/icons/behance.png";
import x from "../assets/icons/x.png";

const About: React.FC = () => {
  const handlePhoneClick = () => {
    window.location.href = "https://wa.me/9824357565";
  };

  const handleEmailClick = () => {
    window.location.href = "mailto:savanimeet11@gmail.com";
  };

  const handleLinkedinClick = () => {
    window.open("https://www.linkedin.com/in/meet-savani-30088931b/", "_blank");
  };

  const handleCallClick = () => {
    window.location.href = "tel:+919824357565";
  };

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
          <h1 className="text-2xl sm:text-4xl lg:text-[3rem] text-center font-playfair font-black mb-4">
            Let Me Introduce{" "}
            <span className="text-gray-400 font-transcity font-normal sm:tracking-wider">
              Myself
            </span>
          </h1>
          <p className="text-gray-500 text-sm sm:text-lg text-center font-merriweather max-w-2xl mx-auto">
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
                <h2 className="text-xl sm:text-2xl font-black text-[#E1E1E1] mb-2 text-center">
                  Hello I am Meet Savani
                </h2>
                <p className="text-gray-400 text-sm mb-6 text-center">
                  UI/UX Interaction Designer Based in Surat, India.
                </p>

                {/* Social Icons */}
                <p className="flex text-center justify-center mb-7 font-playfair">
                  Connect With Me
                </p>
                <div className="flex items-center justify-center mb-5 hover:mt-5">
                  <StyledWrapper>
                    <div className="buttons">
                      {/* Main Button */}
                      <button className="main-button">
                        <img src={globe} alt="" />
                      </button>

                      {/* Mail  */}
                      <button
                        className="mail-button button"
                        onClick={handleEmailClick}
                        style={{
                          transitionDelay: "0.1s, 0s, 0.1s",
                          transitionProperty:
                            "translate, background, box-shadow",
                        }}
                      >
                        <img src={mail} alt="Email" />
                      </button>

                      <button
                        className="whatsapp-button button"
                        onClick={handlePhoneClick}
                        style={{
                          transitionDelay: "0.1s, 0s, 0.1s",
                          transitionProperty:
                            "translate, background, box-shadow",
                        }}
                      >
                        <img src={whatsapp} alt="WhatsApp" />
                      </button>

                      {/* Call */}
                      <button
                        className="call-button button"
                        onClick={handleCallClick}
                        style={{
                          transitionDelay: "0.2s, 0s, 0.2s",
                          transitionProperty:
                            "translate, background, box-shadow",
                        }}
                      >
                        <img src={call} alt="Call" />
                      </button>

                      {/* linkedin */}
                      <button
                        className="linkedin-button button"
                        onClick={handleLinkedinClick}
                        style={{
                          transitionDelay: "0.3s, 0s, 0.3s",
                          transitionProperty:
                            "translate, background, box-shadow",
                        }}
                      >
                        <img src={linkedin} alt="LinkedIn" />
                      </button>

                      {/* pinterest */}
                      <button
                        className="pinterest-button button"
                        style={{
                          transitionDelay: "0.4s, 0s, 0.4s",
                          transitionProperty:
                            "translate, background, box-shadow",
                        }}
                      >
                        <img src={pinterest} alt="" />
                      </button>

                      {/* dribbble */}
                      <button
                        className="dribbble-button button"
                        style={{
                          transitionDelay: "0.5s, 0s, 0.5s",
                          transitionProperty:
                            "translate, background, box-shadow",
                        }}
                      >
                        <img src={dribbble} alt="" />
                      </button>

                      {/* behance */}
                      <button
                        className="behance-button button"
                        style={{
                          transitionDelay: "0.6s, 0s, 0.6s",
                          transitionProperty:
                            "translate, background, box-shadow",
                        }}
                      >
                        <img src={behance} alt="" />
                      </button>

                      {/* x */}
                      <button
                        className="x-button button"
                        style={{
                          transitionDelay: "0.7s, 0s, 0.7s",
                          transitionProperty:
                            "translate, background, box-shadow",
                        }}
                      >
                        <img src={x} alt="" />
                      </button>
                    </div>
                  </StyledWrapper>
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
                      <p className="text-gray-400 text-xs sm:text-sm">{exp.role}</p>
                      <p className="ttext-[#E1E1E1] font-semibold">
                        {exp.company}
                      </p>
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

const StyledWrapper = styled.div`
  .buttons {
    position: relative;
    display: grid;
    place-items: center;
    height: fit-content;
    width: fit-content;
    transition: 0.3s;
    border-radius: 50%;
  }

  .buttons:hover {
    padding: 50px;
  }

  .buttons:hover .button {
    box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1),
      0 12px 30px rgba(0, 0, 0, 0.6);
    cursor: pointer;
  }

  .main-button {
    position: relative;
    display: grid;
    place-items: center;
    padding: 10px;
    border: none;
    background: #0f0f0f;
    box-shadow: inset 0 10px 10px rgba(255, 255, 255, 0.1),
      0 12px 30px rgba(0, 0, 0, 0.7);
    border-radius: 50%;
    transition: 0.2s;
    z-index: 100;
  }

  .button {
    position: absolute;
    display: grid;
    place-items: center;
    padding: 10px;
    border: none;
    background: #0f0f0f;
    box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.08),
      0 8px 20px rgba(255, 255, 255, 0);
    transition: 0.3s;
    border-radius: 50%;
  }

  /* BRAND COLORS ON HOVER — KEPT CLEAN */

  .buttons:hover .mail-button {
    translate: 0px -70px;
  }

  .buttons:hover .whatsapp-button {
    translate: 47px -47px;
  }

  .buttons:hover .call-button {
    translate: 70px 0px;
  }

  .buttons:hover .linkedin-button {
    translate: -47px -47px;
  }

  .buttons:hover .pinterest-button {
    translate: 47px 47px;
  }

  .buttons:hover .dribbble-button {
    translate: -47px 47px;
  }

  .buttons:hover .behance-button {
    translate: 0px 70px;
  }

  .buttons:hover .x-button {
    translate: -70px 0px;
  }
`;

export default About;

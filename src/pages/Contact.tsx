import { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MessageSquareText,
  Send,
  Linkedin,
  Phone,
  User,
} from "lucide-react";
import { Link } from "react-router-dom";

const Contact = () => {
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    if (!agreedToTerms) {
      e.preventDefault();
      alert(
        "Please agree to the Terms of Service and Privacy Policy before sending your message.",
      );
      return;
    }
    e.preventDefault();
    setSubmitted(true);
  };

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

  const contactMethods = [
    {
      icon: <MessageSquareText size={20} />,
      title: "WhatsApp",
      description: "Chat on WhatsApp",
      action: handlePhoneClick,
    },
    {
      icon: <Mail size={20} />,
      title: "Email",
      description: "Send me an email",
      action: handleEmailClick,
    },

    {
      icon: <Phone size={20} />,
      title: "Call",
      description: "Give me a call",
      action: handleCallClick,
    },
    {
      icon: <Linkedin size={20} />,
      title: "LinkedIn",
      description: "Connect professionally",
      action: handleLinkedinClick,
    },
  ];

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-10 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-3xl sm:text-4xl lg:text-[3.2rem] text-center font-playfair font-black mb-4">
            Let’s Work{" "}
            <span className="text-gray-400 font-tinos sm:tracking-wider">
              Together
            </span>
          </h2>

          <p className="text-gray-500 text-sm sm:text-lg text-center font-merriweather max-w-2xl mx-auto mb-6">
            I help businesses build brands that communicate clearly and convert.
            Let’s create design that communicates clearly and converts.
          </p>

          <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-4 max-w-xl mx-auto">
            <p className="text-gray-200 text-sm sm:text-base font-playfair">
              💼 Freelance Services: Click any method below for project
              discussions
            </p>
            <p className="text-gray-400 text-xs sm:text-sm font-merriweather mt-2">
              Or fill out the form for detailed project requirements and quotes
            </p>
            <p className="text-gray-500 text-xs font-mono mt-3 flex items-center justify-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block" />
              Usually replies within 24 hours
            </p>
          </div>
        </motion.div>

        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-10 p-6 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl text-center max-w-xl mx-auto"
          >
            <p className="text-2xl mb-2">🎉</p>
            <h4 className="text-lg font-playfair font-black text-[#E1E1E1] mb-1">
              Message sent!
            </h4>
            <p className="text-gray-400 text-sm font-merriweather">
              Thanks for reaching out. I'll get back to you within 24 hours.
            </p>
          </motion.div>
        )}

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-8"
          >
            {/* Contact Info Card */}
            <div className="shadow-inner shadow-white/10 bg-[#0A0A0A] rounded-3xl backdrop-blur-xs p-8">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-3 bg-[#0F0F0F] shadow-inner shadow-white/20 rounded-full">
                  <User className="text-slate-100" size={24} />
                </div>
                <h3 className="text-xl sm:text-2xl font-playfair">
                  Contact Information
                </h3>
              </div>

              <div className="space-y-4">
                {contactMethods.map((method, index) => (
                  <motion.div
                    key={method.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                    onClick={method.action}
                    whileTap={{ scale: 0.98 }}
                    className="group cursor-pointer p-4 shadow-inner shadow-white/10 bg-[#0A0A0A] rounded-2xl transition-all duration-300 "
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 rounded-2xl shadow-inner shadow-white/20 bg-[#0A0A0A] flex items-center justify-center`}
                      >
                        {method.icon}
                      </div>

                      <div className="flex-1">
                        <h4 className="font-semibold text-white  transition-colors duration-300">
                          {method.title}
                        </h4>
                        <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                          {method.description}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="shadow-inner shadow-white/10 bg-[#0A0A0A] rounded-3xl p-8"
          >
            <h3 className="text-2xl font-bold mb-6 font-crimson">
              Send a Message
            </h3>

            <form
              className="space-y-6"
              action="https://api.web3forms.com/submit"
              method="POST"
              onSubmit={handleSubmit}
            >
              <input
                type="hidden"
                name="access_key"
                value="91f23690-3e48-4782-bdc7-a9c1180e4c40"
              />

              <div className="grid md:grid-cols-2 gap-6">
                <motion.div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Name *
                  </label>
                  <input
                    type="text"
                    required
                    className="input text-sm sm:text-base w-full px-4 py-3 rounded-2xl text-white bg-[#0A0A0A] shadow-[inset_1px_1px_5px_rgb(53,51,51)] focus:outline-hidden focus:shadow-[2px_2px_5px_black,inset_2px_2px_5px_black,-1px_-1px_5px_rgba(68,67,67,0.781),inset_-1px_-1px_5px_rgba(66,65,65,0.822)]"
                    placeholder="Your Name"
                    name="Name"
                  />
                </motion.div>

                <motion.div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-300">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    className="input text-sm sm:text-base w-full px-4 py-3 rounded-2xl text-white bg-[#0A0A0A] shadow-[inset_1px_1px_5px_rgb(53,51,51)] focus:outline-hidden focus:shadow-[2px_2px_5px_black,inset_2px_2px_5px_black,-1px_-1px_5px_rgba(68,67,67,0.781),inset_-1px_-1px_5px_rgba(66,65,65,0.822)]"
                    placeholder="Your Email"
                    name="Email"
                  />
                </motion.div>
              </div>

              <motion.div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  Company
                </label>
                <input
                  type="text"
                  className="input text-sm sm:text-base w-full px-4 py-3 rounded-2xl text-white bg-[#0A0A0A] shadow-[inset_1px_1px_5px_rgb(53,51,51)] focus:outline-hidden focus:shadow-[2px_2px_5px_black,inset_2px_2px_5px_black,-1px_-1px_5px_rgba(68,67,67,0.781),inset_-1px_-1px_5px_rgba(66,65,65,0.822)]"
                  placeholder="Company Name || Website"
                  name="Company"
                />
              </motion.div>

              <motion.div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  Services *
                </label>
                <input
                  type="text"
                  required
                  className="input text-sm sm:text-base w-full px-4 py-3 rounded-2xl text-white bg-[#0A0A0A] shadow-[inset_1px_1px_5px_rgb(53,51,51)] focus:outline-hidden focus:shadow-[2px_2px_5px_black,inset_2px_2px_5px_black,-1px_-1px_5px_rgba(68,67,67,0.781),inset_-1px_-1px_5px_rgba(66,65,65,0.822)]"
                  placeholder="Service"
                  name="Expertise"
                />
              </motion.div>

              <motion.div className="space-y-2">
                <label className="block text-sm font-medium text-gray-300">
                  Message *
                </label>
                <textarea
                  rows={6}
                  required
                  className="input text-sm sm:text-base w-full px-4 py-3 rounded-2xl text-white bg-[#0A0A0A] shadow-[inset_1px_1px_5px_rgb(53,51,51)] focus:outline-hidden   focus:shadow-[2px_2px_5px_black,inset_2px_2px_5px_black,-1px_-1px_5px_rgba(68,67,67,0.781),inset_-1px_-1px_5px_rgba(66,65,65,0.822)]"
                  placeholder="Describe your project requirements, timeline, budget range, and any specific needs for freelance work..."
                  name="Message"
                ></textarea>
              </motion.div>

              {/* Terms and Privacy Policy Agreement */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="space-y-4 p-6 bg-[#0f0f0f] shadow-inner shadow-white/10 rounded-2xl"
              >
                <motion.label className="flex items-start gap-3 cursor-pointer group">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-1 w-4 h-4"
                    required
                    name="Agreement_Details"
                  />
                  <span className="text-xs sm:text-sm text-gray-400 transition-colors duration-300">
                    I agree to the{" "}
                    <Link
                      to="/terms"
                      className="text-gray-300 underline"
                      rel="noopener noreferrer"
                    >
                      Terms of Service
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy"
                      className="text-gray-300 underline"
                      rel="noopener noreferrer"
                    >
                      Privacy Policy
                    </Link>
                    , and consent to being contacted regarding my project.
                  </span>
                </motion.label>
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="relative group"
              >
                {/* Animated background glow */}
                <motion.div
                  className="absolute -inset-1 shadow-inner shadow-white/40 bg-[#0A0A0A] rounded-full blur-sm opacity-0 group-hover:opacity-75 transition-all duration-500"
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                />

                <button
                  type="submit"
                  disabled={!agreedToTerms}
                  className={`relative w-full px-6 py-4 rounded-3xl flex items-center justify-center gap-3 transition-all duration-300 font-semibold overflow-hidden ${
                    agreedToTerms
                      ? "shadow-inner shadow-white/40 bg-[#0A0A0A] cursor-pointer"
                      : "bg-[#0A0A0A] shadow-inner shadow-white/20 text-slate-400 cursor-not-allowed"
                  }`}
                >
                  {/* Button content */}
                  <motion.span
                    className="relative z-10"
                    animate={
                      agreedToTerms
                        ? {
                            color: ["#ffffff", "#f0f0f0", "#ffffff"],
                          }
                        : {}
                    }
                    transition={
                      agreedToTerms
                        ? {
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                        : {}
                    }
                  >
                    {agreedToTerms
                      ? "Let's Start My Project"
                      : "Please Agree to Terms"}
                  </motion.span>

                  {/* Shimmer effect */}
                  {agreedToTerms && (
                    <motion.div
                      className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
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
                  )}

                  <motion.div
                    className="relative z-10"
                    animate={
                      agreedToTerms
                        ? {
                            x: [0, 5, 0],
                            rotate: [0, 15, 0],
                          }
                        : {}
                    }
                    transition={
                      agreedToTerms
                        ? {
                            duration: 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }
                        : {}
                    }
                  >
                    <Send
                      size={20}
                      className={
                        agreedToTerms
                          ? "group-hover:translate-x-1 transition-transform duration-300"
                          : ""
                      }
                    />
                  </motion.div>
                </button>
              </motion.div>
            </form>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;

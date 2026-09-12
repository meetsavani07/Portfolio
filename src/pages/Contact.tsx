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
import { SEOHead } from "../components/SEOHead";
import { SEOContent } from "../components/SEOContent";
import { SITE_CONFIG } from "../constants/seo";
import { buildContactSchema, buildBreadcrumbSchema } from "../utils/schema";

const Contact = () => {
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [termsError, setTermsError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    if (!agreedToTerms) {
      e.preventDefault();
      setTermsError(true);
      // Scroll the terms checkbox into view so the user sees exactly what's needed
      document
        .getElementById("terms-checkbox")
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    setTermsError(false);
    // Don't call e.preventDefault() here — let web3forms POST naturally
    setSubmitted(true);
  };

  const contactMethods = [
    {
      icon: <MessageSquareText size={20} />,
      title: "WhatsApp",
      description: "Chat on WhatsApp",
      href: "https://wa.me/9824357565",
    },
    {
      icon: <Mail size={20} />,
      title: "Email",
      description: "Send me an email",
      href: "mailto:savanimeet11@gmail.com",
    },
    {
      icon: <Phone size={20} />,
      title: "Call",
      description: "Give me a call",
      href: "tel:+919824357565",
    },
    {
      icon: <Linkedin size={20} />,
      title: "LinkedIn",
      description: "Connect professionally",
      href: "https://www.linkedin.com/in/meet-savani-30088931b/",
    },
  ];

  const inputClass =
    "input text-sm sm:text-base w-full px-4 py-3 rounded-2xl text-white bg-[#0A0A0A] shadow-[inset_1px_1px_5px_rgb(53,51,51)] focus:outline-hidden focus:shadow-[2px_2px_5px_black,inset_2px_2px_5px_black,-1px_-1px_5px_rgba(68,67,67,0.781),inset_-1px_-1px_5px_rgba(66,65,65,0.822)] placeholder:text-gray-600 transition-shadow duration-200";

  return (
    <>
      <SEOHead
        title="Meet Savani — Portfolio showcase"
        description="Contact Meet Savani for brand identity design, UI/UX design, pitch deck design, and promotional design projects. Remote-first, working with startups and businesses worldwide."
        keywords={[
          "contact brand designer",
          "hire ui ux designer",
          "freelance brand designer contact",
          "brand identity designer contact",
          "ui ux designer contact",
        ]}
        canonicalPath="/contact"
        jsonLd={[
          buildContactSchema(),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
        ]}
      />
      <SEOContent as="section">
        <h1>Contact Meet Savani — Brand & UI/UX Designer</h1>
        <p>
          Get in touch with Meet Savani for brand identity design, UI/UX design,
          pitch deck design, and promotional design projects. Email:{" "}
          {SITE_CONFIG.email}. Phone: {SITE_CONFIG.phone}. Available for
          freelance design work remotely with clients worldwide.
        </p>
      </SEOContent>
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
            <p className="text-xs font-mono tracking-[0.3em] text-gray-500 uppercase mb-4">
              Contact
            </p>
            <h2 className="text-3xl sm:text-4xl lg:text-[3.2rem] text-center font-playfair font-black mb-4">
              Let's Work{" "}
              <span className="text-gray-400 font-transcity font-normal sm:tracking-wider">
                Together
              </span>
            </h2>
            <p className="text-gray-500 text-sm sm:text-lg text-center font-merriweather max-w-2xl mx-auto mb-6">
              I help businesses build brands that communicate clearly and
              convert. Share your project and I'll come back with a clear plan
              and quote.
            </p>

            <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-4 max-w-xl mx-auto">
              <p className="text-gray-200 text-sm sm:text-base font-playfair">
                💼 Freelance Services: Click any method below for project
                discussions
              </p>
              <p className="text-gray-400 text-xs sm:text-sm font-merriweather mt-2">
                Or fill out the form for detailed project requirements and
                quotes
              </p>
              <p className="text-gray-500 text-xs font-mono mt-3 flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full inline-block animate-pulse" />
                Usually replies within 24 hours
              </p>
            </div>
          </motion.div>

          {/* Success state */}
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
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-8"
            >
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
                    <motion.a
                      key={method.title}
                      href={method.href}
                      target={
                        method.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        method.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + index * 0.1 }}
                      whileTap={{ scale: 0.98 }}
                      className="group flex items-center gap-4 p-4 shadow-inner shadow-white/10 bg-[#0A0A0A] rounded-2xl transition-all duration-300 cursor-pointer"
                    >
                      <div className="w-12 h-12 rounded-2xl shadow-inner shadow-white/20 bg-[#0A0A0A] flex items-center justify-center shrink-0 text-gray-400 group-hover:text-white transition-colors duration-300">
                        {method.icon}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-semibold text-white">
                          {method.title}
                        </h4>
                        <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                          {method.description}
                        </p>
                      </div>
                    </motion.a>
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
                  <div className="space-y-2">
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-gray-300"
                    >
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      className={inputClass}
                      placeholder="Your Name"
                      name="Name"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="contact-email"
                      className="block text-sm font-medium text-gray-300"
                    >
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      className={inputClass}
                      placeholder="Your Email"
                      name="Email"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-company"
                    className="block text-sm font-medium text-gray-300"
                  >
                    Company
                  </label>
                  <input
                    id="contact-company"
                    type="text"
                    className={inputClass}
                    placeholder="Company Name || Website"
                    name="Company"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-service"
                    className="block text-sm font-medium text-gray-300"
                  >
                    Services *
                  </label>
                  <input
                    id="contact-service"
                    type="text"
                    required
                    className={inputClass}
                    placeholder="e.g. Brand Identity, UI/UX Design"
                    name="Expertise"
                  />
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-gray-300"
                  >
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    rows={6}
                    required
                    className={inputClass}
                    placeholder="Describe your project requirements, timeline, budget range, and any specific needs..."
                    name="Message"
                  />
                </div>

                {/* Terms Agreement */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                  className={`space-y-4 p-6 bg-[#0f0f0f] rounded-2xl transition-all duration-300 ${
                    termsError
                      ? "shadow-[inset_0_0_0_1px_rgba(239,68,68,0.4)]"
                      : "shadow-inner shadow-white/10"
                  }`}
                >
                  <label
                    id="terms-checkbox"
                    className="flex items-start gap-3 cursor-pointer group"
                  >
                    <input
                      type="checkbox"
                      checked={agreedToTerms}
                      onChange={(e) => {
                        setAgreedToTerms(e.target.checked);
                        if (e.target.checked) setTermsError(false);
                      }}
                      className="mt-1 w-4 h-4 accent-white"
                      required
                      name="Agreement_Details"
                    />
                    <span className="text-xs sm:text-sm text-gray-400">
                      I agree to the{" "}
                      <Link
                        to="/terms"
                        className="text-gray-300 underline underline-offset-2"
                      >
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link
                        to="/privacy"
                        className="text-gray-300 underline underline-offset-2"
                      >
                        Privacy Policy
                      </Link>
                      , and consent to being contacted regarding my project.
                    </span>
                  </label>
                  {termsError && (
                    <motion.p
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-xs text-red-400 font-mono pl-7"
                    >
                      Please agree to the terms before sending.
                    </motion.p>
                  )}
                </motion.div>

                {/* Helper text instead of changing the button's own label */}
                {!agreedToTerms && (
                  <p className="text-xs text-gray-500 font-mono text-center -mt-2">
                    Please agree to the terms above to continue
                  </p>
                )}

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="relative group"
                >
                  <button
                    type="submit"
                    disabled={!agreedToTerms}
                    className={`relative w-full px-6 py-4 rounded-3xl flex items-center justify-center gap-3 transition-all duration-300 font-semibold overflow-hidden ${
                      agreedToTerms
                        ? "shadow-inner shadow-white/40 bg-[#0A0A0A] cursor-pointer text-white"
                        : "bg-[#0A0A0A] shadow-inner shadow-white/20 text-slate-400 cursor-not-allowed"
                    }`}
                  >
                    <motion.span
                      className="relative z-10"
                      animate={
                        agreedToTerms
                          ? { color: ["#ffffff", "#f0f0f0", "#ffffff"] }
                          : {}
                      }
                      transition={
                        agreedToTerms
                          ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
                          : {}
                      }
                    >
                      Send Message
                    </motion.span>

                    {agreedToTerms && (
                      <motion.div
                        className="absolute inset-0 bg-linear-to-r from-transparent via-white/20 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                        animate={{ x: ["-100%", "100%"] }}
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
                          ? { x: [0, 5, 0], rotate: [0, 15, 0] }
                          : {}
                      }
                      transition={
                        agreedToTerms
                          ? { duration: 2, repeat: Infinity, ease: "easeInOut" }
                          : {}
                      }
                    >
                      <Send size={20} />
                    </motion.div>
                  </button>
                </motion.div>
              </form>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </>
  );
};

export default Contact;

import { motion } from "framer-motion";
import {
  ArrowLeft,
  Shield,
  Eye,
  Database,
  Lock,
  Mail,
  Phone,
  AlertCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  const tableOfContents = [
    { id: "introduction", label: "Introduction", icon: Shield },
    {
      id: "information-collect",
      label: "Information Collected",
      icon: Database,
    },
    { id: "how-use", label: "How We Use Information", icon: Eye },
    {
      id: "information-sharing",
      label: "Information Sharing",
      icon: AlertCircle,
    },
    { id: "data-security", label: "Data Security", icon: Lock },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  return (
    <motion.section
      id="privacy-policy"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 pb-20 relative overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-center mb-16 sm:mb-20"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 mb-6 rounded-2xl bg-white/5 border border-white/10"
          >
            <Shield size={32} className="text-gray-300" />
          </motion.div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-black mb-4 leading-tight">
            Privacy <span className="text-gray-400">Policy</span>
          </h1>

          <p className="text-sm sm:text-base text-gray-400 font-merriweather mb-8 max-w-2xl mx-auto">
            Please read our privacy policy carefully to understand our practices
            regarding your personal data and privacy.
          </p>

          <p className="text-xs sm:text-sm text-gray-500 font-mono mb-8">
            Last updated:{" "}
            <span className="text-gray-300 font-semibold">
              {new Date().toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </span>
          </p>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 sm:px-8 sm:py-4 text-sm sm:text-base h-12 px-7 py-3 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-full font-merriweather"
            >
              <ArrowLeft size={18} />
              Back to Contact
            </Link>
          </motion.div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Sidebar - Table of Contents (Desktop) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="hidden lg:block"
          >
            <div className="sticky top-32 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-6 space-y-3">
              <h3 className="text-sm font-mono uppercase tracking-widest text-gray-400 mb-4">
                Table of Contents
              </h3>
              {tableOfContents.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.a
                    key={item.id}
                    href={`#${item.id}`}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.05 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-400 hover:text-white hover:bg-white/10 transition-all duration-300"
                  >
                    <Icon size={16} className="shrink-0" />
                    <span>{item.label}</span>
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Main Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="lg:col-span-3 space-y-10 sm:space-y-12"
          >
            {/* Introduction */}
            <section id="introduction" className="scroll-mt-32">
              <div className="flex items-start gap-4 mb-6">
                <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                  <Shield size={24} className="text-gray-300" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl sm:text-3xl font-playfair font-black mb-3">
                    Introduction
                  </h2>
                  <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-4 sm:p-6 transition-colors duration-300">
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-4">
                      Meet Savani ("we", "us", or "our") respects your privacy
                      and is committed to protecting the personal information
                      you share with us. This Privacy Policy explains how we
                      collect, use, and safeguard information when you visit our
                      website or engage our freelance services.
                    </p>
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                      By using our website or services, you agree to the
                      practices described in this policy. If you do not agree,
                      please discontinue use of our services.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Information We Collect */}
            <section id="information-collect" className="scroll-mt-32">
              <div className="flex items-start gap-4 mb-6">
                <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                  <Database size={24} className="text-gray-300" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl sm:text-3xl font-playfair font-black mb-6">
                    Information We Collect
                  </h2>

                  <div className="space-y-6">
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-4 sm:p-6 transition-colors duration-300"
                    >
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-3">
                        <span className="text-gray-400">•</span>
                        Personal Information
                      </h3>
                      <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-3">
                        We collect only the information you voluntarily provide,
                        such as:
                      </p>
                      <ul className="space-y-2 text-sm sm:text-base text-gray-400">
                        <li className="flex gap-2">
                          <span className="text-gray-500 shrink-0">•</span>
                          <span>Name, email address, and phone number</span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-500 shrink-0">•</span>
                          <span>
                            Business or company details (if applicable)
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-500 shrink-0">•</span>
                          <span>
                            Project requirements and related communication
                          </span>
                        </li>
                      </ul>
                    </motion.div>

                    <motion.div
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-4 sm:p-6 transition-colors duration-300"
                    >
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-3">
                        <span className="text-gray-400">•</span>
                        Automatically Collected Information
                      </h3>
                      <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                        When you visit our website, limited technical
                        information may be collected automatically, including IP
                        address, browser type, device information, pages
                        visited, and general usage data. This information is
                        used solely for performance and security purposes.
                      </p>
                    </motion.div>
                  </div>
                </div>
              </div>
            </section>

            {/* How We Use Information */}
            <section id="how-use" className="scroll-mt-32">
              <div className="flex items-start gap-4 mb-6">
                <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                  <Eye size={24} className="text-gray-300" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl sm:text-3xl font-playfair font-black mb-4">
                    How We Use Your Information
                  </h2>
                  <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-4 sm:p-6 transition-colors duration-300">
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-4">
                      We use collected information to:
                    </p>
                    <ul className="space-y-2 text-sm sm:text-base text-gray-400">
                      <li className="flex gap-2">
                        <span className="text-gray-500 shrink-0">•</span>
                        <span>Deliver and manage freelance services</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-500 shrink-0">•</span>
                        <span>
                          Communicate regarding inquiries, projects, and support
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-500 shrink-0">•</span>
                        <span>
                          Improve website performance and user experience
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-500 shrink-0">•</span>
                        <span>
                          Comply with legal obligations and protect our rights
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Information Sharing */}
            <section id="information-sharing" className="scroll-mt-32">
              <div className="flex items-start gap-4 mb-6">
                <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                  <AlertCircle size={24} className="text-gray-300" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl sm:text-3xl font-playfair font-black mb-4">
                    Information Sharing & Disclosure
                  </h2>
                  <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-4 sm:p-6 transition-colors duration-300">
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-4">
                      We do not sell or rent your personal information.
                      Information may be shared only in the following cases:
                    </p>
                    <ul className="space-y-2 text-sm sm:text-base text-gray-400">
                      <li className="flex gap-2">
                        <span className="text-gray-500 shrink-0">•</span>
                        <span>
                          With trusted service providers (such as hosting or
                          payment platforms) strictly for service delivery
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-500 shrink-0">•</span>
                        <span>When required by law or legal process</span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-500 shrink-0">•</span>
                        <span>
                          In the event of a business transition, with prior
                          notice
                        </span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Data Security */}
            <section id="data-security" className="scroll-mt-32">
              <div className="flex items-start gap-4 mb-6">
                <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                  <Lock size={24} className="text-gray-300" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl sm:text-3xl font-playfair font-black mb-4">
                    Data Security
                  </h2>
                  <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-4 sm:p-6 space-y-4">
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                      Reasonable technical and organizational safeguards are
                      used to protect your information, including secure
                      hosting, encryption where applicable, and limited access
                      to data.
                    </p>
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                      While we take security seriously, no online system can be
                      guaranteed to be completely secure. Use of our services is
                      at your own risk.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section id="contact" className="scroll-mt-32">
              <div className="flex items-start gap-4 mb-6">
                <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                  <Mail size={24} className="text-gray-300" />
                </div>
                <div className="flex-1">
                  <h2 className="text-2xl sm:text-3xl font-playfair font-black mb-4">
                    Contact Information
                  </h2>
                  <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-4 sm:p-6 transition-colors duration-300">
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-6">
                      If you have questions about this Privacy Policy or want to
                      exercise your privacy rights, contact us:
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <a
                        href="mailto:savanimeet11@gmail.com"
                        className="flex items-center gap-3 p-4 shadow-inner shadow-white/10 bg-[#0A0A0A] rounded-2xl transition-all duration-300"
                      >
                        <Mail size={20} className="text-gray-400 shrink-0" />
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wider">
                            Email
                          </p>
                          <p className="text-sm text-white">
                            savanimeet11@gmail.com
                          </p>
                        </div>
                      </a>
                      <a
                        href="tel:+919824357565"
                        className="flex items-center gap-3 p-4 shadow-inner shadow-white/10 bg-[#0A0A0A] rounded-2xl transition-all duration-300"
                      >
                        <Phone size={20} className="text-gray-400 shrink-0" />
                        <div>
                          <p className="text-xs text-gray-500 uppercase tracking-wider">
                            Phone
                          </p>
                          <p className="text-sm text-white">+91 9824357565</p>
                        </div>
                      </a>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-400 mt-6">
                      We may update this Privacy Policy periodically. We will
                      notify you of any material changes by posting the new
                      policy on this page and updating the "Last updated" date.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default PrivacyPolicy;

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  FileText,
  Shield,
  CircleAlert as AlertCircle,
  Mail,
  Phone,
  CircleCheck as CheckCircle2,
  Clock,
  DollarSign,
  RefreshCw,
} from "lucide-react";
import { Link } from "react-router-dom";
import JumpToTop from "../components/JumpToTop";

const TermsOfService = () => {
  const [activeSection, setActiveSection] = useState("introduction");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "introduction",
        "project-terms",
        "intellectual-property",
        "liability",
        "projectabandonment",
        "termination",
        "contact",
      ];
      const scrollPos = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const tableOfContents = [
    { id: "introduction", label: "Introduction", icon: FileText },
    { id: "project-terms", label: "Project Terms", icon: Shield },
    {
      id: "intellectual-property",
      label: "Intellectual Property",
      icon: CheckCircle2,
    },
    { id: "liability", label: "Liability", icon: AlertCircle },
    {
      id: "projectabandonment",
      label: "Project Abandonment",
      icon: AlertCircle,
    },
    { id: "termination", label: "Termination", icon: AlertCircle },
    { id: "contact", label: "Contact", icon: Mail },
  ];

  return (
    <motion.section
      id="terms-of-service"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 relative overflow-hidden"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-center justify-center items-center mb-16 sm:mb-20"
        >
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-black mb-4 leading-tight">
            Terms of <span className="text-gray-400">Service</span>
          </h1>

          <p className="text-sm sm:text-base text-gray-400 font-merriweather mb-8 max-w-2xl mx-auto">
            Please read these terms carefully, as they explain payment,
            ownership, timelines, and liability, and outline the relationship
            between you and Meet Savani's freelance services.
          </p>

          <p className="text-xs sm:text-sm text-gray-500 font-mono mb-8">
            Last updated: 17-10-2025
          </p>

          {/* Connect Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex justify-center w-52 mx-auto"
          >
            <Link
              to="/contact"
              className="relative group h-12 px-7 py-3 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-full flex items-center gap-3 transition-all duration-300 font-semibold overflow-hidden"
            >
              <motion.div
                className="absolute inset-0 bg-linear-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{
                  duration: 1.5,
                  ease: "easeInOut",
                }}
              />

              <motion.span className="relative z-10 font-merriweather text-gray-300">
                Back To Contact
              </motion.span>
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
            className="hidden lg:block lg:self-start lg:sticky lg:top-32"
          >
            <div className="max-h-[calc(100vh-10rem)] overflow-y-auto shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-3xl p-6 space-y-3">
              <h3 className="text-sm font-mono uppercase tracking-widest text-gray-400 mb-4">
                Table of Contents
              </h3>
              {tableOfContents.map((item, idx) => {
                const Icon = item.icon;
                const isActive = activeSection === item.id;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + idx * 0.05 }}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm transition-all duration-300 cursor-pointer ${
                      isActive
                        ? "text-white bg-white/15 shadow-inner shadow-white/10"
                        : "text-gray-400 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    <Icon size={16} className="shrink-0" />
                    <span>{item.label}</span>
                  </motion.button>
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
                <div className="flex-1">
                  <h1 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-3">
                    <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                      <FileText size={24} className="text-gray-300 " />
                    </div>
                    Introduction
                  </h1>
                  <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 text-justify">
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-4 indent-8">
                      Welcome to Meet Savani's freelance graphic design
                      services. These Terms of Service ("Terms") outline how
                      services are provided and define the working relationship
                      between you ("Client") and Meet Savani ("Service
                      Provider", "we", "us").
                    </p>
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed indent-8">
                      By engaging our services or using this website, you
                      acknowledge that you have read, understood, and agreed to
                      these Terms. If you do not agree, please refrain from
                      using our services.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Project Terms */}
            <section id="project-terms" className="scroll-mt-32">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-1">
                  <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-6">
                    <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                      <Shield size={24} className="text-gray-300" />
                    </div>
                    Project Terms & Conditions
                  </h2>
                  <div className="space-y-6">
                    <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 transition-colors duration-300">
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-3">
                        <CheckCircle2 size={20} className="text-gray-400" />
                        Project Scope
                      </h3>
                      <p className="text-sm sm:text-base text-gray-400 leading-relaxed text-justify indent-8">
                        All projects require a clearly defined scope of work
                        outlining deliverables, timelines, and specifications.
                        Any changes or additions outside the agreed scope will
                        be treated as scope changes and may result in additional
                        costs and revised timelines.
                      </p>
                    </div>

                    <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 transition-colors duration-300">
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-3">
                        <CheckCircle2 size={20} className="text-gray-400" />
                        Client Responsibilities
                      </h3>
                      <p className="text-sm sm:text-base text-gray-400 leading-relaxed text-justify indent-8">
                        Clients are responsible for providing all required
                        content, assets, feedback, and approvals in a timely
                        manner. Delays in communication or missing materials may
                        impact project timelines and delivery dates.
                      </p>
                    </div>

                    <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 hover:border-white/20 transition-colors duration-300">
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-3">
                        <DollarSign size={20} className="text-gray-400" />
                        Payment Terms
                      </h3>
                      <ul className="space-y-2 text-sm sm:text-base text-gray-400 ">
                        <li className="flex gap-2">
                          <span className="text-gray-500 shrink-0 indent-4">
                            •
                          </span>
                          <span>
                            50% advance payment is required before work begins.
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-500 shrink-0 indent-4">
                            •
                          </span>
                          <span>
                            The remaining balance must be paid before final
                            source files, design assets, or project ownership
                            are transferred.{" "}
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-500 shrink-0 indent-4">
                            •
                          </span>
                          <span>
                            Final payment is required before delivery of source
                            files and project handoff.
                          </span>
                        </li>
                        <li className="flex gap-2">
                          <span className="text-gray-500 shrink-0 indent-4">
                            •
                          </span>
                          <span>
                            Late payments may result in delays and may incur
                            additional fees
                          </span>
                        </li>
                      </ul>
                    </div>

                    <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 transition-colors duration-300">
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-3">
                        <CheckCircle2 size={20} className="text-gray-400" />
                        Refund Policy
                      </h3>
                      <p className="text-sm sm:text-base text-gray-400 leading-relaxed text-justify indent-8">
                        Payments made are non-refundable once work has
                        commenced. If a project is cancelled by the client,
                        payment for all completed work remains due.
                      </p>
                    </div>

                    <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 hover:border-white/20 transition-colors duration-300">
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-3">
                        <RefreshCw size={20} className="text-gray-400" />
                        Revisions & Changes
                      </h3>
                      <p className="text-sm sm:text-base text-gray-400 leading-relaxed text-justify indent-8">
                        Each project includes up to three (3) revision rounds
                        based on the approved scope. Revisions apply only to
                        existing deliverables and do not include new concepts or
                        features. Additional revisions will be billed at the
                        agreed hourly rate. Major changes require a new
                        agreement.
                      </p>
                    </div>

                    <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 hover:border-white/20 transition-colors duration-300">
                      <h3 className="flex items-center gap-2 text-lg font-semibold text-white mb-3">
                        <Clock size={20} className="text-gray-400" />
                        Timeline & Delivery
                      </h3>
                      <p className="text-sm sm:text-base text-gray-400 leading-relaxed text-justify indent-8">
                        Project timelines are estimates and depend on timely
                        client feedback, approvals, and scope stability. Delays
                        caused by the client may affect delivery schedules.
                        While every effort is made to meet deadlines, timelines
                        are not guaranteed.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Intellectual Property */}
            <section id="intellectual-property" className="scroll-mt-32">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-1">
                  <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-4">
                    <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                      <Shield size={24} className="text-gray-300" />
                    </div>
                    Intellectual Property
                  </h2>
                  <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 transition-colors duration-300">
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-4 text-justify indent-8">
                      Ownership of all final design deliverables is transferred
                      to the client only after full payment is received. Until
                      then, all work remains the property of Meet Savani.
                    </p>
                    <p className="text-sm sm:text-base text-gray-300 font-semibold mb-3">
                      I reserve the right to:
                    </p>
                    <ul className="space-y-2 text-sm sm:text-base text-gray-400">
                      <li className="flex gap-2">
                        <span className="text-gray-500 shrink-0 indent-2">
                          ✓
                        </span>
                        <span>
                          Use general skills, techniques, and methodologies
                          developed during the project
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-500 shrink-0 indent-2">
                          ✓
                        </span>
                        <span>
                          Meet Savani retains the right to display completed
                          work in portfolios, case studies, social media, and
                          promotional materials unless otherwise agreed in
                          writing.
                        </span>
                      </li>
                      <li className="flex gap-2">
                        <span className="text-gray-500 shrink-0 indent-2">
                          ✓
                        </span>
                        <span>Reuse non-proprietary components and assets</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>

            {/* Liability */}
            <section id="liability" className="scroll-mt-32">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-1">
                  <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-4">
                    <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                      <AlertCircle size={24} className="text-gray-300" />
                    </div>
                    Limitation of Liability
                  </h2>
                  <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 text-justify">
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-4 indent-8">
                      Liability is limited to the total amount paid for the
                      specific project. We are not responsible for any indirect,
                      incidental, or consequential damages.
                    </p>
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                      All services are provided "as is" without guarantees
                      beyond the agreed project scope.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Project Abandonment */}
            <section id="projectabandonment" className="scroll-mt-32">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-1">
                  <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-4">
                    <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                      <AlertCircle size={24} className="text-gray-300" />
                    </div>
                    Project Abandonment
                  </h2>
                  <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 space-y-4 text-justify">
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed indent-8">
                      If the client becomes unresponsive for 30 consecutive
                      days, the project may be considered abandoned. Any
                      completed work up to that point remains billable and
                      project files may be archived.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Termination */}
            <section id="termination" className="scroll-mt-32">
              <div className="flex items-start gap-4 mb-6">
                <div className="flex-1">
                  <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-4">
                    <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                      <AlertCircle size={24} className="text-gray-300" />
                    </div>
                    Termination
                  </h2>
                  <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 space-y-4 text-justify">
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed indent-8">
                      Either party may terminate the agreement with 7 days
                      written notice. Upon termination, the client is
                      responsible for payment of all work completed up to the
                      termination date.
                    </p>
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
                      Completed and paid deliverables will be provided. Delivery
                      of work in progress is at our discretion.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section id="contact" className="scroll-mt-32">
              <div className="flex items-start gap-4 mb-24 sm:mb-6">
                <div className="flex-1">
                  <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-4">
                    <div className="shrink-0 w-12 h-12 sm:w-14 sm:h-14 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center mt-1">
                      <Mail size={24} className="text-gray-300" />
                    </div>
                    Contact Information
                  </h2>
                  <div className="shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6 sm:p-6transition-colors duration-300">
                    <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-6">
                      If you have any questions about these Terms of Service,
                      please contact me:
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
                          <p className="text-sm text-white">+91 0000000000</p>
                        </div>
                      </a>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-400 mt-3">
                      We reserve the right to update these Terms of Service at
                      any time. Changes will be posted on this page with an
                      updated revision date.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        </div>
      </div>
      <JumpToTop />
    </motion.section>
  );
};

export default TermsOfService;

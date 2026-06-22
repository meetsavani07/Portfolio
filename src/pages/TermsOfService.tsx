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
  type LucideIcon,
} from "lucide-react";
import { Link } from "react-router-dom";
import JumpToTop from "../components/JumpToTop";

/* ------------------------------------------------------------------ */
/* Data                                                                 */
/* ------------------------------------------------------------------ */

const tableOfContents = [
  { id: "introduction", label: "Introduction", icon: FileText, art: "01" },
  { id: "project-terms", label: "Project Terms", icon: Shield, art: "02" },
  {
    id: "intellectual-property",
    label: "Intellectual Property",
    icon: CheckCircle2,
    art: "03",
  },
  { id: "liability", label: "Liability", icon: AlertCircle, art: "04" },
  {
    id: "projectabandonment",
    label: "Abandonment",
    icon: AlertCircle,
    art: "05",
  },
  { id: "termination", label: "Termination", icon: AlertCircle, art: "06" },
  { id: "contact", label: "Contact", icon: Mail, art: "07" },
];

/* ------------------------------------------------------------------ */
/* Header                                                               */
/* ------------------------------------------------------------------ */

const TermsHeader = () => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.1, duration: 0.6 }}
    className="mb-20 sm:mb-24"
  >
    <div className="flex flex-col items-center sm:items-start border-b border-dashed border-white/15 pb-10">
      <div className="text-center sm:text-left max-w-2xl">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-white mb-4">
          Service agreement
        </p>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-playfair font-black mb-4 leading-tight">
          Terms of <span className="text-gray-400">Service</span>
        </h1>
        <p className="text-sm sm:text-base text-gray-400 font-merriweather mb-2">
          Please read these terms carefully. They explain payment, ownership,
          timelines, and liability, and set out the working relationship between
          you and Meet Savani's freelance design practice.
        </p>
        <p className="text-xs sm:text-sm text-gray-500 font-mono">
          Effective 17 — 10 — 2025
        </p>
      </div>
    </div>

    <motion.div
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex justify-center sm:justify-start w-52 mt-10 mx-auto sm:mx-0"
    >
      <Link
        to="/contact"
        className="relative group h-12 px-7 py-3 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center gap-3 transition-all duration-300 font-semibold overflow-hidden"
      >
        <motion.div
          className="absolute inset-0 bg-linear-to-r from-transparent via-gray-200/30 to-transparent -skew-x-12 opacity-0 group-hover:opacity-100"
          initial={{ x: "-100%" }}
          whileHover={{ x: "100%" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
        <motion.span className="relative z-10 font-merriweather text-gray-300">
          Back to contact
        </motion.span>
      </Link>
    </motion.div>
  </motion.div>
);

/* ------------------------------------------------------------------ */
/* Sidebar — binder-tab index with elevator indicator                  */
/* ------------------------------------------------------------------ */

interface TermsSidebarProps {
  activeSection: string;
  onNavClick: (id: string) => void;
}

const TermsSidebar = ({ activeSection, onNavClick }: TermsSidebarProps) => {
  const activeIndex = tableOfContents.findIndex((i) => i.id === activeSection);
  const ROW_HEIGHT = 52;

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="hidden lg:block lg:self-stretch"
    >
      <div className="lg:sticky lg:top-32">
        <p className="text-xs font-mono uppercase tracking-[0.3em] text-gray-500 mb-4 pl-1">
          Articles
        </p>

        <div className="relative">
          <div className="absolute left-[15px] top-0 bottom-0 w-px bg-white/10" />
          <div
            className="absolute left-[10px] w-[11px] h-[11px] rounded-full bg-white transition-all duration-500 ease-out"
            style={{ top: `${activeIndex * ROW_HEIGHT + 6}px` }}
          />

          {tableOfContents.map((item, idx) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <motion.button
                key={item.id}
                onClick={() => onNavClick(item.id)}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + idx * 0.05 }}
                style={{ height: ROW_HEIGHT }}
                className="w-full flex items-center gap-3 pl-8 text-sm transition-colors duration-300 cursor-pointer text-left"
              >
                <span
                  className={`font-mono text-xs w-6 shrink-0 transition-colors duration-300 ${
                    isActive ? "text-white" : "text-gray-600"
                  }`}
                >
                  {item.art}
                </span>
                <Icon
                  size={14}
                  className={`shrink-0 transition-colors duration-300 ${
                    isActive ? "text-white" : "text-gray-600"
                  }`}
                />
                <span
                  className={`transition-colors duration-300 ${
                    isActive ? "text-white" : "text-gray-500"
                  }`}
                >
                  {item.label}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </motion.div>
  );
};

/* ------------------------------------------------------------------ */
/* Clause — small bordered block used inside sections                  */
/* ------------------------------------------------------------------ */

interface ClauseProps {
  icon?: LucideIcon;
  title?: string;
  children: React.ReactNode;
}

const Clause = ({ icon: Icon, title, children }: ClauseProps) => (
  <div className="border-l-2 border-white/10 pl-5 py-1">
    {title && (
      <h3 className="flex items-center gap-2 text-base font-semibold text-white mb-2">
        {Icon && <Icon size={16} className="text-gray-500" />}
        {title}
      </h3>
    )}
    <div className="text-sm sm:text-[15px] text-gray-400 leading-relaxed">
      {children}
    </div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Main content                                                        */
/* ------------------------------------------------------------------ */

interface TermsMainContentProps {
  activeSection: string;
  onNavClick: (id: string) => void;
}

const TermsMainContent = ({
  activeSection,
  onNavClick,
}: TermsMainContentProps) => (
  <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 lg:gap-12">
    <TermsSidebar activeSection={activeSection} onNavClick={onNavClick} />

    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      className="lg:col-span-3 space-y-8"
    >
      <section
        id="introduction"
        className="scroll-mt-32 relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6"
      >
        <div className="flex items-start gap-5">
          <div className="hidden sm:flex flex-col items-center shrink-0 w-12">
            <span className="font-mono text-[11px] text-white tracking-widest">
              ART.
            </span>
            <span className="font-playfair font-black text-3xl text-white/10 leading-none">
              01
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-6">
              <div className="shrink-0 w-11 h-11 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center">
                <FileText size={20} className="text-gray-300" />
              </div>
              Introduction
            </h2>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-4">
              Welcome to Meet Savani's freelance graphic design services. These
              Terms of Service ("Terms") outline how services are provided and
              define the working relationship between you ("Client") and Meet
              Savani ("Service Provider", "we", "us").
            </p>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              By engaging our services or using this website, you acknowledge
              that you have read, understood, and agreed to these Terms. If you
              do not agree, please refrain from using our services.
            </p>
          </div>
        </div>
      </section>

      <section
        id="project-terms"
        className="scroll-mt-32 relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6"
      >
        <div className="flex items-start gap-5">
          <div className="hidden sm:flex flex-col items-center shrink-0 w-12">
            <span className="font-mono text-[11px] text-white tracking-widest">
              ART.
            </span>
            <span className="font-playfair font-black text-3xl text-white/10 leading-none">
              02
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-6">
              <div className="shrink-0 w-11 h-11 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center">
                <Shield size={20} className="text-gray-300" />
              </div>
              Project terms & conditions
            </h2>
            <div className="space-y-6">
              <Clause icon={CheckCircle2} title="Project scope">
                All projects require a clearly defined scope of work outlining
                deliverables, timelines, and specifications. Any changes or
                additions outside the agreed scope will be treated as scope
                changes and may result in additional costs and revised
                timelines.
              </Clause>

              <Clause icon={CheckCircle2} title="Client responsibilities">
                Clients are responsible for providing all required content,
                assets, feedback, and approvals in a timely manner. Delays in
                communication or missing materials may impact project timelines
                and delivery dates.
              </Clause>

              <Clause icon={DollarSign} title="Payment terms">
                <ul className="space-y-2">
                  <li className="flex gap-2">
                    <span className="text-white shrink-0">•</span>
                    <span>
                      50% advance payment is required before work begins.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-white shrink-0">•</span>
                    <span>
                      The remaining balance must be paid before final source
                      files, design assets, or project ownership are
                      transferred.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-white shrink-0">•</span>
                    <span>
                      Final payment is required before delivery of source files
                      and project handoff.
                    </span>
                  </li>
                  <li className="flex gap-2">
                    <span className="text-white shrink-0">•</span>
                    <span>
                      Late payments may result in delays and may incur
                      additional fees.
                    </span>
                  </li>
                </ul>
              </Clause>

              <Clause icon={CheckCircle2} title="Refund policy">
                Payments made are non-refundable once work has commenced. If a
                project is cancelled by the client, payment for all completed
                work remains due.
              </Clause>

              <Clause icon={RefreshCw} title="Revisions & changes">
                Each project includes up to three (3) revision rounds based on
                the approved scope. Revisions apply only to existing
                deliverables and do not include new concepts or features.
                Additional revisions will be billed at the agreed hourly rate.
                Major changes require a new agreement.
              </Clause>

              <Clause icon={Clock} title="Timeline & delivery">
                Project timelines are estimates and depend on timely client
                feedback, approvals, and scope stability. Delays caused by the
                client may affect delivery schedules. While every effort is made
                to meet deadlines, timelines are not guaranteed.
              </Clause>
            </div>
          </div>
        </div>
      </section>

      <section
        id="intellectual-property"
        className="scroll-mt-32 relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6"
      >
        <div className="flex items-start gap-5">
          <div className="hidden sm:flex flex-col items-center shrink-0 w-12">
            <span className="font-mono text-[11px] text-white tracking-widest">
              ART.
            </span>
            <span className="font-playfair font-black text-3xl text-white/10 leading-none">
              03
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-6">
              <div className="shrink-0 w-11 h-11 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center">
                <Shield size={20} className="text-gray-300" />
              </div>
              Intellectual property
            </h2>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-4">
              Ownership of all final design deliverables is transferred to the
              client only after full payment is received. Until then, all work
              remains the property of Meet Savani.
            </p>
            <p className="text-sm sm:text-base text-gray-300 font-semibold mb-3">
              I reserve the right to:
            </p>
            <ul className="space-y-2 text-sm sm:text-base text-gray-400">
              <li className="flex gap-2">
                <span className="text-white shrink-0">✓</span>
                <span>
                  Use general skills, techniques, and methodologies developed
                  during the project.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-white shrink-0">✓</span>
                <span>
                  Display completed work in portfolios, case studies, social
                  media, and promotional materials unless otherwise agreed in
                  writing.
                </span>
              </li>
              <li className="flex gap-2">
                <span className="text-white shrink-0">✓</span>
                <span>Reuse non-proprietary components and assets.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section
        id="liability"
        className="scroll-mt-32 relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6"
      >
        <div className="flex items-start gap-5">
          <div className="hidden sm:flex flex-col items-center shrink-0 w-12">
            <span className="font-mono text-[11px] text-white tracking-widest">
              ART.
            </span>
            <span className="font-playfair font-black text-3xl text-white/10 leading-none">
              04
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-6">
              <div className="shrink-0 w-11 h-11 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center">
                <AlertCircle size={20} className="text-gray-300" />
              </div>
              Limitation of liability
            </h2>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-4">
              Liability is limited to the total amount paid for the specific
              project. We are not responsible for any indirect, incidental, or
              consequential damages.
            </p>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              All services are provided "as is" without guarantees beyond the
              agreed project scope.
            </p>
          </div>
        </div>
      </section>

      <section
        id="projectabandonment"
        className="scroll-mt-32 relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6"
      >
        <div className="flex items-start gap-5">
          <div className="hidden sm:flex flex-col items-center shrink-0 w-12">
            <span className="font-mono text-[11px] text-white tracking-widest">
              ART.
            </span>
            <span className="font-playfair font-black text-3xl text-white/10 leading-none">
              05
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-6">
              <div className="shrink-0 w-11 h-11 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center">
                <AlertCircle size={20} className="text-gray-300" />
              </div>
              Project abandonment
            </h2>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              If the client becomes unresponsive for 30 consecutive days, the
              project may be considered abandoned. Any completed work up to that
              point remains billable and project files may be archived.
            </p>
          </div>
        </div>
      </section>

      <section
        id="termination"
        className="scroll-mt-32 relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6"
      >
        <div className="flex items-start gap-5">
          <div className="hidden sm:flex flex-col items-center shrink-0 w-12">
            <span className="font-mono text-[11px] text-white tracking-widest">
              ART.
            </span>
            <span className="font-playfair font-black text-3xl text-white/10 leading-none">
              06
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-6">
              <div className="shrink-0 w-11 h-11 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center">
                <AlertCircle size={20} className="text-gray-300" />
              </div>
              Termination
            </h2>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-4">
              Either party may terminate the agreement with 7 days written
              notice. Upon termination, the client is responsible for payment of
              all work completed up to the termination date.
            </p>
            <p className="text-sm sm:text-base text-gray-400 leading-relaxed">
              Completed and paid deliverables will be provided. Delivery of work
              in progress is at our discretion.
            </p>
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-32 relative shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl p-6"
      >
        <div className="flex items-start gap-5">
          <div className="hidden sm:flex flex-col items-center shrink-0 w-12">
            <span className="font-mono text-[11px] text-white tracking-widest">
              ART.
            </span>
            <span className="font-playfair font-black text-3xl text-white/10 leading-none">
              07
            </span>
          </div>
          <div className="flex-1 min-w-0">
            <h2 className="flex items-center gap-3 text-2xl sm:text-3xl font-playfair font-black mb-6">
              <div className="shrink-0 w-11 h-11 shadow-inner shadow-white/20 bg-[#0A0A0A] rounded-2xl flex items-center justify-center">
                <Mail size={20} className="text-gray-300" />
              </div>
              Contact information
            </h2>

            <p className="text-sm sm:text-base text-gray-400 leading-relaxed mb-6">
              If you have any questions about these Terms of Service, please
              contact me:
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6">
              <a
                href="mailto:savanimeet11@gmail.com"
                className="flex items-center gap-3 p-4 shadow-inner shadow-white/10 bg-[#0A0A0A] rounded-2xl transition-all duration-300 hover:shadow-white/20"
              >
                <Mail size={20} className="text-gray-400 shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">
                    Email
                  </p>
                  <p className="text-sm text-white">savanimeet11@gmail.com</p>
                </div>
              </a>
              <a
                href="tel:+919824357565"
                className="flex items-center gap-3 p-4 shadow-inner shadow-white/10 bg-[#0A0A0A] rounded-2xl transition-all duration-300 hover:shadow-white/20"
              >
                <Phone size={20} className="text-gray-400 shrink-0" />
                <div>
                  <p className="text-xs text-gray-500 uppercase tracking-wider">
                    Phone
                  </p>
                  <p className="text-sm text-white">+91 98243 57565</p>
                </div>
              </a>
            </div>
            <p className="text-xs sm:text-sm text-gray-500">
              We reserve the right to update these Terms of Service at any time.
              Changes will be posted on this page with an updated revision date.
            </p>
          </div>
        </div>
      </section>
    </motion.div>
  </div>
);

/* ------------------------------------------------------------------ */
/* Page                                                                 */
/* ------------------------------------------------------------------ */

const TermsOfService = () => {
  const [activeSection, setActiveSection] = useState("introduction");

  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = tableOfContents.length - 1; i >= 0; i--) {
        const el = document.getElementById(tableOfContents[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(tableOfContents[i].id);
          break;
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <motion.section
      id="terms-of-service"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-20 relative"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-16">
        <TermsHeader />
        <TermsMainContent
          activeSection={activeSection}
          onNavClick={handleNavClick}
        />
      </div>
      <JumpToTop />
    </motion.section>
  );
};

export default TermsOfService;

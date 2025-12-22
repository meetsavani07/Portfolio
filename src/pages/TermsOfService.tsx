import { motion } from "framer-motion";
import {
  ArrowLeft,
  FileText,
  Shield,
  AlertCircle,
  Mail,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

const TermsOfService = () => {
  return (
    <motion.section
      id="terms-of-service"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-10"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="relative inline-flex mb-4">
            <h1 className="text-4xl md:text-5xl font-black font-satoshi">
              Terms of{" "}
              <span className="text-gray-400 font-['Playfair_Display'] italic font-normal">
                Service
              </span>
            </h1>
          </div>

          <p className="text-gray-500 text-lg font-mono mb-6">
            Last updated:{" "}
            {new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-lg font-merriweather"
          >
            <ArrowLeft size={20} />
            Back to Contact
          </Link>
        </motion.div>

        {/* Content */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="shadow-inner shadow-white/25 bg-[#0f0f0f] rounded-3xl p-8 "
        >
          <div className="space-y-8 text-gray-300 font-mono leading-relaxed">
            {/* Introduction */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                  <FileText size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">Introduction</h2>
              </div>
              <p className="mb-4 text-gray-400">
                Welcome to Meet Savani's freelance graphic design services.
                These Terms of Service ("Terms") govern your use of our services
                and form a legally binding agreement between you ("Client") and
                Meet Savani ("Service Provider", "we", "us", or "our").
              </p>
              <p className="text-gray-400">
                By engaging our services or using our website, you agree to be
                bound by these Terms. If you do not agree to these Terms, please
                do not use our services.
              </p>
            </section>

            {/* Project Terms */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                <Shield  size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Project Terms & Conditions
                </h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl underline underline-offset-8 font-['Playfair_Display'] font-normal mb-2">
                    Project Scope :-
                  </h3>
                  <p className="text-gray-400 indent-8">
                    All projects require a detailed scope of work document
                    outlining deliverables, timelines, and specifications.
                    Changes to the project scope may result in additional
                    charges.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg underline underline-offset-8 font-['Playfair_Display'] font-normal mb-2">
                    Payment Terms :-
                  </h3>
                  <ul className="text-gray-400 list-disc list-inside space-y-1 ml-4">
                    <li>
                      20%-30% deposit required before project commencement
                    </li>
                    <li>Remaining balance due upon project completion</li>
                    <li>Payment terms: Net 15 days from invoice date</li>
                    <li>Late payments may incur additional fees</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg underline underline-offset-8 font-['Playfair_Display'] font-normal mb-2">
                    Revisions & Changes :-
                  </h3>
                  <p className="text-gray-400 indent-8">
                    Each project includes up to 3 rounds of revisions.
                    Additional revisions will be charged at the agreed hourly
                    rate. Major scope changes require a new agreement.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg underline underline-offset-8 font-['Playfair_Display'] font-normal mb-2">
                    Timeline & Delivery :-
                  </h3>
                  <p className="text-gray-400 indent-8">
                    Project timelines are estimates and may vary based on client
                    feedback, scope changes, and external dependencies. We
                    strive to meet all agreed deadlines.
                  </p>
                </div>
              </div>
            </section>

            {/* Intellectual Property */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                <AlertCircle size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Intellectual Property
                </h2>
              </div>
              <div className="space-y-3">
                <p className="text-gray-400">
                  Upon full payment, all design files and designs created
                  specifically for your project will be transferred to you.
                  However, we retain the right to:
                </p>
                <ul className="text-gray-400 list-disc list-inside space-y-1 ml-4">
                  <li>
                    Use general techniques, methodologies, and knowledge gained
                  </li>
                  <li>
                    Display the work in our portfolio (unless otherwise agreed)
                  </li>
                  <li>Reuse non-proprietary design files components and creative assets</li>
                </ul>
              </div>
            </section>

            {/* Liability */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                <Shield size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Limitation of Liability
                </h2>
              </div>
              <p className="text-gray-400 mb-4">
                Our liability is limited to the total amount paid for the
                specific project. We are not liable for any indirect,
                incidental, or consequential damages.
              </p>
              <p className="text-gray-400">
                We provide services "as is" and make no warranties regarding the
                performance or results of our work beyond the agreed project
                specifications.
              </p>
            </section>

            {/* Termination */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">

                <AlertCircle size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">Termination</h2>
              </div>
              <p className="text-gray-400 mb-4">
                Either party may terminate the agreement with 7 days written
                notice. Upon termination, payment is due for all work completed
                up to the termination date.
              </p>
              <p className="text-gray-400">
                All deliverables completed and paid for will be provided to the
                client. Work in progress may be provided at our discretion.
              </p>
            </section>

            {/* Contact Information */}
            <section className="bg-[#0f0f0f] shadow-inner shadow-white/20 p-6 rounded-3xl">
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                <Mail size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Contact Information
                </h2>
              </div>
              <p className="mb-4">
                If you have any questions about these Terms of Service, please
                contact us:
              </p>
              <div className="space-y-2">
                <p className="flex items-center gap-2">
                  <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-35 p-2 rounded-full">

                  <Mail size={16} />
                  </div>
                  <span>Email: savanimeet11@gmail.com</span>
                </p>
                <p className="flex items-center gap-2">
                  <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-35 p-2 rounded-full">

                  <Phone size={16} />
                  </div>
                  <span>Phone: +91 98243 57565</span>
                </p>
              </div>
            </section>

            {/* Updates */}
            <section className="text-center pt-6 border-t border-slate-700/50">
              <p className="text-sm text-gray-400 mb-4">
                We reserve the right to update these Terms of Service at any
                time. Clients will be notified of any significant changes via
                email.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-lg font-merriweather"
              >
                <ArrowLeft size={20} />
                Back to Contact
              </Link>
            </section>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
};

export default TermsOfService;

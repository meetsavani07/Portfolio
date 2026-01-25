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
      className="pt-10 relative overflow-hidden"
    >
      <div className="max-w-6xl  mx-auto px-3 sm:px-6 lg:px-10 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="relative inline-flex mb-4">
            <h2 className="text-3xl sm:text-4xl lg:text-[3.2rem] text-center font-playfair font-black">
              Terms of{" "}
              <span className="text-gray-400 font-tinos">
                Service
              </span>
            </h2>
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
          className="shadow-inner shadow-white/25 bg-[#0f0f0f] rounded-3xl p-8"
        >
          <div className="space-y-8 text-gray-300 font-mono leading-relaxed">
            {/* Introduction */}
            <section>
              <div className="font-black flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                  <FileText size={24} />
                </div>
                <h2 className="text-xl sm:text-2xl text-gray-500-">Introduction</h2>
              </div>
              <p className="mb-4 text-gray-400 text-justify indent-8">
                Welcome to Meet Savani’s freelance graphic design services.
                These Terms of Service (“Terms”) outline how services are
                provided and define the working relationship between you
                (“Client”) and Meet Savani (“Service Provider”, “we”, “us”).
              </p>
              <p className="text-gray-400 text-justify indent-8">
                By engaging our services or using this website, you acknowledge
                that you have read, understood, and agreed to these Terms. If
                you do not agree, please refrain from using our services.
              </p>
            </section>

            {/* Project Terms */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                  <Shield size={24} />
                </div>
                <h2 className="text-xl sm:text-2xl font-bold text-white">
                  Project Terms & Conditions
                </h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl underline underline-offset-8 font-['Playfair_Display'] font-normal mb-2">
                    Project Scope :-
                  </h3>
                  <p className="text-gray-400 text-justify indent-8">
                    All projects require a clearly defined scope of work
                    outlining deliverables, timelines, and specifications. Any
                    changes or additions outside the agreed scope will be
                    treated as scope changes and may result in additional costs
                    and revised timelines.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg underline underline-offset-8 font-['Playfair_Display'] font-normal mb-2">
                    Payment Terms :-
                  </h3>
                  <ul className="text-gray-400 list-disc list-inside space-y-1 ml-4">
                    <li>
                      20% - 30% advance payment is required before project
                      commencement
                    </li>
                    <li>The remaining balance is due before final delivery</li>
                    <li>
                      Invoices are payable within 15 days from the invoice date
                    </li>
                    <li>
                      Late payments may result in delays and may incur
                      additional fees
                    </li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg underline underline-offset-8 font-['Playfair_Display'] font-normal mb-2">
                    Revisions & Changes :-
                  </h3>
                  <p className="text-gray-400 text-justify indent-8">
                    Each project includes up to three (3) revision rounds based
                    on the approved scope. Revisions apply only to existing
                    deliverables and do not include new concepts or features.
                    Additional revisions will be billed at the agreed hourly
                    rate. Major changes require a new agreement.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg underline underline-offset-8 font-['Playfair_Display'] font-normal mb-2">
                    Timeline & Delivery :-
                  </h3>
                  <p className="text-gray-400 text-justify indent-8">
                    Project timelines are estimates and depend on timely client
                    feedback, approvals, and scope stability. Delays caused by
                    the client may affect delivery schedules. While every effort
                    is made to meet deadlines, timelines are not guaranteed.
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
                <p className="text-gray-400 text-justify indent-8">
                  Ownership of all final design deliverables is transferred to
                  the client only after full payment is received. Until then,
                  all work remains the property of Meet Savani.
                </p>
                <ul className="text-gray-400 list-disc list-inside space-y-1 ml-4">
                  <li>
                    Use general skills, techniques, and methodologies developed
                    during the project
                  </li>
                  <li>
                    Showcase completed work in portfolios and promotional
                    materials unless otherwise agreed
                  </li>
                  <li>Reuse non-proprietary components and assets</li>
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
              <p className="text-gray-400 text-justify mb-4 indent-8">
                Liability is limited to the total amount paid for the specific
                project. We are not responsible for any indirect, incidental, or
                consequential damages.
              </p>
              <p className="text-gray-400 text-justify indent-8">
                All services are provided “as is” without guarantees beyond the
                agreed project scope.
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
              <p className="text-gray-400 mb-4 indent-8">
                Either party may terminate the agreement with 7 days written
                notice. Upon termination, the client is responsible for payment
                of all work completed up to the termination date.
              </p>
              <p className="text-gray-400 indent-8">
                Completed and paid deliverables will be provided. Delivery of
                work in progress is at our discretion.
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
                contact me:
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
                  <span>Phone: +00 0000000000</span>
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

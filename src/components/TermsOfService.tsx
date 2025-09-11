import { motion } from "framer-motion";
import {
  ArrowLeft,
  FileText,
  Shield,
  Users,
  AlertCircle,
  Mail,
  Phone,
} from "lucide-react";
import { Link } from "react-router-dom";

const TermsOfService = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-16 bg-gradient-to-br from-black via-slate-900 to-black"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <div className="relative inline-block mb-6">
            <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-purple-400 via-pink-500 to-purple-600 bg-clip-text text-transparent">
              Terms of Service
            </h1>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-600 rounded-full"></div>
          </div>

          <p className="text-gray-300 text-lg font-mono mb-6">
            Last updated:{" "}
            {new Date().toLocaleDateString("en-US", {
              year: "numeric",
              month: "long",
              day: "numeric",
            })}
          </p>

          <Link
            to="/contact"
            className="inline-flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors duration-300 font-medium"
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
          className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50"
        >
          <div className="space-y-8 text-gray-300 font-mono leading-relaxed">
            {/* Introduction */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <FileText className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">Introduction</h2>
              </div>
              <p className="mb-4">
                Welcome to Meet Savani's freelance web development services.
                These Terms of Service ("Terms") govern your use of our services
                and form a legally binding agreement between you ("Client") and
                Meet Savani ("Service Provider", "we", "us", or "our").
              </p>
              <p>
                By engaging our services or using our website, you agree to be
                bound by these Terms. If you do not agree to these Terms, please
                do not use our services.
              </p>
            </section>

            {/* Services */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Users className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">
                  Services Provided
                </h2>
              </div>
              <div className="space-y-3">
                <p>
                  <strong className="text-purple-400">Web Development:</strong>{" "}
                  Custom website development using modern technologies including
                  React.js, Next.js, and TypeScript.
                </p>
                <p>
                  <strong className="text-purple-400">UI/UX Design:</strong>{" "}
                  User interface and user experience design services using
                  Figma, Adobe XD, and other design tools.
                </p>
                <p>
                  <strong className="text-purple-400">
                    Frontend Development:
                  </strong>{" "}
                  Responsive frontend implementations with modern frameworks and
                  best practices.
                </p>
                <p>
                  <strong className="text-purple-400">
                    Technical Consulting:
                  </strong>{" "}
                  Expert advice on technology stack, architecture decisions, and
                  project optimization.
                </p>
              </div>
            </section>

            {/* Project Terms */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Shield className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">
                  Project Terms & Conditions
                </h2>
              </div>
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-purple-400 mb-2">
                    Project Scope
                  </h3>
                  <p>
                    All projects require a detailed scope of work document
                    outlining deliverables, timelines, and specifications.
                    Changes to the project scope may result in additional
                    charges.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-purple-400 mb-2">
                    Payment Terms
                  </h3>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>
                      20%-30% deposit required before project commencement
                    </li>
                    <li>Remaining balance due upon project completion</li>
                    <li>Payment terms: Net 15 days from invoice date</li>
                    <li>Late payments may incur additional fees</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-purple-400 mb-2">
                    Revisions & Changes
                  </h3>
                  <p>
                    Each project includes up to 3 rounds of revisions.
                    Additional revisions will be charged at the agreed hourly
                    rate. Major scope changes require a new agreement.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-purple-400 mb-2">
                    Timeline & Delivery
                  </h3>
                  <p>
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
                <AlertCircle className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">
                  Intellectual Property
                </h2>
              </div>
              <div className="space-y-3">
                <p>
                  Upon full payment, all custom code and designs created
                  specifically for your project will be transferred to you.
                  However, we retain the right to:
                </p>
                <ul className="list-disc list-inside space-y-1 ml-4">
                  <li>
                    Use general techniques, methodologies, and knowledge gained
                  </li>
                  <li>
                    Display the work in our portfolio (unless otherwise agreed)
                  </li>
                  <li>Reuse non-proprietary code components and frameworks</li>
                </ul>
              </div>
            </section>

            {/* Liability */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Shield className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">
                  Limitation of Liability
                </h2>
              </div>
              <p className="mb-4">
                Our liability is limited to the total amount paid for the
                specific project. We are not liable for any indirect,
                incidental, or consequential damages.
              </p>
              <p>
                We provide services "as is" and make no warranties regarding the
                performance or results of our work beyond the agreed project
                specifications.
              </p>
            </section>

            {/* Termination */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <AlertCircle className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">Termination</h2>
              </div>
              <p className="mb-4">
                Either party may terminate the agreement with 7 days written
                notice. Upon termination, payment is due for all work completed
                up to the termination date.
              </p>
              <p>
                All deliverables completed and paid for will be provided to the
                client. Work in progress may be provided at our discretion.
              </p>
            </section>

            {/* Contact Information */}
            <section className="bg-slate-700/30 p-6 rounded-xl border border-slate-600/30">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="text-purple-400" size={24} />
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
                  <Mail size={16} className="text-purple-400" />
                  <span>Email: savanimeet11@gmail.com</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone size={16} className="text-purple-400" />
                  <span>Phone: +91 98243 57565</span>
                </p>
              </div>
            </section>

            {/* Updates */}
            <section className="text-center pt-6 border-t border-slate-700/50">
              <p className="text-sm text-gray-400">
                We reserve the right to update these Terms of Service at any
                time. Clients will be notified of any significant changes via
                email.
              </p>
              <Link
                to="/contact"
                className="inline-flex my-5 items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors duration-300 font-medium"
              >
                <ArrowLeft size={20} />
                Back to Contact
              </Link>
            </section>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default TermsOfService;

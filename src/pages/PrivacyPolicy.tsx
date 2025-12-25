import { motion } from "framer-motion";
import {
  ArrowLeft,
  Shield,
  Eye,
  Database,
  Lock,
  Mail,
  Phone,
  Globe,
} from "lucide-react";
import { Link } from "react-router-dom";

const PrivacyPolicy = () => {
  return (
    <motion.section
      id="privacy-policy"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-10 relative overflow-hidden"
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
              Privacy{" "}
              <span className="text-gray-400 font-['Playfair_Display'] italic font-normal">
                Policy
              </span>
            </h1>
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
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                  <Shield size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">Introduction</h2>
              </div>
              <p className="text-gray-400 indent-8">
                Meet Savani (“we”, “us”, or “our”) respects your privacy and is
                committed to protecting the personal information you share with
                us. This Privacy Policy explains how we collect, use, and
                safeguard information when you visit our website or engage our
                freelance web development services.
              </p>
              <p className="text-gray-400 indent-8 mt-4">
                By using our website or services, you agree to the practices
                described in this policy. If you do not agree, please
                discontinue use of our services.
              </p>
            </section>

            {/* Information We Collect */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                  <Database size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Information We Collect
                </h2>
              </div>

              <div className="space-y-4">
                <div>
                  <h3 className="text-xl underline underline-offset-8 font-['Playfair_Display'] font-normal mb-2">
                    Personal Information :-
                  </h3>
                  <p className="mb-2 text-gray-400 indent-8">
                    We collect only the information you voluntarily provide,
                    such as:
                  </p>
                  <ul className="list-disc list-inside space-y-1 ml-4 text-gray-400 indent-8">
                    <li>Name, email address, and phone number</li>
                    <li>Business or company details (if applicable)</li>
                    <li>Project requirements and related communication</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl underline underline-offset-8 font-['Playfair_Display'] font-normal mb-2">
                    Automatically Collected Information :-
                  </h3>
                  <p className="text-gray-400 indent-8 mb-2">
                    When you visit our website, limited technical information
                    may be collected automatically, including IP address,
                    browser type, device information, pages visited, and general
                    usage data. This information is used solely for performance
                    and security purposes.
                  </p>
                </div>
              </div>
            </section>

            {/* How We Use Information */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                  <Eye size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  How We Use Your Information
                </h2>
              </div>

              <p className="text-gray-400 indent-8 mb-4">We use collected information to:</p>
              <ul className="text-gray-400 indent-8 list-disc list-inside space-y-2 ml-4">
                <li>Deliver and manage freelance web development services</li>
                <li>Communicate regarding inquiries, projects, and support</li>
                <li>Improve website performance and user experience</li>
                <li>Comply with legal obligations and protect our rights</li>
              </ul>
            </section>

            {/* Information Sharing */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                  <Globe size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">
                  Information Sharing and Disclosure
                </h2>
              </div>

              <p className="text-gray-400 indent-8 mb-4">
                We do not sell or rent your personal information. Information
                may be shared only in the following cases:
              </p>
              <ul className="text-gray-400 indent-8 list-disc list-inside space-y-2 ml-4">
                <li>
                  With trusted service providers (such as hosting or payment
                  platforms) strictly for service delivery
                </li>
                <li>When required by law or legal process</li>
                <li>
                  In the event of a business transition, with prior notice
                </li>
              </ul>
            </section>

            {/* Data Security */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                  <Lock size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">Data Security</h2>
              </div>

              <p className="text-gray-400 indent-8 mb-4">
                Reasonable technical and organizational safeguards are used to
                protect your information, including secure hosting, encryption
                where applicable, and limited access to data.
              </p>

              <p className="text-gray-400 indent-8 mt-4">
                While we take security seriously, no online system can be
                guaranteed to be completely secure. Use of our services is at
                your own risk.
              </p>
            </section>

            {/* Contact Information */}
            <section className="bg-[#0f0f0f] shadow-inner shadow-white/20 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                  <Mail size={24} />
                </div>
                <h2 className="text-2xl font-bold text-white">Contact Us</h2>
              </div>
              <p className="mb-4">
                If you have questions about this Privacy Policy or want to
                exercise your privacy rights, contact us:
              </p>
              <div className="space-y-2">
                <p className="flex items-center gap-2">
                  <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                    <Mail size={16} />
                  </div>
                  <span>Email: savanimeet11@gmail.com</span>
                </p>
                <p className="flex items-center gap-2">
                  <div className="shadow-inner shadow-slate-50 bg-[#0f0f0f] opacity-55 p-3 rounded-full">
                    <Phone size={16} />
                  </div>
                  <span>Phone: +00 0000000000</span>
                </p>
              </div>
            </section>

            {/* Updates */}
            <section className="text-center pt-6 border-t border-slate-700/50">
              <p className="text-sm text-gray-400 mb-3">
                We may update this Privacy Policy periodically. We will notify
                you of any material changes by posting the new policy on this
                page and updating the "Last updated" date.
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

export default PrivacyPolicy;

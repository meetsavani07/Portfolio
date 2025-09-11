import { motion } from 'framer-motion';
import { ArrowLeft, Shield, Eye, Database, Lock, Mail, Phone, Globe } from 'lucide-react';
import { Link } from 'react-router-dom';

const PrivacyPolicy = () => {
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
              Privacy Policy
            </h1>
            <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 w-24 h-1 bg-gradient-to-r from-purple-400 to-pink-600 rounded-full"></div>
          </div>
          
          <p className="text-gray-300 text-lg font-mono mb-6">
            Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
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
                <Shield className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">Introduction</h2>
              </div>
              <p className="mb-4">
                Meet Savani ("we", "us", or "our") is committed to protecting your privacy. 
                This Privacy Policy explains how we collect, use, disclose, and safeguard your 
                information when you visit our website or use our freelance web development services.
              </p>
              <p>
                By using our services, you consent to the data practices described in this policy. 
                If you do not agree with this policy, please do not use our services.
              </p>
            </section>

            {/* Information We Collect */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Database className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">Information We Collect</h2>
              </div>
              
              <div className="space-y-4">
                <div>
                  <h3 className="text-lg font-semibold text-purple-400 mb-2">Personal Information</h3>
                  <p className="mb-2">We may collect personal information that you voluntarily provide, including:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>Name and contact information (email, phone number)</li>
                    <li>Company name and business information</li>
                    <li>Project requirements and specifications</li>
                    <li>Payment and billing information</li>
                    <li>Communication preferences</li>
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-purple-400 mb-2">Automatically Collected Information</h3>
                  <p className="mb-2">When you visit our website, we may automatically collect:</p>
                  <ul className="list-disc list-inside space-y-1 ml-4">
                    <li>IP address and location data</li>
                    <li>Browser type and version</li>
                    <li>Device information and operating system</li>
                    <li>Pages visited and time spent on site</li>
                    <li>Referring website information</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* How We Use Information */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">How We Use Your Information</h2>
              </div>
              
              <p className="mb-4">We use the collected information for the following purposes:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-purple-400">Service Delivery:</strong> To provide, maintain, and improve our web development services</li>
                <li><strong className="text-purple-400">Communication:</strong> To respond to inquiries, send project updates, and provide customer support</li>
                <li><strong className="text-purple-400">Project Management:</strong> To manage projects, track progress, and deliver agreed-upon services</li>
                <li><strong className="text-purple-400">Legal Compliance:</strong> To comply with legal obligations and protect our rights</li>
                <li><strong className="text-purple-400">Website Analytics:</strong> To analyze website usage and improve user experience</li>
                <li><strong className="text-purple-400">Marketing:</strong> To send relevant updates about our services (with your consent)</li>
              </ul>
            </section>

            {/* Information Sharing */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Globe className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">Information Sharing and Disclosure</h2>
              </div>
              
              <p className="mb-4">We do not sell, trade, or rent your personal information. We may share information in the following circumstances:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-purple-400">Service Providers:</strong> With trusted third-party services (hosting, email, payment processing) under strict confidentiality agreements</li>
                <li><strong className="text-purple-400">Legal Requirements:</strong> When required by law, court order, or to protect our rights and safety</li>
                <li><strong className="text-purple-400">Business Transfer:</strong> In connection with a merger, acquisition, or sale of assets (with prior notice)</li>
                <li><strong className="text-purple-400">Consent:</strong> With your explicit consent for specific purposes</li>
              </ul>
            </section>

            {/* Data Security */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Lock className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">Data Security</h2>
              </div>
              
              <p className="mb-4">We implement appropriate security measures to protect your information:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li>SSL encryption for data transmission</li>
                <li>Secure hosting with reputable providers</li>
                <li>Regular security updates and monitoring</li>
                <li>Limited access to personal information</li>
                <li>Secure backup and recovery procedures</li>
              </ul>
              <p className="mt-4 text-sm text-gray-400">
                However, no method of transmission over the internet is 100% secure. 
                We cannot guarantee absolute security of your information.
              </p>
            </section>

            {/* Data Retention */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Database className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">Data Retention</h2>
              </div>
              
              <p className="mb-4">We retain your information for as long as necessary to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Provide ongoing services and support</li>
                <li>Comply with legal and regulatory requirements</li>
                <li>Resolve disputes and enforce agreements</li>
                <li>Maintain business records for tax purposes</li>
              </ul>
              <p className="mt-4">
                Project-related data is typically retained for 3 years after project completion. 
                You may request deletion of your data at any time, subject to legal requirements.
              </p>
            </section>

            {/* Your Rights */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Shield className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">Your Privacy Rights</h2>
              </div>
              
              <p className="mb-4">You have the following rights regarding your personal information:</p>
              <ul className="list-disc list-inside space-y-2 ml-4">
                <li><strong className="text-purple-400">Access:</strong> Request a copy of the personal information we hold about you</li>
                <li><strong className="text-purple-400">Correction:</strong> Request correction of inaccurate or incomplete information</li>
                <li><strong className="text-purple-400">Deletion:</strong> Request deletion of your personal information (subject to legal requirements)</li>
                <li><strong className="text-purple-400">Portability:</strong> Request transfer of your data to another service provider</li>
                <li><strong className="text-purple-400">Opt-out:</strong> Unsubscribe from marketing communications at any time</li>
                <li><strong className="text-purple-400">Restriction:</strong> Request limitation of processing in certain circumstances</li>
              </ul>
            </section>

            {/* Cookies and Tracking */}
            <section>
              <div className="flex items-center gap-3 mb-4">
                <Eye className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">Cookies and Tracking Technologies</h2>
              </div>
              
              <p className="mb-4">Our website may use cookies and similar technologies to:</p>
              <ul className="list-disc list-inside space-y-1 ml-4">
                <li>Remember your preferences and settings</li>
                <li>Analyze website traffic and usage patterns</li>
                <li>Improve website functionality and user experience</li>
                <li>Provide personalized content and recommendations</li>
              </ul>
              <p className="mt-4">
                You can control cookie settings through your browser preferences. 
                Disabling cookies may affect website functionality.
              </p>
            </section>

            {/* Contact Information */}
            <section className="bg-slate-700/30 p-6 rounded-xl border border-slate-600/30">
              <div className="flex items-center gap-3 mb-4">
                <Mail className="text-purple-400" size={24} />
                <h2 className="text-2xl font-bold text-white">Contact Us</h2>
              </div>
              <p className="mb-4">
                If you have questions about this Privacy Policy or want to exercise your privacy rights, contact us:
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
                We may update this Privacy Policy periodically. We will notify you of any material changes 
                by posting the new policy on this page and updating the "Last updated" date.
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

export default PrivacyPolicy;
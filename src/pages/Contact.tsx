import { motion } from "framer-motion";
import {
  User,
  Clock,
  Linkedin,
  Mail,
  MessageSquareText,
  Phone,
} from "lucide-react";
const Contact = () => {
  const handlePhoneClick = () => {
    window.location.href = "https://meet-savani.netlify.app/";
  };

  const handleEmailClick = () => {
    window.location.href = "https://meet-savani.netlify.app/";
  };

  const handleLinkedinClick = () => {
    window.open("https://meet-savani.netlify.app/", "_blank");
  };

  const handleCallClick = () => {
    window.location.href = "https://meet-savani.netlify.app/";
  };
  const contactMethods = [
    {
      icon: <Mail size={24} />,
      title: "Email",
      description: "Send me an email",
      action: handleEmailClick,
      color: "from-blue-500 to-cyan-500",
      // detail: 'savanimeet11@gmail.com',
    },
    {
      icon: <MessageSquareText size={24} />,
      title: "WhatsApp",
      description: "Chat on WhatsApp",
      action: handlePhoneClick,
      color: "from-green-500 to-emerald-500",
      // detail: '+91 98243 57565',
    },
    {
      icon: <Phone size={24} />,
      title: "Call",
      description: "Give me a call",
      action: handleCallClick,
      color: "from-purple-500 to-indigo-500",
      // detail: '+91 98243 57565',
    },
    {
      icon: <Linkedin size={24} />,
      title: "LinkedIn",
      description: "Connect professionally",
      action: handleLinkedinClick,
      color: "from-blue-600 to-blue-700",
      // detail: 'meet-savani-30088931b',
    },
  ];

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen pt-10 "
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl font-satoshi mb-6">
            Let’s Work{" "}
            <span className="text-gray-400 italic font-normal">Together</span>
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto text-lg font-mono leading-relaxed mb-6">
            Looking for a graphic designer who builds brands, not just visuals?
            Let’s create design that communicates clearly and converts.
          </p>

          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 max-w-2xl mx-auto border border-slate-700/50">
            <p className="text-purple-400 font-medium">
              💼 Freelance Services: Click any method below for project
              discussions
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Or fill out the form for detailed project requirements and quotes
            </p>
          </div>
        </motion.div>

        {/* CENTER IMAGE + SOCIAL LINKS */}
        <div className="relative flex justify-center items-center">
          <motion.div
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="space-y-8"
          >
            {/* Contact Info Card */}
            <div className="bg-slate-800/50 backdrop-blur-sm p-8 rounded-2xl border border-slate-700/50 hover:border-purple-500/30 transition-all duration-300">
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-purple-600/20 rounded-lg">
                  <User className="text-purple-400" size={24} />
                </div>
                <h3 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-600 bg-clip-text text-transparent">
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
                    whileHover={{ scale: 1.02, x: 10 }}
                    whileTap={{ scale: 0.98 }}
                    className="group cursor-pointer p-4 rounded-xl bg-slate-700/30 hover:bg-slate-700/50 transition-all duration-300 border border-slate-600/30 hover:border-purple-500/50"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className={`w-12 h-12 bg-gradient-to-r ${method.color} rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                      >
                        {method.icon}
                      </div>

                      <div className="flex-1">
                        <h4 className="font-semibold text-white group-hover:text-purple-400 transition-colors duration-300">
                          {method.title}
                        </h4>
                        <p className="text-sm text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                          {method.description}
                        </p>
                        {/* <p className="text-xs text-purple-400 mt-1 font-mono">
                          {method.detail}
                        </p> */}
                      </div>

                      <motion.div
                        className="text-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        animate={{ x: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        →
                      </motion.div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Availability Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm p-6 rounded-2xl border border-slate-700/50 hover:border-purple-500/30 transition-all duration-300"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-green-600/20 rounded-lg">
                  <Clock className="text-green-400" size={20} />
                </div>
                <h4 className="font-semibold text-green-400">
                  Available for Freelance Work and On Site Work
                </h4>
              </div>
              <p className="text-gray-300 text-sm font-mono">
                Currently accepting freelance projects and client work.
                Available for both short-term and long-term engagements.
                Response time: Usually within 24 hours.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </motion.section>
  );
};

export default Contact;

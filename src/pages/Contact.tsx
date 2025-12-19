import { motion } from "framer-motion";


const Contact = () => {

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
            <span className="text-gray-400 italic font-normal">
              Together
            </span>
          </h2>

          <p className="text-gray-300 max-w-3xl mx-auto text-lg font-mono leading-relaxed mb-6">
            Looking for a graphic designer who builds brands, not just visuals?
            Let’s create design that communicates clearly and converts.
          </p>

          <div className="bg-slate-800/30 backdrop-blur-sm rounded-xl p-4 max-w-2xl mx-auto border border-slate-700/50">
            <p className="text-purple-400 font-medium">
              💼 Freelance Services: Click any method below for project discussions
            </p>
            <p className="text-gray-400 text-sm mt-2">
              Or fill out the form for detailed project requirements and quotes
            </p>
          </div>
        </motion.div>

        
      </div>
    </motion.section>
  );
};

export default Contact;

import { motion } from "framer-motion";

const CONTRA_HREF =
  "https://contra.com/meet_savani_pigzs40j?utm_campaign=HireMeOnContra&utm_medium=304a4e51-c75b-4cd8-beb1-7914ae8b9a75";

const ContraLogo: React.FC<{ size?: number; className?: string }> = ({
  size = 14,
  className = "",
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M12 2L3 7v10l9 5 9-5V7l-9-5z"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M9 12a3 3 0 1 0 5.5-1.65"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const ContraHireButton: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <motion.a
      href={CONTRA_HREF}
      target="_blank"
      rel="noopener noreferrer nofollow"
      title="Hire Me on Contra"
      aria-label="Hire Me on Contra"
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.9 }}
      transition={{ type: "spring", stiffness: 400, damping: 15 }}
      className={`group relative w-10 h-10 lg:w-10 lg:h-10 shadow-inner shadow-white/30 bg-[#0A0A0A] rounded-full flex items-center justify-center overflow-hidden transition-all duration-300 ${className}`}
    >
      <ContraLogo
        size={14}
        className="text-gray-200 group-hover:text-[#E1E1E1] transition-colors relative z-10"
      />
    </motion.a>
  );
};

export default ContraHireButton;

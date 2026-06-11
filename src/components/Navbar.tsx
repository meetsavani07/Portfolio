import { Link, useLocation } from "react-router-dom";
import {
  Home,
  Info,
  Briefcase,
  Grid3x3,
  MessageSquare,
  Phone,
  ArrowRight,
} from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

// Geometric logo mark — diamond outline with M letterform
const LogoMark = ({
  size = 28,
  variant = "desktop",
}: {
  size?: number;
  variant?: "desktop" | "mobile";
}) => {
  const uid = variant; // unique ID suffix to avoid duplicate gradient IDs
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 28 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Outer diamond */}
      <path
        d="M14 2L26 14L14 26L2 14L14 2Z"
        stroke={`url(#lr-${uid})`}
        strokeWidth="1.2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* M letterform — higher contrast, thicker stroke */}
      <path
        d="M8.5 18.5V10L14 16.5L19.5 10V18.5"
        stroke={`url(#lm-${uid})`}
        strokeWidth="2.5"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Corner accent dots */}
      <circle cx="14" cy="2" r="1.2" fill="#ffffff" opacity="0.7" />
      <circle cx="26" cy="14" r="0.9" fill="#ffffff" opacity="0.35" />
      <circle cx="14" cy="26" r="0.9" fill="#ffffff" opacity="0.35" />
      <circle cx="2" cy="14" r="0.9" fill="#ffffff" opacity="0.35" />
      <defs>
        <linearGradient
          id={`lr-${uid}`}
          x1="2"
          y1="2"
          x2="26"
          y2="26"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#E1E1E1" stopOpacity="0.9" />
          <stop offset="1" stopColor="#484848" stopOpacity="0.5" />
        </linearGradient>
        <linearGradient
          id={`lm-${uid}`}
          x1="8.5"
          y1="10"
          x2="19.5"
          y2="18.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#ffffff" stopOpacity="1" />
          <stop offset="1" stopColor="#cccccc" stopOpacity="1" />
        </linearGradient>
      </defs>
    </svg>
  );
};

const Navbar = () => {
  const location = useLocation();
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0.4, 0.78]);

  const links = [
    { path: "/", label: "Home", icon: Home },
    { path: "/about", label: "About", icon: Info },
    { path: "/services", label: "Services", icon: Briefcase },
    { path: "/portfolio", label: "Portfolio", icon: Grid3x3 },
    { path: "/reviews", label: "Reviews", icon: MessageSquare },
    { path: "/contact", label: "Contact", icon: Phone },
  ];
  return (
    <>
      {/* ── Desktop Navbar ── */}
      <nav className="hidden md:flex fixed w-full z-50 top-0 items-center justify-center pt-5 pointer-events-none">
        <motion.div
          initial={{ opacity: 0, y: -24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto relative flex items-center rounded-full px-2 py-2"
          style={{
            background: `rgba(12,12,12,${bgOpacity.get()})`,
            backdropFilter: "blur(24px) saturate(180%)",
            WebkitBackdropFilter: "blur(24px) saturate(180%)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow:
              "0 0 0 1px rgba(255,255,255,0.04), 0 4px 6px -1px rgba(0,0,0,0.4), 0 20px 60px -10px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          {/* Top highlight */}
          <div className="absolute top-0 left-8 right-8 h-px bg-linear-to-r from-transparent via-white to-transparent rounded-full" />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2.5 pl-2 pr-4 border-r border-white/10 mr-1 select-none"
          >
            <motion.div
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <LogoMark size={28} variant="desktop" />
            </motion.div>
          </motion.div>

          {/* Nav links */}
          <div className="flex items-center gap-0.5 px-1.5">
            {links.map((link, i) => {
              const active = location.pathname === link.path;
              return (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15 + i * 0.05,
                    duration: 0.5,
                    ease: "easeOut",
                  }}
                  className="relative"
                >
                  <Link
                    to={link.path}
                    className={`relative flex items-center px-4 py-2 rounded-full text-xs font-inter tracking-wide transition-colors duration-200 ${
                      active
                        ? "text-[#0c0c0c]"
                        : "text-gray-400 hover:text-[#E1E1E1]"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activePill"
                        className="absolute inset-0 rounded-full"
                        style={{
                          background:
                            "linear-gradient(135deg, #f0f0f0 0%, #c8c8c8 100%)",
                          boxShadow:
                            "0 2px 8px rgba(255,255,255,0.15), inset 0 1px 0 rgba(255,255,255,0.8)",
                        }}
                        transition={{
                          type: "spring",
                          duration: 0.45,
                          bounce: 0.12,
                        }}
                      />
                    )}
                    {!active && (
                      <span className="absolute inset-0 rounded-full opacity-0 hover:opacity-100 bg-white/5 transition-opacity duration-200" />
                    )}
                    <span className="relative z-10 font-medium">
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Divider */}
          <div className="w-px h-5 bg-white/10 mx-1" />

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
          >
            <Link
              to="/contact"
              className="group relative flex items-center gap-2 px-5 py-2 rounded-full text-xs font-inter text-[#E1E1E1] tracking-wide overflow-hidden transition-all duration-300"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)",
                border: "1px solid rgba(255,255,255,0.12)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.border =
                  "1px solid rgba(255,255,255,0.22)";
                (e.currentTarget as HTMLElement).style.background =
                  "linear-gradient(135deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.06) 100%)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.border =
                  "1px solid rgba(255,255,255,0.12)";
                (e.currentTarget as HTMLElement).style.background =
                  "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)";
              }}
            >
              <motion.div
                className="absolute inset-0 -skew-x-12 opacity-0 group-hover:opacity-100 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.08), transparent)",
                }}
                animate={{ x: ["-100%", "200%"] }}
                transition={{
                  duration: 1.8,
                  repeat: Infinity,
                  repeatDelay: 1.2,
                  ease: "easeInOut",
                }}
              />
              <span className="relative z-10">Let's Talk</span>
              <motion.div
                animate={{ x: [0, 3, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10"
              >
                <ArrowRight
                  size={11}
                  className="text-gray-400 group-hover:text-[#E1E1E1] transition-colors"
                />
              </motion.div>
            </Link>
          </motion.div>
        </motion.div>
      </nav>

      {/* ── Mobile Header ── */}
      <div
        className="md:hidden fixed top-0 w-full z-40 overflow-hidden"
        style={{
          background: "rgba(8,8,8,0.72)",
          backdropFilter: "blur(20px) saturate(160%)",
          WebkitBackdropFilter: "blur(20px) saturate(160%)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          boxShadow:
            "0 1px 0 rgba(255,255,255,0.04), 0 8px 32px rgba(0,0,0,0.5)",
        }}
      >
        {/* Top highlight line */}
        <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/15 to-transparent" />

        <div className="px-4 h-16 flex items-center justify-between gap-3">
          {/* Logo + Name */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2.5 pl-2 pr-4 border-r border-white/10 mr-1 select-none"
          >
            <motion.div
              transition={{ type: "spring", stiffness: 300, damping: 15 }}
            >
              <LogoMark size={30} variant="mobile" />
            </motion.div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link
              to="/contact"
              className="group relative h-9 px-4 rounded-full flex items-center gap-2 overflow-hidden"
              style={{
                background:
                  "linear-gradient(135deg, rgba(255,255,255,0.09) 0%, rgba(255,255,255,0.04) 100%)",
                border: "1px solid rgba(255,255,255,0.13)",
                boxShadow: "inset 0 1px 0 rgba(255,255,255,0.08)",
              }}
            >
              <motion.div
                className="absolute inset-0 -skew-x-12 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(255,255,255,0.07), transparent)",
                }}
                animate={{ x: ["-120%", "220%"] }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  repeatDelay: 2,
                  ease: "easeInOut",
                }}
              />
              <span className="relative z-10 font-inter text-[11px] font-medium tracking-widest text-[#E1E1E1] uppercase">
                Hire Me
              </span>
              <motion.div
                animate={{ x: [0, 3, 0] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="relative z-10"
              >
                <ArrowRight size={12} className="text-gray-400" />
              </motion.div>
            </Link>
          </motion.div>
        </div>
      </div>

      {/* ── Mobile Floating Dock ── */}
      <div className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative flex gap-3 px-4 py-3 rounded-full"
          style={{
            background: "rgba(10,10,10,0.9)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow:
              "0 0 0 1px rgba(255,255,255,0.04), 0 4px 6px -1px rgba(0,0,0,0.4), 0 20px 60px -10px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)",
          }}
        >
          {/* Top light line */}
          <div className="absolute top-0 left-6 right-6 h-px bg-linear-to-r from-transparent via-white to-transparent rounded-full pointer-events-none" />

          {links.map((link) => {
            const active = location.pathname === link.path;
            const Icon = link.icon;

            return (
              <motion.div
                key={link.path}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="relative"
              >
                <Link
                  to={link.path}
                  className="relative flex items-center justify-center w-10 h-10 rounded-full"
                  title={link.label}
                >
                  {/* Active background pill with spring animation */}
                  {active && (
                    <motion.span
                      layoutId="activeDockPill"
                      className="absolute inset-0 rounded-full"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.08) 100%)",
                        boxShadow:
                          "inset 0 2px 4px rgba(255,255,255,0.15), 0 0 12px rgba(255,255,255,0.08)",
                      }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 20,
                        mass: 0.8,
                      }}
                    />
                  )}

                  {/* Icon with color transition */}
                  <motion.div
                    initial={false}
                    animate={{
                      scale: active ? [1, 1.15, 1] : 1,
                    }}
                    transition={{
                      duration: 0.3,
                      ease: "easeOut",
                    }}
                  >
                    <Icon
                      size={20}
                      className={`transition-colors duration-200 ${
                        active ? "text-white" : "text-gray-500"
                      }`}
                    />
                  </motion.div>

                  {/* Subtle glow ring when active */}
                  {active && (
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.1, duration: 0.3 }}
                      className="absolute inset-0 rounded-full border border-white/20"
                    />
                  )}
                </Link>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </>
  );
};

export default Navbar;

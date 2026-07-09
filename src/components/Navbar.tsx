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
import { motion, useScroll, useTransform, useMotionTemplate } from "framer-motion";
import logo from "../assets/avatar/Logo A.png";

const Navbar = () => {
  const location = useLocation();
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0.4, 0.78]);
  // FIX: bind the motion value reactively instead of snapshotting it once with .get()
  const navBackground = useMotionTemplate`rgba(12,12,12,${bgOpacity})`;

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
      {/* ── Tablet + Desktop Navbar (md and up) ── */}
      {/* FIX: previously this pill had no room between 768px–1024px (labels + icons + CTA
          in one row). Now labels hide at md, and reappear at lg where there's space. */}
      <nav className="hidden md:flex fixed w-full z-50 top-0 items-center justify-center pt-5 pointer-events-none px-4">
        <motion.div
          initial={{ opacity: 0, y: -24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto relative flex items-center rounded-full px-2 py-2 max-w-full"
          style={{
            background: navBackground,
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
            className="flex items-center gap-2.5 pl-2 pr-4 border-r border-white/10 mr-1 select-none shrink-0"
          >
            <motion.div transition={{ type: "spring", stiffness: 300, damping: 15 }}>
              <img src={logo} width={20} alt="Logo" className="shrink-0" />
            </motion.div>
          </motion.div>

          {/* Nav links */}
          <div className="flex items-center gap-0.5 px-1.5 min-w-0">
            {links.map((link, i) => {
              const active = location.pathname === link.path;
              const Icon = link.icon;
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
                    title={link.label}
                    className={`relative flex items-center justify-center lg:justify-start gap-1.5 px-3 lg:px-4 py-2 rounded-full text-xs font-inter tracking-wide transition-colors duration-200 ${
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
                    {/* FIX: icon-only between md–lg (tablet), icon+label at lg+ (desktop) */}
                    <Icon size={15} className="relative z-10 lg:hidden shrink-0" />
                    <span className="relative z-10 font-medium hidden lg:inline">
                      {link.label}
                    </span>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Divider */}
          <div className="w-px h-5 bg-white/10 mx-1 shrink-0" />

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="shrink-0"
          >
            <Link
              to="/contact"
              className="group relative flex items-center gap-2 px-3.5 lg:px-5 py-2 rounded-full text-xs font-inter text-[#E1E1E1] tracking-wide overflow-hidden transition-all duration-300"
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
              {/* FIX: shorter label on tablet so the CTA doesn't force overflow, full label at lg+ */}
              <span className="relative z-10 hidden lg:inline">Let's Talk</span>
              <span className="relative z-10 lg:hidden">Talk</span>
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
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2.5 pl-2 pr-4 border-r border-white/10 mr-1 select-none shrink-0"
          >
            <motion.div transition={{ type: "spring", stiffness: 300, damping: 15 }}>
              <img src={logo} width={20} alt="Logo" />
            </motion.div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="shrink-0"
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
      {/* FIX: added max-w + overflow-x-auto + smaller gap/padding on very narrow phones (<360px)
          so 6 icons never force the dock past the screen edge. Scrollbar hidden via inline style. */}
      <div className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50 max-w-[94vw]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative flex gap-2 xs:gap-3 px-3 xs:px-4 py-3 rounded-full overflow-x-auto"
          style={{
            background: "rgba(10,10,10,0.9)",
            backdropFilter: "blur(20px) saturate(180%)",
            WebkitBackdropFilter: "blur(20px) saturate(180%)",
            border: "1px solid rgba(255,255,255,0.1)",
            boxShadow:
              "0 0 0 1px rgba(255,255,255,0.04), 0 4px 6px -1px rgba(0,0,0,0.4), 0 20px 60px -10px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)",
            scrollbarWidth: "none",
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
                className="relative shrink-0"
              >
                <Link
                  to={link.path}
                  className="relative flex items-center justify-center w-10 h-10 rounded-full"
                  title={link.label}
                  aria-label={link.label}
                >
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
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Info,
  Briefcase,
  Grid3x3,
  MessageSquare,
  Phone,
  MessageCircle,
  Linkedin,
  Mail,
} from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionTemplate,
} from 'framer-motion';
import logo from '../assets/avatar/Logo B.png';

const Navbar = () => {
  const location = useLocation();
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 80], [0.4, 0.78]);
  const navBackground = useMotionTemplate`rgba(12,12,12,${bgOpacity})`;

  const links = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/about', label: 'About', icon: Info },
    { path: '/services', label: 'Services', icon: Briefcase },
    { path: '/portfolio', label: 'Portfolio', icon: Grid3x3 },
    { path: '/reviews', label: 'Reviews', icon: MessageSquare },
    { path: '/contact', label: 'Contact', icon: Phone },
  ];

  // NOTE: swap these placeholder links for your real ones
  const socials = [
    {
      icon: MessageCircle,
      href: 'https://wa.me/9824357565',
      label: 'Chat',
      internal: false,
    },
    {
      icon: Linkedin,
      href: 'https://www.linkedin.com/in/meet-savani-30088931b/',
      label: 'LinkedIn',
      internal: false,
    },
    {
      icon: Mail,
      href: 'mailto:savanimeet11@gmail.com',
      label: 'Email',
      internal: false,
    },
  ];

  return (
    <>
      {/* ── Tablet + Desktop Navbar (md and up) ── */}
      <nav className="hidden md:flex fixed w-full z-50 top-0 items-center justify-center pt-5 pointer-events-none px-4">
        <motion.div
          initial={{ opacity: 0, y: -24, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-auto relative flex items-center rounded-full px-2 py-2 max-w-full"
          style={{
            background: navBackground,
            backdropFilter: 'blur(24px) saturate(180%)',
            WebkitBackdropFilter: 'blur(24px) saturate(180%)',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow:
              '0 0 0 1px rgba(255,255,255,0.04), 0 4px 6px -1px rgba(0,0,0,0.4), 0 20px 60px -10px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)',
          }}
        >
          {/* CHANGE 3: Top highlight now spreads from center outward instead of
              appearing all at once */}
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              delay: 0.35,
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: 'center' }}
            className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white to-transparent rounded-full"
          />

          {/* Logo — CHANGE 1: idle float + hover/tap interaction */}
          <div className="flex items-center gap-2.5 pl-2 pr-4 border-r border-white/10 mr-1 select-none shrink-0">
            <div style={{ cursor: 'pointer' }}>
              <img src={logo} width={20} alt="Logo" className="shrink-0" />
            </div>
          </div>

          {/* Nav links — CHANGE 2: upgraded active state animation */}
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
                    ease: 'easeOut',
                  }}
                  className="relative"
                >
                  <Link
                    to={link.path}
                    title={link.label}
                    className={`relative flex items-center justify-center lg:justify-start gap-1.5 px-3 lg:px-4 py-2 rounded-full text-xs font-inter tracking-wide transition-colors duration-200 ${
                      active
                        ? 'text-[#0c0c0c]'
                        : 'text-gray-400 hover:text-[#E1E1E1]'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activePill"
                        className="absolute inset-0 rounded-full overflow-hidden"
                        style={{
                          background:
                            'linear-gradient(135deg, #f0f0f0 0%, #c8c8c8 100%)',
                          boxShadow:
                            '0 2px 8px rgba(255,255,255,0.15), inset 0 1px 0 rgba(255,255,255,0.8)',
                        }}
                        transition={{
                          type: 'spring',
                          duration: 0.45,
                          bounce: 0.12,
                        }}
                      >
                        {/* subtle shimmer sweep across the active pill */}
                        <motion.span
                          className="absolute inset-0 -skew-x-12"
                          style={{
                            background:
                              'linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)',
                          }}
                          animate={{ x: ['-120%', '220%'] }}
                          transition={{
                            duration: 1.6,
                            repeat: Infinity,
                            repeatDelay: 1.5,
                            ease: 'easeInOut',
                          }}
                        />
                      </motion.span>
                    )}
                    {!active && (
                      <span className="absolute inset-0 rounded-full opacity-0 hover:opacity-100 bg-white/5 transition-opacity duration-200" />
                    )}
                    <motion.span
                      className="relative z-10 flex items-center gap-1.5"
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <AnimatePresence mode="wait">
                        {active ? (
                          <motion.span
                            key="active-icon"
                            initial={{ scale: 0.4, rotate: -90, opacity: 0 }}
                            animate={{ scale: 1, rotate: 0, opacity: 1 }}
                            transition={{
                              type: 'spring',
                              stiffness: 500,
                              damping: 20,
                            }}
                            className="lg:hidden flex"
                          >
                            <Icon size={15} />
                          </motion.span>
                        ) : (
                          <span key="idle-icon" className="lg:hidden flex">
                            <Icon size={15} />
                          </span>
                        )}
                      </AnimatePresence>
                      <span className="font-medium hidden lg:inline">
                        {link.label}
                      </span>
                    </motion.span>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          {/* Divider */}
          <div className="w-px h-5 bg-white/10 mx-1 shrink-0" />

          {/* CHANGE 4: Chat / LinkedIn / Mail icon buttons */}
          <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="flex items-center gap-1.5 shrink-0 pl-1"
          >
            {socials.map((social) => {
              const Icon = social.icon;
              const commonProps = {
                title: social.label,
                'aria-label': social.label,
                className:
                  'group relative w-8 h-8 lg:w-9 lg:h-9 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300',
                style: {
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
                  border: '1px solid rgba(255,255,255,0.12)',
                },
              };
              const content = (
                <motion.div
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  {...commonProps}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.border =
                      '1px solid rgba(255,255,255,0.25)';
                    e.currentTarget.style.background =
                      'linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.06) 100%)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.border =
                      '1px solid rgba(255,255,255,0.12)';
                    e.currentTarget.style.background =
                      'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)';
                  }}
                >
                  <Icon
                    size={14}
                    className="text-gray-400 group-hover:text-[#E1E1E1] transition-colors relative z-10"
                  />
                </motion.div>
              );

              return social.internal ? (
                <Link key={social.label} to={social.href}>
                  {content}
                </Link>
              ) : (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    social.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                >
                  {content}
                </a>
              );
            })}
          </motion.div>
        </motion.div>
      </nav>

      {/* ── Mobile Header ── */}
      <div
        className="md:hidden fixed top-0 w-full z-40 overflow-hidden"
        style={{
          background: 'rgba(8,8,8,0.72)',
          backdropFilter: 'blur(20px) saturate(160%)',
          WebkitBackdropFilter: 'blur(20px) saturate(160%)',
          borderBottom: '1px solid rgba(255,255,255,0.07)',
          boxShadow:
            '0 1px 0 rgba(255,255,255,0.04), 0 8px 32px rgba(0,0,0,0.5)',
        }}
      >
        {/* Top highlight — same spread-from-center treatment */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          style={{ transformOrigin: 'center' }}
          className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/15 to-transparent"
        />

        <div className="px-4 h-16 flex items-center justify-between gap-3">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-2.5 pl-2 pr-4 border-r border-white/10 mr-1 select-none shrink-0"
          >
            <motion.div
              animate={{ y: [0, -3, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              whileTap={{ scale: 0.9, rotate: -8 }}
            >
              <img src={logo} width={20} alt="Logo" />
            </motion.div>
          </motion.div>

         <motion.div
            initial={{ opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.55, duration: 0.5 }}
            className="flex items-center gap-1.5 shrink-0 pl-1"
          >
            {socials.map((social) => {
              const Icon = social.icon;
              const commonProps = {
                title: social.label,
                'aria-label': social.label,
                className:
                  'group relative w-8 h-8 lg:w-9 lg:h-9 rounded-full flex items-center justify-center overflow-hidden transition-all duration-300',
                style: {
                  background:
                    'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)',
                  border: '1px solid rgba(255,255,255,0.12)',
                },
              };
              const content = (
                <motion.div
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 15 }}
                  {...commonProps}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.border =
                      '1px solid rgba(255,255,255,0.25)';
                    e.currentTarget.style.background =
                      'linear-gradient(135deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.06) 100%)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.border =
                      '1px solid rgba(255,255,255,0.12)';
                    e.currentTarget.style.background =
                      'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, rgba(255,255,255,0.03) 100%)';
                  }}
                >
                  <Icon
                    size={14}
                    className="text-gray-400 group-hover:text-[#E1E1E1] transition-colors relative z-10"
                  />
                </motion.div>
              );

              return social.internal ? (
                <Link key={social.label} to={social.href}>
                  {content}
                </Link>
              ) : (
                <a
                  key={social.label}
                  href={social.href}
                  target={social.href.startsWith('http') ? '_blank' : undefined}
                  rel={
                    social.href.startsWith('http')
                      ? 'noopener noreferrer'
                      : undefined
                  }
                >
                  {content}
                </a>
              );
            })}
          </motion.div>
        </div>
      </div>

      {/* ── Mobile Floating Dock ── */}
      <div className="md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50 max-w-[94vw]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative flex gap-2 xs:gap-3 px-3 xs:px-4 py-3 rounded-full overflow-x-auto"
          style={{
            background: 'rgba(10,10,10,0.9)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            border: '1px solid rgba(255,255,255,0.1)',
            boxShadow:
              '0 0 0 1px rgba(255,255,255,0.04), 0 4px 6px -1px rgba(0,0,0,0.4), 0 20px 60px -10px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)',
            scrollbarWidth: 'none',
          }}
        >
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{
              delay: 0.35,
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ transformOrigin: 'center' }}
            className="absolute top-0 left-6 right-6 h-px bg-linear-to-r from-transparent via-white to-transparent rounded-full pointer-events-none"
          />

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
                          'linear-gradient(135deg, rgba(255,255,255,0.18) 0%, rgba(255,255,255,0.08) 100%)',
                        boxShadow:
                          'inset 0 2px 4px rgba(255,255,255,0.15), 0 0 12px rgba(255,255,255,0.08)',
                      }}
                      initial={{ scale: 0, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0, opacity: 0 }}
                      transition={{
                        type: 'spring',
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
                      ease: 'easeOut',
                    }}
                  >
                    <Icon
                      size={20}
                      className={`transition-colors duration-200 ${
                        active ? 'text-white' : 'text-gray-500'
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

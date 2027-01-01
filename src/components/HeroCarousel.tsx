import { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  type KeyboardEvent as ReactKeyboardEvent,
  type TouchEvent as ReactTouchEvent,
} from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface HeroSlide {
  index: string;
  captionTag: string;
  name: string;
  scope: string;
  visual: 'browser' | 'phone' | 'deck';
}

const SLIDES: HeroSlide[] = [
  {
    index: '01',
    captionTag: '01 · Brand + UI/UX',
    name: 'Ace Automation',
    scope: 'Brand identity · UI/UX',
    visual: 'browser',
  },
  {
    index: '02',
    captionTag: '02 · Brand',
    name: 'CoffeA',
    scope: 'Brand identity',
    visual: 'phone',
  },
  {
    index: '03',
    captionTag: '03 · Pitch Decks + Web',
    name: 'Selected Work',
    scope: 'Pitch decks · Web design',
    visual: 'deck',
  },
];

/*
  IMAGE SWAP — replace each CSS demo visual with your final uploaded image:
  1. Drop your image into src/assets/ and import it at the top, e.g.
       import aceAutomation from '../assets/ace-automation.jpg';
  2. Add `image: aceAutomation` (plus a short `alt`) to the slide above.
  3. In ProjectCard, replace <DemoVisual ... /> with:
       <img src={slide.image} alt={slide.alt} style={{position:'absolute',inset:0,width:'100%',height:'100%',objectFit:'cover'}} />
  Everything else (caption gradient, chips, controls) stays the same.
  NOTE: current project assets are placeholder files that cannot render,
  so each card uses a built-in CSS demo visual (browser / phone / deck mockup).
*/

const E_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SPRING = { type: 'spring' as const, stiffness: 210, damping: 26 };

const line = (w: string, h: number, o = 0.32) => (
  <div className="rounded-full" style={{ width: w, height: h, backgroundColor: `rgba(255,255,255,${o})` }} />
);

/* ── CSS demo visuals (monochrome mockups, no grid lines) ── */

const BrowserMockup = ({ name }: { name: string }) => (
  <div className="w-full h-full flex flex-col">
    <div
      className="flex-1 rounded-xl overflow-hidden flex flex-col"
      style={{
        border: '1px solid rgba(255,255,255,0.14)',
        background: 'linear-gradient(180deg, #101010 0%, #0A0A0A 100%)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      }}
    >
      <div
        className="flex items-center gap-1.5 px-3 py-2 shrink-0"
        style={{ borderBottom: '1px solid rgba(255,255,255,0.22)' }}
      >
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.6)' }} />
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.45)' }} />
        <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.35)' }} />
        <div className="ml-2 flex-1 h-3 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.24)' }} />
      </div>
      <div className="p-3 sm:p-4 space-y-2.5">
        <div className="h-7 sm:h-9 w-3/4 rounded-md" style={{ backgroundColor: 'rgba(255,255,255,0.42)' }} />
        {line('55%', 6, 0.3)}
        {line('70%', 6, 0.3)}
        <div className="flex gap-2 pt-1">
          <div className="h-5 w-14 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.46)' }} />
          <div className="h-5 w-14 rounded-full" style={{ border: '1px solid rgba(255,255,255,0.5)' }} />
        </div>
        <div className="grid grid-cols-3 gap-2 pt-1.5">
          {[0, 1, 2].map((n) => (
            <div
              key={n}
              className="h-10 sm:h-14 rounded-lg"
              style={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
    <p className="text-center mt-2.5 text-[9px] font-mono tracking-[0.3em] uppercase text-gray-300 shrink-0">
      {name}
    </p>
  </div>
);

const PhoneMockup = ({ name }: { name: string }) => (
  <div className="w-full h-full flex flex-col items-center">
    <div
      className="flex-1 min-h-0 aspect-[9/17] max-h-full rounded-[18px] p-1.5"
      style={{
        border: '1px solid rgba(255,255,255,0.24)',
        background: 'linear-gradient(180deg, #101010 0%, #0A0A0A 100%)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      }}
    >
      <div className="w-full h-full rounded-[13px] overflow-hidden flex flex-col items-center pt-2 px-2.5">
        <div className="w-10 h-1 rounded-full shrink-0" style={{ backgroundColor: 'rgba(255,255,255,0.5)' }} />
        <div className="w-9/12 h-6 sm:h-8 rounded-md mt-3" style={{ backgroundColor: 'rgba(255,255,255,0.42)' }} />
        <div className="w-full mt-2.5 space-y-1.5">
          {line('80%', 5, 0.3)}
          {line('60%', 5, 0.3)}
        </div>
        <div className="w-full grid grid-cols-2 gap-1.5 mt-2.5">
          {[0, 1].map((n) => (
            <div
              key={n}
              className="h-10 rounded-lg"
              style={{
                backgroundColor: 'rgba(255,255,255,0.2)',
                border: '1px solid rgba(255,255,255,0.3)',
              }}
            />
          ))}
        </div>
        <div className="w-full h-6 rounded-full mt-2.5" style={{ backgroundColor: 'rgba(255,255,255,0.46)' }} />
      </div>
    </div>
    <p className="text-center mt-2.5 text-[9px] font-mono tracking-[0.3em] uppercase text-gray-300 shrink-0">
      {name}
    </p>
  </div>
);

const DeckMockup = ({ name }: { name: string }) => (
  <div className="w-full h-full flex flex-col">
    <div
      className="flex-1 rounded-xl overflow-hidden p-3 sm:p-4 flex flex-col justify-between"
      style={{
        border: '1px solid rgba(255,255,255,0.14)',
        background: 'linear-gradient(150deg, #121212 0%, #090909 100%)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      }}
    >
      <div className="space-y-2">
        <div className="h-5 sm:h-7 w-2/3 rounded-md" style={{ backgroundColor: 'rgba(255,255,255,0.42)' }} />
        <div className="h-3 sm:h-4 w-1/3 rounded-md" style={{ backgroundColor: 'rgba(255,255,255,0.28)' }} />
      </div>
      <div className="flex items-end gap-1.5 h-12 sm:h-16">
        {[38, 62, 48, 80, 58, 95].map((h, n) => (
          <div
            key={n}
            className="flex-1 rounded-t-md"
            style={{
              height: `${h}%`,
              backgroundColor: 'rgba(255,255,255,0.34)',
              border: '1px solid rgba(255,255,255,0.28)',
            }}
          />
        ))}
      </div>
      <div className="flex justify-between items-center">
        {line('30%', 5, 0.3)}
        <div className="w-8 h-1 rounded-full" style={{ backgroundColor: 'rgba(255,255,255,0.55)' }} />
      </div>
    </div>
    <p className="text-center mt-2.5 text-[9px] font-mono tracking-[0.3em] uppercase text-gray-300 shrink-0">
      {name}
    </p>
  </div>
);

const DemoVisual = ({ slide }: { slide: HeroSlide }) => {
  if (slide.visual === 'browser') return <BrowserMockup name={slide.name} />;
  if (slide.visual === 'phone') return <PhoneMockup name={slide.name} />;
  return <DeckMockup name={slide.name} />;
};

const ProjectCard = ({ slide, showCaption }: { slide: HeroSlide; showCaption: boolean }) => (
  <div
    className="relative w-full h-full overflow-hidden rounded-[24px]"
    style={{
      background: 'linear-gradient(160deg, #1B1B1B 0%, #141414 60%, #0E0E0E 100%)',
      border: '1px solid rgba(255,255,255,0.16)',
    }}
  >
    {/* glass sheen */}
    <div
      aria-hidden="true"
      style={{
        position: 'absolute',
        inset: 0,
        background:
          'linear-gradient(120deg, rgba(255,255,255,0.06) 0%, transparent 35%, transparent 65%, rgba(255,255,255,0.03) 100%)',
      }}
    />
    {/* demo visual area — replaced by your uploaded image later (see comment above) */}
    <div className="absolute inset-x-5 sm:inset-x-7 top-[17%] bottom-[27%]">
      <DemoVisual slide={slide} />
    </div>

    {/* caption overlay — bottom-left, center card only */}
    <div
      className="absolute inset-x-0 bottom-0 p-4 sm:p-6 z-10"
      style={{
        visibility: showCaption ? 'visible' : 'hidden',
        background: showCaption
          ? 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.5) 60%, transparent 100%)'
          : 'none',
      }}
    >
      <p className="text-[9px] sm:text-[10px] font-mono tracking-[0.25em] uppercase text-gray-400 mb-1.5">
        {slide.captionTag}
      </p>
      <h3 className="font-playfair font-black text-[#E1E1E1] text-lg sm:text-2xl leading-tight">
        {slide.name}
      </h3>
      <p className="text-gray-400 text-[11px] sm:text-xs font-merriweather mt-1">
        {slide.scope}
      </p>
      <Link
        to="/portfolio"
        className="inline-flex items-center gap-1 mt-2.5 text-[10px] sm:text-xs text-gray-300 hover:text-white transition-colors"
      >
        View case study
        <ArrowUpRight size={11} />
      </Link>
    </div>
  </div>
);

const HeroCarousel = () => {
  const prefersRM = useReducedMotion();
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const count = SLIDES.length;

  const go = useCallback(
    (dir: 1 | -1) => setActive((a) => (a + dir + count) % count),
    [count],
  );

  // auto-advance every 6s, paused on hover/focus, disabled for reduced motion
  useEffect(() => {
    if (paused || prefersRM) return;
    const t = setInterval(() => go(1), 6000);
    return () => clearInterval(t);
  }, [paused, prefersRM, go]);

  const onKeyDown = (e: ReactKeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') go(-1);
    if (e.key === 'ArrowRight') go(1);
  };

  const onTouchStart = (e: ReactTouchEvent<HTMLDivElement>) => {
    touchX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: ReactTouchEvent<HTMLDivElement>) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {/* ── STAGE ── */}
      <div
        role="region"
        aria-roledescription="carousel"
        aria-label="Featured projects"
        tabIndex={0}
        onKeyDown={onKeyDown}
        onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        className="relative overflow-hidden rounded-[28px] outline-none focus-visible:ring-1 focus-visible:ring-white/20"
        // explicit height so the stage can never collapse if utility classes fail to load
        style={{
          perspective: '1400px',
          height: 'clamp(320px, 46vw, 380px)',
          maxWidth: 560,
          marginLeft: 'auto',
          marginRight: 'auto',
          background:
            'radial-gradient(80% 90% at 50% 100%, rgba(255,255,255,0.05) 0%, transparent 60%), #060606',
        }}
      >
        {/* huge outlined watermark word behind the bottom of the stage */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-3 sm:-bottom-5 z-0 flex justify-center overflow-hidden"
        >
          <span
            className="font-playfair font-black text-[4.5rem] sm:text-[7.5rem] leading-none tracking-[0.06em] text-transparent select-none"
            style={{ WebkitTextStroke: '1px rgba(255,255,255,0.16)' }}
          >
            SAVANI
          </span>
        </div>

        {/* cards — side cards are dimmed peeks with captions hidden */}
        {SLIDES.map((slide, i) => {
          const off = (i - active + count) % count;
          const rel = off > count / 2 ? off - count : off; // -1 left · 0 center · 1 right
          const isCenter = rel === 0;
          return (
            <div
              key={slide.index}
              className="absolute inset-0 flex items-center justify-center"
            >
              <motion.div
                className="cursor-pointer"
                style={{
                  width: '58%',
                  height: '84%',
                  maxWidth: 320,
                  transformStyle: 'preserve-3d',
                  zIndex: isCenter ? 20 : 10,
                }}
                initial={false}
                animate={{
                  x: rel === 0 ? '0%' : rel === -1 ? '-68%' : '68%',
                  rotateY: rel === 0 ? 0 : rel === -1 ? 30 : -30,
                  scale: isCenter ? 1 : 0.72,
                  opacity: isCenter ? 1 : 0.45,
                  filter: isCenter ? 'blur(0px)' : 'blur(2.5px)',
                  boxShadow: isCenter
                    ? '0 30px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.14), 0 0 44px rgba(255,255,255,0.08)'
                    : '0 16px 40px rgba(0,0,0,0.5)',
                }}
                transition={prefersRM ? { duration: 0.01 } : SPRING}
                onClick={() => !isCenter && setActive(i)}
                aria-hidden={!isCenter}
              >
                {/* gentle float on the center card */}
                <motion.div
                  className="w-full h-full"
                  animate={
                    isCenter && !prefersRM && !paused
                      ? { y: [0, -7, 0] }
                      : { y: 0 }
                  }
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                >
                  <ProjectCard slide={slide} showCaption={isCenter} />
                </motion.div>
              </motion.div>
            </div>
          );
        })}
      </div>

      {/* ── CONTROLS ── */}
      <div className="mt-5 flex items-center justify-center gap-4">
        <button
          onClick={() => go(-1)}
          aria-label="Previous project"
          className="w-10 h-10 shrink-0 rounded-full bg-[#0A0A0A] shadow-inner shadow-white/25 border border-white/10 flex items-center justify-center text-[#E1E1E1] hover:border-white/25 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
        >
          <ArrowLeft size={15} />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Slides">
          {SLIDES.map((slide, i) => (
            <button
              key={slide.index}
              role="tab"
              aria-selected={i === active}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setActive(i)}
              className={`h-1.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30 ${
                i === active
                  ? 'w-6 bg-gray-300'
                  : 'w-1.5 bg-white/20 hover:bg-white/40'
              }`}
            />
          ))}
        </div>

        <button
          onClick={() => go(1)}
          aria-label="Next project"
          className="w-10 h-10 shrink-0 rounded-full bg-[#0A0A0A] shadow-inner shadow-white/25 border border-white/10 flex items-center justify-center text-[#E1E1E1] hover:border-white/25 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
        >
          <ArrowRight size={15} />
        </button>
      </div>

      {/* quiet secondary link */}
      <div className="mt-4 flex justify-center">
        <Link
          to="/portfolio"
          className="h-9 px-5 rounded-full bg-[#0A0A0A] shadow-inner shadow-white/25 border border-white/10 flex items-center text-xs text-[#E1E1E1] font-inter hover:border-white/25 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
        >
          View all work
        </Link>
      </div>
    </div>
  );
};

export default HeroCarousel;

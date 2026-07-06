import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

interface LoadingScreenProps {
  onComplete: () => void;
}

// ---- Phase 1: Apple-style "hello" cycle -----------------------------------
// Same idea as apple.com/mac — one word at a time, cross-fade + soft scale,
// each in its own accent color. Kept short so it reads as an intro beat,
// not a stall.
const GREETINGS = [
  { word: "Hello", color: "#FFFFFF" },
  { word: "Bonjour", color: "#F5F0E8" },
  { word: "Ciao", color: "#E8DCC8" },
  { word: "こんにちは", color: "#F5F0E8" },
  { word: "Hola", color: "#FFFFFF" },
  { word: "नमस्ते", color: "#E8DCC8" },
];

const HELLO_STEP_MS = 380; // time per greeting
const HELLO_PHASE_MS = HELLO_STEP_MS * GREETINGS.length;
const SIGNATURE_PHASE_MS = 2600; // time for the signature to draw itself in
const TOTAL_MS = HELLO_PHASE_MS + SIGNATURE_PHASE_MS;

const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [helloIndex, setHelloIndex] = useState(0);
  const [phase, setPhase] = useState<"hello" | "signature">("hello");

  const containerRef = useRef<HTMLDivElement>(null);
  const startDotRef = useRef<SVGCircleElement>(null);
  const openFlourishRef = useRef<SVGPathElement>(null);
  const meetRef = useRef<HTMLSpanElement>(null);
  const savaniRef = useRef<HTMLSpanElement>(null);
  const underlineRef = useRef<SVGPathElement>(null);
  const endDotRef = useRef<SVGCircleElement>(null);

  // Keep the latest onComplete without it being a dependency — if the parent
  // passes a fresh arrow function on every render, using it directly as a
  // useEffect dependency restarts the whole timer loop on every tick and the
  // screen either never finishes or jumps straight to the end.
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  // Master progress + phase switch, mirrors the 8-step flow guide:
  // start point -> opening flourish -> name -> underline -> end point.
  // Runs exactly once per mount (empty dependency array).
  useEffect(() => {
    // Reduced motion still gets the full sequence, just compressed and
    // without the repeating shimmer/pulse — never an instant skip, since a
    // loading screen that vanishes in a blink reads as broken, not respectful.
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const totalMs = reduced ? 1800 : TOTAL_MS;
    const helloPhaseMs = reduced ? 700 : HELLO_PHASE_MS;
    const helloStepMs = helloPhaseMs / GREETINGS.length;

    const started = performance.now();
    let raf: number;
    let finished = false;

    const tick = (now: number) => {
      const elapsed = now - started;
      const pct = Math.min(100, (elapsed / totalMs) * 100);
      setProgress(pct);

      if (elapsed < helloPhaseMs) {
        setPhase("hello");
        setHelloIndex(Math.floor(elapsed / helloStepMs) % GREETINGS.length);
      } else {
        setPhase("signature");
      }

      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else if (!finished) {
        finished = true;
        setTimeout(() => onCompleteRef.current(), reduced ? 400 : 500);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  // Signature draw-in, timed against the reference flow line:
  // 1. start point lights up
  // 2. large opening flourish strokes on
  // 3/4/5/6. "Meet" then "Savani" wipe in like ink filling a stroke
  // 7/8. underline flourish draws out to the end point
  useGSAP(
    () => {
      if (phase !== "signature") return;

      const openLen = openFlourishRef.current?.getTotalLength() ?? 0;
      const underlineLen = underlineRef.current?.getTotalLength() ?? 0;

      gsap.set(openFlourishRef.current, {
        strokeDasharray: openLen,
        strokeDashoffset: openLen,
      });
      gsap.set(underlineRef.current, {
        strokeDasharray: underlineLen,
        strokeDashoffset: underlineLen,
      });
      gsap.set([meetRef.current, savaniRef.current], {
        clipPath: "inset(0 100% 0 0)",
      });
      gsap.set(endDotRef.current, { scale: 0, transformOrigin: "center" });

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        startDotRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.3, transformOrigin: "center" }
      )
        .to(openFlourishRef.current, { strokeDashoffset: 0, duration: 0.9 })
        .to(
          meetRef.current,
          { clipPath: "inset(0 0% 0 0)", duration: 0.55 },
          "-=0.15"
        )
        .to(
          savaniRef.current,
          { clipPath: "inset(0 0% 0 0)", duration: 0.55 },
          "-=0.2"
        )
        .to(underlineRef.current, { strokeDashoffset: 0, duration: 0.7 }, "-=0.1")
        .to(
          endDotRef.current,
          { scale: 1, duration: 0.35, ease: "back.out(3)" },
          "-=0.2"
        )
        .to(endDotRef.current, {
          scale: 1.4,
          opacity: 0.4,
          duration: 0.6,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
        });

      return () => tl.kill();
    },
    { dependencies: [phase], scope: containerRef }
  );

  return (
    <AnimatePresence>
      <motion.div
        ref={containerRef}
        initial={{ opacity: 1 }}
        exit={{ opacity: 0, scale: 1.05 }}
        transition={{ duration: 0.7, ease: "easeInOut" }}
        className="fixed inset-0 z-50 bg-linear-to-br from-black to-black/20 flex items-center justify-center overflow-hidden"
      >
        <div className="relative z-10 text-center w-full px-6">
          {/* ---- Phase 1: Apple-style hello ---- */}
          <div className="h-24 md:h-28 flex items-center justify-center mb-6">
            <AnimatePresence mode="wait">
              {phase === "hello" && (
                <motion.span
                  key={helloIndex}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.08 }}
                  transition={{
                    duration: 0.32,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  style={{ color: GREETINGS[helloIndex].color }}
                  className="text-5xl md:text-7xl font-black font-irish tracking-tight"
                >
                  {GREETINGS[helloIndex].word}
                </motion.span>
              )}
            </AnimatePresence>
          </div>

          {/* ---- Phase 2: signature reveal (video / flow-line inspired) ---- */}
          <motion.div
            initial={false}
            animate={{
              opacity: phase === "signature" ? 1 : 0,
              y: phase === "signature" ? 0 : 12,
            }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="relative w-full max-w-2xl mx-auto h-40 md:h-48 flex items-center justify-center"
          >
            <svg
              viewBox="0 0 640 220"
              className="absolute inset-0 w-full h-full overflow-visible"
              fill="none"
            >
              <defs>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* 1. start point */}
              <circle
                ref={startDotRef}
                cx="46"
                cy="120"
                r="5"
                fill="#FFFFFF"
                filter="url(#glow)"
              />

              {/* 2. large opening flourish, echoes the loop in the flow guide */}
              <path
                ref={openFlourishRef}
                d="M46,120 C46,58 150,30 210,58 C258,80 232,118 190,116 C150,114 90,132 60,158"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                filter="url(#glow)"
              />

              {/* 7/8. underline flourish sweeping out to the end point */}
              <path
                ref={underlineRef}
                d="M360,150 C400,168 450,142 490,156 C520,166 560,150 592,160"
                stroke="#FFFFFF"
                strokeWidth="2.5"
                strokeLinecap="round"
                filter="url(#glow)"
              />

              {/* end point */}
              <circle ref={endDotRef} cx="592" cy="160" r="5" fill="#FFFFFF" />
            </svg>

            {/* Name, wiped in like ink filling a stroke */}
            <div className="relative flex items-baseline gap-3 text-5xl md:text-7xl">
              <span
                ref={meetRef}
                className="font-signature bg-linear-to-b from-[#FFFAFA] to-[#a8a6a6] bg-clip-text text-transparent"
              >
                Meet
              </span>
              <span
                ref={savaniRef}
                className="font-signature bg-linear-to-b from-[#FFFAFA] to-[#a8a6a6] bg-clip-text text-transparent"
              >
                Savani
              </span>
            </div>
          </motion.div>

          {/* Progress bar */}
          <div className="w-80 mx-auto mt-16 mb-8">
            <div className="bg-slate-800/50 rounded-full h-2 overflow-hidden border border-slate-700/50">
              <motion.div
                className="h-full bg-linear-to-br from-white to-[#545353] rounded-full relative overflow-hidden"
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.15, ease: "linear" }}
              >
                <motion.div
                  className="absolute inset-0 bg-linear-to-r from-transparent via-white/30 to-transparent -skew-x-12"
                  animate={{ x: ["-100%", "100%"] }}
                  transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
                />
              </motion.div>
            </div>
            <motion.div
              className="text-center mt-3 text-gray-300 font-mono text-lg font-semibold"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            >
              {Math.round(progress)}%
            </motion.div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default LoadingScreen;
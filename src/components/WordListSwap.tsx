import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export interface WordListSwapProps {
  words: string[];
  interval?: number;
  animation?: "scroll-vertical";
  className?: string;
  auto?: boolean;
}

const animations = {
  // Vertical scroll: down → up
  "scroll-vertical": {
    initial: {
      y: "120%",   // start below
      opacity: 0
    },
    animate: {
      y: "0%",     // center
      opacity: 1
    },
    exit: {
      y: "-120%",  // move up and out
      opacity: 0
    }
  }
};

const WordListSwap: React.FC<WordListSwapProps> = ({
  words,
  interval = 2000,
  animation = "scroll-vertical",
  className,
  auto = true
}) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!auto) return;
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % words.length);
    }, interval);

    return () => clearInterval(id);
  }, [words.length, interval, auto]);

  const animateConfig = animations[animation];

  return (
    <div className={`inline-flex overflow-hidden ${className}`}>
      <AnimatePresence mode="wait">
        <motion.span
          key={index}
          initial={animateConfig.initial}
          animate={animateConfig.animate}
          exit={animateConfig.exit}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="inline-block bg-gradient-to-r  from-purple-400 to-pink-600 bg-clip-text text-transparent h-14"
        >
          {words[index]}
        </motion.span>
      </AnimatePresence>
    </div>
  );
};

export default WordListSwap;

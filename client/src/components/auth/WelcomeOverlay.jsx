import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Satellite } from "lucide-react";

const text =
  "Welcome to ORBIT.\n\nA futuristic GTU student console that securely stores and visualises your academic profile in one place.";

export default function WelcomeOverlay({ onEnter }) {
  const [display, setDisplay] = useState("");
  const [done, setDone] = useState(false);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    let i = 0;

    const timer = setInterval(() => {
      setDisplay(text.slice(0, i + 1));
      i++;

      if (i >= text.length) {
        clearInterval(timer);
        setDone(true);
      }
    }, 30);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col bg-base"
      initial={{ y: 0 }}
      animate={{ y: 0 }}
      exit={{
        y: "-120%",
        transition: {
          ease: "circOut",
          duration: 0.8,
        },
      }}
    >
      <motion.div
        className="flex flex-1 items-center justify-center"
        animate={
          leaving
            ? {
                opacity: 0,
                scale: 0.97,
                filter: "blur(8px)",
              }
            : {
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
              }
        }
        transition={{
          duration: 0.8,
          ease: "easeInOut",
        }}
      >
        <div className="w-full max-w-2xl px-8 text-center">
          <Satellite
            size={42}
            className="mx-auto mb-8 text-accent-soft animate-pulse-soft"
          />

          <h1 className="font-display font-bold text-5xl text-glow mb-8">
            ORBIT
          </h1>

          <p className="min-h-[170px] whitespace-pre-line text-lg text-muted leading-8 font-display">
            {display}
            {!done && <span className="animate-pulse text-accent-soft">|</span>}
          </p>

          <AnimatePresence>
            {done && (
              <motion.button
                initial={{ opacity: 0, y: 20 }}
                animate={{
                  opacity: 1,
                  y: 0,
                  transition: { delay: 0.2, duration: 0.8, ease: "easeOut" },
                }}
                transition={{ duration: 0.2, ease: "easeInOut" }}
                exit={{ opacity: 0, y: 10, transition: { delay: 0 } }}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  setLeaving(true);
                  setTimeout(() => {
                    onEnter();
                  }, 850);
                }}
                className="group relative mt-10 rounded-xl bg-accent px-10 py-3 font-mono font-semibold text-white shadow-lg cursor-pointer overflow-hidden transition-all duration-300 hover:shadow-[0_10px_36px_-8px_rgba(46,111,255,0.65)]"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full " />
                Enter Orbit
              </motion.button>
            )}
          </AnimatePresence>
        </div>
      </motion.div>

      <div
        className="
    absolute
    left-0
    top-full
    w-full
    h-50
    "
      >
        <svg
          viewBox="0 0 1440 120"
          preserveAspectRatio="none"
          className="absolute top-0 left-0 w-full h-full"
        >
          <path
            d="M0 0 L360 0 L460 55 L980 55 L1080 0 L1440 0 L1440 120 L0 120 Z"
            fill="none"
          />
          <path
            d="M0 0 L360 0 L460 55 L980 55 L1080 0 L1440 0"
            stroke="#4da6ff"
            strokeWidth="2.5"
            filter="url(#glow)"
            fill="#070c1c"
          />
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="7" result="blur" />

              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <motion.path
            d="M0 0 L360 0 L460 55 L980 55 L1080 0 L1440 0"
            fill="none"
            stroke="#60a5fa"
            strokeWidth="2"
            filter="url(#glow)"
            animate={{
              opacity: [0.4, 1, 0.4],
              stroke: ["#3b82f6", "#7dd3fc", "#3b82f6"],
            }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
            }}
          />
        </svg>
      </div>
    </motion.div>
  );
}

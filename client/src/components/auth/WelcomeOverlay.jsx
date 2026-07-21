import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Satellite } from "lucide-react";

const text =
  "Welcome to ORBIT.\n\nA futuristic GTU student console that tracks your SPI, CPI, semester progress and academic journey—all from one place.";

export default function WelcomeOverlay({ onEnter }) {
  const [display, setDisplay] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;

    const timer = setInterval(() => {
      setDisplay(text.slice(0, i + 1));
      i++;

      if (i >= text.length) {
        clearInterval(timer);
        setDone(true);
      }
    }, 25);

    return () => clearInterval(timer);
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-void"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="w-full max-w-2xl px-8 text-center">

        <Satellite
          size={42}
          className="mx-auto mb-8 text-accent-soft animate-pulse-soft"
        />

        <h1 className="font-display text-5xl text-glow mb-8">
          ORBIT
        </h1>

        <p className="min-h-[170px] whitespace-pre-line text-lg text-muted leading-8">
          {display}
          {!done && (
            <span className="animate-pulse text-accent-soft">|</span>
          )}
        </p>

        <AnimatePresence>
          {done && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={onEnter}
              className="mt-10 rounded-xl bg-accent px-10 py-3 font-semibold text-white shadow-lg"
            >
              Enter Orbit
            </motion.button>
          )}
        </AnimatePresence>

      </div>
    </motion.div>
  );
}

"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function Intro() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 3600);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[80] grid place-items-center bg-porcelain text-ink dark:bg-ink dark:text-porcelain"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(18px)" }}
          transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="text-center">
            {["Bismillahirrahmanirrahim", "Walimatul Urus", "Mohamad Amirol Azlan & Adlin Fadhlina"].map((line, index) => (
              <motion.div
                key={line}
                className={index === 2 ? "font-display text-4xl sm:text-6xl" : "mb-5 font-luxury text-sm uppercase tracking-[0.34em] text-soft-gold"}
                initial={{ opacity: 0, y: 22, filter: "blur(10px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: index * 0.85, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

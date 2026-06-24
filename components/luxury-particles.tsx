"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export function LuxuryParticles() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const dots = Array.from(ref.current.children);
    const ctx = gsap.context(() => {
      dots.forEach((dot, index) => {
        gsap.to(dot, {
          y: gsap.utils.random(-80, 80),
          x: gsap.utils.random(-50, 50),
          opacity: gsap.utils.random(0.22, 0.72),
          duration: gsap.utils.random(5, 12),
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: index * 0.04
        });
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {Array.from({ length: 72 }).map((_, index) => (
        <span
          key={index}
          className="absolute block rounded-full bg-champagne/70 blur-[.2px]"
          style={{
            left: `${(index * 37) % 100}%`,
            top: `${(index * 19) % 100}%`,
            width: `${(index % 4) + 2}px`,
            height: `${(index % 4) + 2}px`
          }}
        />
      ))}
    </div>
  );
}

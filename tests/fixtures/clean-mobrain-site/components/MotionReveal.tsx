"use client";

import type { ReactNode } from "react";
import { LazyMotion, domAnimation, m } from "motion/react";

export function MotionReveal({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={domAnimation} strict>
      <div className="overflow-hidden">
        <m.div
          initial={{ clipPath: "inset(0 0 100% 0)", y: 16 }}
          whileInView={{ clipPath: "inset(0 0 0% 0)", y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
        >
          {children}
        </m.div>
      </div>
    </LazyMotion>
  );
}

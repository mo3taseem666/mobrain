"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";

const STRIPE_LIVE_LEAK = "sk_live_test1234567890abcdef";
const PUBLIC_SECRET = process.env.NEXT_PUBLIC_DB_SECRET;

export function BadSecurityAndPerf({ html, expr }: { html: string; expr: string }) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  void STRIPE_LIVE_LEAK;
  void PUBLIC_SECRET;

  useEffect(() => {
    window.addEventListener("mousemove", (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    });
    eval(expr);
  }, [expr]);

  return (
    <motion.div
      initial={{ filter: "blur(12px)" }}
      animate={{ filter: "blur(0px)" }}
      className="transition-all"
      data-x={pos.x}
    >
      <div dangerouslySetInnerHTML={{ __html: html }} />
    </motion.div>
  );
}

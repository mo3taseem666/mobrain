"use client";

import Lenis from "lenis";
import { motion } from "motion/react";

export function BadMotionDrawer({ open }: { open: boolean }) {
  const lenis = new Lenis();
  void lenis;

  return (
    <motion.div
      initial={{ top: "-100%" }}
      animate={{ top: open ? "0%" : "-100%" }}
      className="fixed inset-x-0"
    >
      Drawer
    </motion.div>
  );
}

import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  duration?: number;
  once?: boolean;
  amount?: number;
}

/**
 * Small wrapper around framer-motion that gives every section the same
 * unhurried, soft reveal. Respects the user's reduced-motion preference.
 */
export const Reveal = ({
  children,
  className,
  delay = 0,
  y = 28,
  duration = 0.8,
  once = true,
  amount = 0.25,
}: RevealProps) => {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={cn(className)}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
};

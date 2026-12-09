import { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  className?: string;
}

const ease = [0.22, 1, 0.36, 1] as const;

export const SectionHeading = ({
  index,
  label,
  title,
  description,
  className,
}: SectionHeadingProps) => {
  const reduce = useReducedMotion();

  return (
    <div className={cn("", className)}>
      <Reveal>
        <div className="flex items-center gap-4">
          <motion.span
            initial={reduce ? false : { opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.6, ease }}
            className="eyebrow text-primary"
          >
            {index}
          </motion.span>
          <motion.span
            initial={reduce ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 1.1, delay: 0.1, ease }}
            className="h-px flex-1 origin-left bg-line/80"
          />
          <motion.span
            initial={reduce ? false : { opacity: 0, x: 10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ duration: 0.6, delay: 0.15, ease }}
            className="eyebrow"
          >
            {label}
          </motion.span>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-6 md:grid-cols-12 md:items-end md:gap-10">
        <motion.div
          className="md:col-span-8"
          variants={{
            hidden: {},
            show: { transition: { staggerChildren: 0.06 } },
          }}
          initial={reduce ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
        >
          <motion.h2
            variants={{
              hidden: { y: 26, clipPath: "inset(-6% -6% 100% -6%)" },
              show: {
                y: 0,
                clipPath: "inset(-6% -6% -22% -6%)",
                transition: { duration: 1, ease },
              },
            }}
            className="display-title text-balance text-[clamp(2.75rem,6vw,5.25rem)]"
          >
            {title}
          </motion.h2>
        </motion.div>

        {description ? (
          <Reveal delay={0.14} className="md:col-span-4">
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground md:ml-auto md:text-right">
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>
    </div>
  );
};

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

const STORAGE_KEY = "shovidhyan-intro";
type Phase = "idle" | "running" | "leaving" | "done";

/**
 * A short opening curtain shown once per session. It buys the fonts a moment
 * to arrive and gives the page an intentional first beat. The overlay is
 * removed on a timer rather than an animation callback so it can never trap
 * the page in a throttled or hidden tab.
 */
export const Preloader = () => {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<Phase>(() => {
    if (typeof window === "undefined") return "done";
    try {
      return sessionStorage.getItem(STORAGE_KEY) === "1" ? "done" : "idle";
    } catch {
      return "idle";
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (phase !== "idle") return;
    if (reduce) {
      setPhase("done");
      return;
    }
    setPhase("running");
  }, [phase, reduce]);

  useEffect(() => {
    if (phase !== "running") return;

    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1150);
      setProgress(Math.round((1 - Math.pow(1 - t, 2.4)) * 100));
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setPhase("leaving");
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [phase]);

  useEffect(() => {
    if (phase !== "leaving") return;

    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore storage failures */
    }

    const timer = window.setTimeout(() => setPhase("done"), 950);
    return () => window.clearTimeout(timer);
  }, [phase]);

  useEffect(() => {
    if (phase !== "running" && phase !== "leaving") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  if (phase === "done") return null;

  return (
    <motion.div
      aria-hidden
      initial={false}
      animate={{ clipPath: phase === "leaving" ? "inset(0 0 100% 0)" : "inset(0 0 0% 0)" }}
      transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      className="fixed inset-0 z-[200] overflow-hidden bg-background text-foreground"
    >
      <div className="noise-layer pointer-events-none absolute inset-0 opacity-[0.05]" />
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.18] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_50%,black,transparent)]" />

      <div className="container-x relative flex h-full flex-col justify-between py-8 sm:py-10">
        <div className="flex items-center justify-between">
          <span className="eyebrow text-primary">Shovidhyan D</span>
          <span className="eyebrow hidden sm:block">Portfolio — 2026</span>
        </div>

        <div className="max-w-4xl">
          <motion.p
            initial={{ y: 34, clipPath: "inset(-8% -8% 100% -8%)" }}
            animate={{ y: 0, clipPath: "inset(-8% -8% -28% -8%)" }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1], delay: 0.08 }}
            className="display-title text-[clamp(2.9rem,9vw,7rem)]"
          >
            Shovidhyan <span className="italic text-primary">Devaraj.</span>
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.38 }}
            className="mt-4 font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground"
          >
            Full-stack developer — Coimbatore, India
          </motion.p>
        </div>

        <div className="flex items-end justify-between gap-6">
          <div className="min-w-0 flex-1">
            <div className="h-px w-full overflow-hidden bg-line">
              <motion.div
                style={{ scaleX: progress / 100 }}
                className="h-full origin-left bg-primary"
              />
            </div>
            <div className="mt-3 flex items-center justify-between">
              <span className="eyebrow">Assembling the pieces</span>
              <span className="eyebrow sm:hidden">{progress}%</span>
            </div>
          </div>
          <span className="hidden font-display text-6xl leading-none tabular-nums text-primary sm:block">
            {String(progress).padStart(3, "0")}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

import { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * A precise dot with a lagging outline ring. Grows over interactive elements
 * and can show a small label via data-cursor-label. Desktop pointers only.
 */
export const CursorFollower = () => {
  const reduce = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [label, setLabel] = useState("");
  const [pressed, setPressed] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const ringX = useSpring(x, { stiffness: 380, damping: 32, mass: 0.28 });
  const ringY = useSpring(y, { stiffness: 380, damping: 32, mass: 0.28 });

  useEffect(() => {
    if (reduce) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    setEnabled(true);
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
    };

    const onOver = (event: PointerEvent) => {
      const target = (event.target as Element | null)?.closest(
        "[data-cursor], a, button, [role='button'], summary, label",
      );
      setHovering(Boolean(target));
      setLabel(target?.getAttribute("data-cursor-label") ?? "");
    };

    const onLeave = () => setVisible(false);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.classList.remove("has-custom-cursor");
    };
  }, [reduce, x, y]);

  if (!enabled) return null;

  const ringSize = label ? 74 : hovering ? 54 : 34;

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[95] hidden [@media(pointer:fine)]:block"
    >
      <motion.div style={{ x: ringX, y: ringY }} className="absolute left-0 top-0">
        <motion.div
          animate={{
            width: ringSize,
            height: ringSize,
            opacity: visible ? 1 : 0,
            scale: pressed ? 0.82 : 1,
            backgroundColor: label ? "hsl(var(--primary))" : "hsl(var(--primary) / 0)",
            borderColor: label
              ? "hsl(var(--primary) / 0)"
              : hovering
                ? "hsl(var(--primary) / 0.75)"
                : "hsl(var(--foreground) / 0.3)",
          }}
          transition={{ type: "spring", stiffness: 320, damping: 26, mass: 0.5 }}
          className="grid -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border"
        >
          {label ? (
            <motion.span
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              className="whitespace-nowrap px-2 text-center font-mono text-[8px] uppercase tracking-[0.18em] text-primary-foreground"
            >
              {label}
            </motion.span>
          ) : null}
        </motion.div>
      </motion.div>

      <motion.div style={{ x, y }} className="absolute left-0 top-0">
        <div
          className={cn(
            "h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary transition-opacity duration-200",
            visible && !label ? "opacity-100" : "opacity-0",
          )}
        />
      </motion.div>
    </div>
  );
};

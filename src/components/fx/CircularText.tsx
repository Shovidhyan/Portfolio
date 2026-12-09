import { useId } from "react";
import { cn } from "@/lib/utils";

interface CircularTextProps {
  text: string;
  className?: string;
}

/** Rotating type ring — a small, hand-made-feeling detail. */
export const CircularText = ({ text, className }: CircularTextProps) => {
  const rawId = useId();
  const pathId = `circle-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <div className={cn("relative grid place-items-center", className)} aria-hidden="true">
      <svg viewBox="0 0 120 120" className="h-full w-full animate-spin-slow overflow-visible">
        <defs>
          <path
            id={pathId}
            d="M 60,60 m -45,0 a 45,45 0 1,1 90,0 a 45,45 0 1,1 -90,0"
            fill="none"
          />
        </defs>
        <text
          className="fill-current font-mono text-[8px] uppercase"
          style={{ letterSpacing: "0.3em" }}
        >
          <textPath href={`#${pathId}`} startOffset="0%">
            {text}
          </textPath>
        </text>
      </svg>
      <span className="absolute h-1.5 w-1.5 rounded-full bg-current" />
    </div>
  );
};

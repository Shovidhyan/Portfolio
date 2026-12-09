import { cn } from "@/lib/utils";

interface MarqueeProps {
  items: string[];
  reverse?: boolean;
  className?: string;
  itemClassName?: string;
}

export const Marquee = ({ items, reverse, className, itemClassName }: MarqueeProps) => (
  <div className={cn("pause-on-hover marquee-mask relative overflow-hidden", className)}>
    <div
      className={cn(
        "marquee-track flex w-max will-change-transform",
        reverse ? "animate-marquee-reverse" : "animate-marquee",
      )}
    >
      {[0, 1].map((copy) => (
        <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
          {items.map((item, index) => (
            <div key={`${copy}-${index}`} className="flex items-center">
              <span className={cn("whitespace-nowrap px-5 sm:px-7", itemClassName)}>{item}</span>
              <span className="text-primary/80">✦</span>
            </div>
          ))}
        </div>
      ))}
    </div>
  </div>
);

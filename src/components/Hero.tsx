import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight, Mail, MapPin, Sparkles } from "lucide-react";
import portrait from "./ui/assets/portrait.jpg";
import { AnimatedCounter } from "./fx/AnimatedCounter";
import { CircularText } from "./fx/CircularText";
import { Marquee } from "./fx/Marquee";
import { Magnetic } from "./fx/Magnetic";
import { TiltCard } from "./fx/TiltCard";

const roles = [
  "Full-stack developer",
  "MERN specialist",
  "Python tinkerer",
  "AI enthusiast",
  "Design-minded engineer",
];

const stats = [
  { value: 10, suffix: "+", label: "Projects shipped" },
  { value: 8, suffix: "", label: "Services offered" },
  { value: 1, suffix: "+", label: "Years building" },
];

const lineVariants = {
  hidden: { y: 48, clipPath: "inset(-6% -6% 100% -6%)" },
  show: {
    y: 0,
    clipPath: "inset(-6% -6% -22% -6%)",
    transition: { duration: 0.95, ease: [0.22, 1, 0.36, 1] },
  },
};

const Hero = () => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [typed, setTyped] = useState("");
  const [deleting, setDeleting] = useState(false);

  const reduce = useReducedMotion();

  // On the very first visit the intro curtain is still lifting, so hold the
  // hero choreography back until there is something to see it against.
  const introDelay = reduce
    ? 0
    : (() => {
        try {
          return sessionStorage.getItem("shovidhyan-intro") === "1" ? 0 : 1;
        } catch {
          return 0;
        }
      })();

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 64]);
  const glowY = useTransform(scrollYProgress, [0, 1], [0, -90]);

  useEffect(() => {
    const role = roles[roleIndex];

    if (!deleting && typed === role) {
      const pause = window.setTimeout(() => setDeleting(true), 1900);
      return () => window.clearTimeout(pause);
    }

    if (deleting && typed === "") {
      setDeleting(false);
      setRoleIndex((index) => (index + 1) % roles.length);
      return;
    }

    const timer = window.setTimeout(
      () => {
        setTyped(deleting ? role.slice(0, typed.length - 1) : role.slice(0, typed.length + 1));
      },
      deleting ? 35 : 72,
    );

    return () => window.clearTimeout(timer);
  }, [typed, deleting, roleIndex]);

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative isolate overflow-hidden pt-28 sm:pt-32 lg:pt-36"
    >
      {/* Architectural backdrop */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-grid opacity-[0.32] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_38%,black_20%,transparent_100%)]" />
        <motion.div
          style={{ y: reduce ? 0 : glowY }}
          className="absolute -right-32 -top-32 h-[560px] w-[560px] rounded-full bg-primary/[0.09] blur-[130px]"
        />
        <div className="absolute -left-40 bottom-0 h-[460px] w-[460px] rounded-full bg-accent/[0.08] blur-[120px]" />
        <div className="absolute inset-y-0 left-5 right-5 hidden border-x border-line/40 sm:left-8 sm:right-8 lg:left-12 lg:right-12 xl:block" />
      </div>

      <div className="container-x">
        <div className="grid items-center gap-16 pb-16 pt-6 lg:grid-cols-12 lg:gap-10 lg:pb-20 lg:pt-10">
          {/* Copy */}
          <div className="lg:col-span-7">
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 + introDelay }}
              className="inline-flex items-center gap-2.5 rounded-full border border-line/80 bg-card/40 px-3.5 py-1.5 backdrop-blur"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
                Available for work
              </span>
              <span className="h-3 w-px bg-line" />
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground">
                2026
              </span>
            </motion.div>

            <motion.h1
              initial={reduce ? false : "hidden"}
              animate="show"
              variants={{ show: { transition: { staggerChildren: 0.09, delayChildren: 0.12 + introDelay } } }}
              className="display-title mt-6 text-[clamp(3.8rem,10vw,8.4rem)]"
            >
              <span className="block">
                <motion.span variants={lineVariants} className="block">
                  Shovidhyan
                </motion.span>
              </span>
              <span className="block">
                <motion.span variants={lineVariants} className="block text-primary">
                  <span className="italic">Devaraj</span>
                  <span className="text-foreground">.</span>
                </motion.span>
              </span>
            </motion.h1>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.45 + introDelay }}
              className="mt-7 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground sm:text-[11px]"
            >
              <span className="h-px w-8 bg-primary" />
              <span className="text-foreground">
                {typed}
                <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-[2px] animate-pulse bg-primary" />
              </span>
            </motion.div>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.55 + introDelay }}
              className="mt-6 max-w-xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              I build fast, accessible and quietly beautiful products — from MERN web apps to
              AI-powered tools. Currently turning good ideas into interfaces people enjoy using.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.65 + introDelay }}
              className="mt-9 flex flex-wrap items-center gap-3"
            >
              <Magnetic>
                <a
                  href="#projects"
                  data-cursor
                  data-cursor-label="View work"
                  className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-primary px-6 py-3.5 text-sm font-semibold text-primary-foreground transition-colors duration-300 hover:bg-primary/90"
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                  />
                  <span className="relative">Explore my work</span>
                  <span className="relative grid h-6 w-6 place-items-center rounded-full bg-primary-foreground/15 transition-transform duration-300 group-hover:rotate-45">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </a>
              </Magnetic>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-medium text-foreground transition-colors duration-300 hover:border-primary/60 hover:text-primary"
              >
                <Mail className="h-4 w-4" />
                Say hello
              </a>
            </motion.div>

            <motion.div
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.85 + introDelay }}
              className="mt-12 grid max-w-lg grid-cols-3 border-t border-line pt-6"
            >
              {stats.map((stat, index) => (
                <div key={stat.label} className={index > 0 ? "border-l border-line pl-4 sm:pl-6" : "pr-4"}>
                  <div className="font-display text-3xl leading-none sm:text-4xl">
                    <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-2 max-w-[9rem] font-mono text-[9px] uppercase leading-relaxed tracking-[0.16em] text-muted-foreground">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Portrait */}
          <motion.div
            style={{ y: reduce ? 0 : portraitY }}
            initial={reduce ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative mx-auto w-full max-w-[420px] lg:col-span-5 lg:mr-0 lg:max-w-[460px]"
          >
            <div aria-hidden className="absolute -inset-3 rotate-[3.5deg] rounded-[2.7rem] border border-line/80" />
            <div aria-hidden className="absolute -inset-3 -rotate-[2deg] rounded-[2.7rem] border border-primary/25" />

            <TiltCard max={4} className="relative">
              <div className="relative overflow-hidden rounded-[2.3rem] border border-line bg-card">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={portrait}
                    alt="Portrait of Shovidhyan Devaraj"
                    className="h-full w-full scale-[1.02] object-cover object-[center_25%] grayscale-[35%] transition-all duration-700 ease-out hover:scale-105 hover:grayscale-0"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-transparent" />

                  <div className="absolute inset-x-4 top-4 flex items-center justify-between">
                    <span className="rounded-full border border-white/15 bg-black/25 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-md">
                      Portrait / 01
                    </span>
                    <span className="flex items-center gap-1.5 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-white/80 backdrop-blur-md">
                      <MapPin className="h-3 w-3" />
                      CBE, IN
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="font-display text-2xl text-white sm:text-3xl">Shovidhyan D.</p>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.22em] text-white/60">
                      Engineering × design
                    </p>
                  </div>
                </div>
              </div>
            </TiltCard>

            <div className="absolute -right-7 -top-8 grid h-24 w-24 place-items-center rounded-full border border-line bg-background/75 p-2 text-primary shadow-xl backdrop-blur-md sm:-right-10 sm:h-28 sm:w-28">
              <CircularText
                text="OPEN TO WORK · LET'S BUILD SOMETHING · "
                className="h-full w-full"
              />
            </div>

            <motion.div
              animate={reduce ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -bottom-6 -left-4 hidden rounded-2xl border border-line bg-background/85 px-4 py-3 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.65)] backdrop-blur-xl sm:block"
            >
              <div className="flex items-center gap-3">
                <div className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 text-primary">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-display text-lg leading-none">Design-led</p>
                  <p className="mt-1 font-mono text-[8px] uppercase tracking-[0.2em] text-muted-foreground">
                    development
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        <div className="flex items-center gap-3 pb-12 font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground lg:pb-16">
          <span className="relative flex h-8 w-5 items-start justify-center rounded-full border border-line">
            <span className="mt-1.5 h-1.5 w-1.5 animate-scroll-dot rounded-full bg-primary" />
          </span>
          Scroll to explore
        </div>
      </div>

      <div className="border-y border-line/80 py-4">
        <Marquee
          items={[
            "Full-stack development",
            "MERN stack",
            "Python & AI",
            "Product design",
            "Android",
            "Creative coding",
          ]}
          itemClassName="font-display text-xl text-muted-foreground sm:text-2xl"
        />
      </div>
    </section>
  );
};

export default Hero;

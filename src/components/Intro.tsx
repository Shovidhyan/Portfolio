import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./fx/Reveal";

const principles = [
  {
    number: "01",
    title: "Clarity first",
    body: "If a screen needs a manual, it needs another pass. The best interface is the one nobody has to think about.",
  },
  {
    number: "02",
    title: "Design is part of the build",
    body: "Not decoration added at the end — spacing, motion and wording are engineering decisions too.",
  },
  {
    number: "03",
    title: "Ship, then refine",
    body: "Real feedback is worth more than perfect guesses. Build something honest, then make it better in public.",
  },
];

const quote = [
  "I",
  "build",
  "software",
  "the",
  "way",
  "I'd",
  "want",
  "it",
  "built",
  "for",
  "me",
  "—",
  { text: "clear,", accent: true },
  "fast",
  "and",
  "quietly",
  "thoughtful.",
];

const Intro = () => {
  const reduce = useReducedMotion();

  return (
    <section aria-label="A little about me" className="border-y border-line/70 bg-card/25">
      <div className="container-x py-16 md:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-3">
            <Reveal>
              <div className="flex items-center gap-3">
                <span className="h-px w-8 bg-primary" />
                <span className="eyebrow">A little about me</span>
              </div>
              <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                Coimbatore, India
                <br />
                Available worldwide
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-9">
            <motion.blockquote
              initial={reduce ? false : "hidden"}
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
              variants={{ show: { transition: { staggerChildren: 0.035 } } }}
              className="display-title max-w-4xl text-balance text-[clamp(1.9rem,3.6vw,3.6rem)] leading-[1.06]"
            >
              {quote.map((word, index) => {
                const label = typeof word === "string" ? word : word.text;
                const accent = typeof word !== "string" && word.accent;

                return (
                  <span key={`${label}-${index}`}>
                    <motion.span
                      variants={{
                        hidden: { y: 30, clipPath: "inset(-8% -8% 100% -8%)" },
                        show: {
                          y: 0,
                          clipPath: "inset(-8% -8% -32% -8%)",
                          transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                        },
                      }}
                      className={`inline-block ${accent ? "italic text-primary" : ""}`}
                    >
                      {label}
                    </motion.span>{" "}
                  </span>
                );
              })}
            </motion.blockquote>

            <Reveal delay={0.12}>
              <p className="mt-6 max-w-2xl text-sm leading-relaxed text-muted-foreground">
                Most of my work starts with a messy idea and a blank page. My job is to ask the
                right questions, remove what doesn&apos;t matter, then build the part that does. I
                like small teams, honest feedback and the moment a product finally clicks.
              </p>
            </Reveal>

            <div className="mt-10 grid gap-8 border-t border-line pt-8 sm:grid-cols-3">
              {principles.map((principle, index) => (
                <Reveal key={principle.number} delay={index * 0.07}>
                  <p className="font-mono text-[10px] text-primary">{principle.number}</p>
                  <h3 className="mt-2 font-display text-xl">{principle.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                    {principle.body}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Intro;

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./fx/Reveal";

const skills = [
  {
    name: "React",
    category: "Frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    description:
      "Comfortable architecting component systems, state flows and interfaces that stay fast as they grow.",
  },
  {
    name: "Node.js",
    category: "Backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg",
    description:
      "Building REST APIs, authentication flows and event-driven services that hold up in production.",
  },
  {
    name: "Python",
    category: "Backend / AI",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
    description:
      "Scripting, automation, data processing and the occasional machine-learning experiment.",
  },
  {
    name: "MongoDB",
    category: "Database",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg",
    description:
      "Modelling flexible data for MERN products, with attention to queries, indexes and sane schemas.",
  },
  {
    name: "React Native",
    category: "Mobile",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg",
    description:
      "Shipping cross-platform mobile experiences with native-feeling navigation and motion.",
  },
  {
    name: "PHP",
    category: "Backend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg",
    description:
      "Server-side scripting and backend business logic for content-driven and legacy web projects.",
  },
  {
    name: "C#",
    category: "Desktop",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg",
    description:
      "Object-oriented programming and .NET fundamentals for reliable desktop applications.",
  },
  {
    name: "Git & GitHub",
    category: "Tooling",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg",
    description:
      "Branching strategies, code review and CI workflows that keep collaboration calm and traceable.",
  },
  {
    name: "Tailwind CSS",
    category: "Frontend",
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg",
    description:
      "Design systems built directly in the markup — consistent spacing, type and colour at speed.",
  },
  {
    name: "Canva",
    category: "Design",
    icon: "https://freepnglogo.com/images/all_img/1691829400logo-canva-png.png",
    description:
      "Quick, sharp visual assets for brands, social and product storytelling when a designer is needed.",
  },
];

const Skills = () => {
  const reduce = useReducedMotion();

  return (
    <section id="skills" className="section-pad relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-1/3 h-[380px] w-[380px] rounded-full bg-primary/[0.05] blur-[130px]" />
      </div>

      <div className="container-x">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Sticky intro */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="eyebrow text-primary">02</span>
                  <span className="h-px w-10 bg-line" />
                  <span className="eyebrow">Toolkit</span>
                </div>

                <motion.div
                  initial={reduce ? false : "hidden"}
                  whileInView="show"
                  viewport={{ once: true, amount: 0.4 }}
                >
                  <motion.h2
                    variants={{
                      hidden: { y: 26, clipPath: "inset(-6% -6% 100% -6%)" },
                      show: {
                        y: 0,
                        clipPath: "inset(-6% -6% -22% -6%)",
                        transition: { duration: 1, ease: [0.22, 1, 0.36, 1], delay: 0.06 },
                      },
                    }}
                    className="display-title mt-6 text-[clamp(2.85rem,5vw,4.6rem)]"
                  >
                    Tools I
                    <br />
                    <span className="italic text-primary">think in.</span>
                  </motion.h2>
                </motion.div>

                <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
                  A blend of engineering fundamentals and a designer&apos;s eye — chosen for what
                  they let me build, not what looks good on a résumé.
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-8 space-y-5">
                <div className="flex flex-wrap gap-2">
                  {["Frontend", "Backend", "Mobile", "AI", "Design"].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-line px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="rounded-2xl border border-line bg-card/50 p-5">
                  <p className="eyebrow">Currently learning</p>
                  <p className="mt-2 font-display text-xl">Next.js · AWS · Three.js</p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Always one experiment ahead of comfort.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Interactive list */}
          <div className="lg:col-span-8">
            <div className="border-t border-line">
              {skills.map((skill, index) => (
                <Reveal key={skill.name} delay={Math.min(index * 0.035, 0.22)} amount={0.4}>
                  <div className="group relative isolate border-b border-line before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-primary/[0.04] before:transition-transform before:duration-500 before:ease-out hover:before:scale-x-100">
                    <div className="flex items-center gap-4 py-5 sm:gap-6">
                      <span className="w-6 shrink-0 font-mono text-[10px] text-muted-foreground transition-colors duration-300 group-hover:text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-line bg-[#f4efe6] p-2.5 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                        <img
                          src={skill.icon}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-2xl leading-none sm:text-3xl">
                          {skill.name}
                        </h3>
                        <p className="mt-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                          {skill.category}
                        </p>
                      </div>

                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground opacity-40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary group-hover:opacity-100" />
                    </div>

                    <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-out md:grid-rows-[0fr] md:group-hover:grid-rows-[1fr]">
                      <div className="overflow-hidden">
                        <p className="max-w-xl pb-5 pl-10 pr-6 text-sm leading-relaxed text-muted-foreground sm:pl-[4.75rem]">
                          {skill.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <p className="mt-4 hidden text-right font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground md:block">
              Hover a row to peek — 10 tools
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;

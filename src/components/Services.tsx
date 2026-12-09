import {
  ArrowUpRight,
  Code2,
  Cpu,
  Database,
  Monitor,
  Palette,
  Smartphone,
  Sparkles,
  Video,
} from "lucide-react";
import image1 from "./ui/assets/studio.jpg";
import { SectionHeading } from "./fx/SectionHeading";
import { Reveal } from "./fx/Reveal";
import { SpotlightCard } from "./fx/SpotlightCard";
import { TiltCard } from "./fx/TiltCard";

const services = [
  {
    icon: Code2,
    title: "Full-Stack Development",
    tag: "Web products",
    description:
      "End-to-end web apps with MERN, Python and AI — built around real user needs, not just feature lists.",
  },
  {
    icon: Smartphone,
    title: "Android Development",
    tag: "Mobile",
    description:
      "High-performance mobile apps with intuitive interfaces and smooth, native-feeling interactions.",
  },
  {
    icon: Monitor,
    title: "Desktop Applications",
    tag: "Cross-platform",
    description:
      "Robust desktop software designed for efficiency, offline processing and dependable daily use.",
  },
  {
    icon: Database,
    title: "Python Development",
    tag: "Backend / automation",
    description:
      "Backend systems, automation scripts and data pipelines that quietly remove repetitive work.",
  },
  {
    icon: Cpu,
    title: "AI Development",
    tag: "Intelligence",
    description:
      "Practical AI features that automate, analyse and enhance experiences — with humans still in charge.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    tag: "Brand & UI",
    description:
      "Visual identities, UI elements and brand assets that make a product feel considered from day one.",
  },
  {
    icon: Video,
    title: "Content Creation",
    tag: "Storytelling",
    description:
      "Technical content that makes complex ideas feel simple, useful and worth sharing.",
  },
  {
    icon: Sparkles,
    title: "Innovation & More",
    tag: "Experiments",
    description:
      "Prototypes, weird ideas and new technologies — the space where the next good thing usually starts.",
  },
];

const Services = () => {
  return (
    <section id="services" className="section-pad relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-0 top-24 h-[440px] w-[440px] rounded-full bg-accent/[0.06] blur-[140px]" />
        <div className="absolute bottom-0 right-0 h-[380px] w-[380px] rounded-full bg-primary/[0.06] blur-[130px]" />
      </div>

      <div className="container-x">
        <SectionHeading
          index="03"
          label="Services"
          title={
            <>
              What I can <span className="italic text-primary">build</span> for you.
            </>
          }
          description={
            <>
              A full-stack skill set with a designer&apos;s sensibility. Pick one piece, or bring
              me the whole problem.
            </>
          }
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-[2rem] border border-line bg-line md:grid-cols-2 xl:grid-cols-3">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.title} className="bg-background" delay={(index % 3) * 0.05}>
                <SpotlightCard className="group h-full bg-background p-7 transition-colors duration-500 hover:bg-card sm:p-8">
                  <div className="flex items-start justify-between">
                    <div className="grid h-11 w-11 place-items-center rounded-full border border-line text-foreground transition-colors duration-500 group-hover:border-primary/40 group-hover:text-primary">
                      <Icon className="h-5 w-5" strokeWidth={1.5} />
                    </div>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>

                  <h3 className="mt-8 font-display text-2xl leading-tight sm:text-[1.75rem]">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {service.description}
                  </p>

                  <div className="mt-6 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground transition-colors duration-300 group-hover:text-primary">
                    <span className="h-px w-6 bg-current transition-all duration-500 group-hover:w-10" />
                    {service.tag}
                    <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-0 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" />
                  </div>
                </SpotlightCard>
              </Reveal>
            );
          })}
        </div>

        {/* Human note */}
        <Reveal className="mt-16 lg:mt-20" y={36}>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card/40">
            <div className="grid md:grid-cols-2">
              <TiltCard max={3} className="relative h-full">
                <div className="relative h-full min-h-[280px] overflow-hidden md:min-h-[420px]">
                  <img
                    src={image1}
                    alt="Shovidhyan at work"
                    loading="lazy"
                    className="absolute inset-0 h-full w-full scale-105 object-cover object-center grayscale-[25%]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent md:bg-gradient-to-r" />
                  <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/25 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.18em] text-white/80 backdrop-blur-md">
                    In the wild / 01
                  </span>
                </div>
              </TiltCard>

              <div className="flex flex-col justify-center p-8 sm:p-12">
                <p className="eyebrow text-primary">Behind the screen</p>
                <blockquote className="mt-5 font-display text-3xl leading-[1.08] text-balance sm:text-4xl">
                  “I don&apos;t just write code — I care about how the whole thing{" "}
                  <span className="italic text-primary">feels</span>.”
                </blockquote>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
                  Good software is equal parts engineering and empathy. I sweat the small things:
                  the loading state, the empty state, the sentence that explains what just happened.
                </p>
                <div className="mt-8 flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-primary/10 text-primary">
                    <Sparkles className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold">Shovidhyan D.</p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                      Full-stack developer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Services;

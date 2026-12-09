import { useState } from "react";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";
import { cn } from "@/lib/utils";
import { SectionHeading } from "./fx/SectionHeading";
import { Reveal } from "./fx/Reveal";
import { TiltCard } from "./fx/TiltCard";

import image2 from "./ui/assets/image2.png";
import image3 from "./ui/assets/image2.png";
import Pic4 from "./ui/assets/business-reputation.jpg";
import Pic5 from "./ui/assets/omega-care.jpg";

interface Project {
  title: string;
  description: string;
  image: string;
  live?: string;
  github?: string;
  tags: string[];
  category: string;
}

const projects: Project[] = [
  {
    title: "Kaimas Shopping",
    description:
      "An e-commerce platform built to deliver a seamless online shopping experience with a modern, unfussy interface.",
    image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=1200&h=900&fit=crop",
    live: "https://kaimasshopping.com/",
    tags: ["E-Commerce", "Web", "Live"],
    category: "Commerce",
  },
  {
    title: "Rockfour Energy",
    description:
      "A professional web presence for the energy sector, balancing corporate credibility with a clear service story.",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=1200&h=900&fit=crop",
    live: "https://rockfourenergy.com/",
    tags: ["Energy", "Corporate", "Modern UI"],
    category: "Corporate",
  },
  {
    title: "Sign to Speech",
    description:
      "An accessibility tool that converts sign-language gestures into natural speech using machine learning.",
    image: image3,
    github: "https://github.com/Shovidhyan/Sign-to-Speech",
    live: "https://shovidhyan.github.io/Sign-to-Speech/",
    tags: ["TypeScript", "AI/ML", "Accessibility"],
    category: "Assistive tech",
  },
  {
    title: "Task Master",
    description:
      "A productivity app for managing tasks and projects, built around a clean flow and a calm interface.",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=1200&h=900&fit=crop",
    github: "https://github.com/Shovidhyan/Task-Master",
    live: "https://shovidhyan.github.io/Task-Master/",
    tags: ["TypeScript", "React", "Productivity"],
    category: "Productivity",
  },
  {
    title: "Text to Speech",
    description:
      "A tiny web tool that turns written text into natural-sounding speech using the browser's speech APIs.",
    image: image2,
    github: "https://github.com/Shovidhyan/Text-to-Speech",
    live: "https://shovidhyan.github.io/Text-to-Speech/",
    tags: ["JavaScript", "Web Speech API", "Audio"],
    category: "Utility",
  },
  {
    title: "Business Reputation Analyzer",
    description:
      "An AI-powered analytics tool that reads sentiment and surfaces a clear reputation score for a business.",
    image: Pic4,
    live: "https://huggingface.co/spaces/shovidhyan/Business_Reputation_Insights_Analyzer",
    tags: ["AI/ML", "NLP", "HuggingFace"],
    category: "AI / NLP",
  },
  {
    title: "Omega Care Coimbatore",
    description:
      "A complete home-nursing website with location maps, enquiry forms and responsive service sections.",
    image: Pic5,
    github: "https://github.com/Shovidhyan/omega-care-coimbatore",
    live: "https://shovidhyan.github.io/omega-care-coimbatore/",
    tags: ["React", "Healthcare", "UI/UX"],
    category: "Healthcare",
  },
];

const Projects = () => {
  const [active, setActive] = useState(0);
  const activeProject = projects[active];

  return (
    <section id="projects" className="section-pad relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute right-0 top-1/4 h-[500px] w-[500px] rounded-full bg-primary/[0.05] blur-[150px]" />
      </div>

      <div className="container-x">
        <SectionHeading
          index="04"
          label="Selected work"
          title={
            <>
              Things I&apos;ve <span className="italic text-primary">shipped.</span>
            </>
          }
          description={
            <>
              Seven projects — live products, experiments and useful little tools. Hover the index
              to preview, click to visit.
            </>
          }
        />

        {/* Desktop: interactive index + preview */}
        <div className="mt-14 hidden gap-16 lg:grid lg:grid-cols-[0.95fr_1.05fr]">
          <div>
            <div className="flex items-center justify-between border-b border-line pb-4">
              <span className="eyebrow">Index</span>
              <span className="eyebrow">07 projects</span>
            </div>

            {projects.map((project, index) => {
              const href = project.live ?? project.github;
              const isActive = active === index;
              return (
                <a
                  key={project.title}
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  data-cursor
                  data-cursor-label="Open"
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  className="group relative isolate flex items-center gap-5 border-b border-line py-5 before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:bg-primary/[0.05] before:transition-transform before:duration-500 before:ease-out hover:before:scale-x-100"
                >
                  <span
                    className={cn(
                      "font-mono text-[10px] transition-colors duration-300",
                      isActive ? "text-primary" : "text-muted-foreground",
                    )}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3
                      className={cn(
                        "truncate font-display text-3xl transition-all duration-300 group-hover:translate-x-1",
                        isActive ? "text-primary" : "text-foreground group-hover:text-primary",
                      )}
                    >
                      {project.title}
                    </h3>
                    <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
                      {project.category}
                    </p>
                  </div>

                  <span
                    className={cn(
                      "hidden rounded-full border border-line px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground transition-opacity duration-300 xl:block",
                      isActive ? "opacity-100" : "opacity-0",
                    )}
                  >
                    {project.tags[0]}
                  </span>

                  <ArrowUpRight
                    className={cn(
                      "h-5 w-5 shrink-0 transition-all duration-300",
                      isActive
                        ? "-translate-y-0.5 translate-x-0.5 text-primary"
                        : "text-muted-foreground opacity-40",
                    )}
                  />
                </a>
              );
            })}

            <div className="mt-8 flex items-center justify-between">
              <a
                href="https://github.com/shovidhyan"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 text-sm font-medium transition-colors hover:text-primary"
              >
                <Github className="h-4 w-4" />
                View all on GitHub
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                Hover to preview
              </span>
            </div>
          </div>

          <div>
            <div className="sticky top-28">
              <TiltCard max={3}>
                <div className="relative overflow-hidden rounded-[1.75rem] border border-line bg-card">
                  <div className="relative aspect-[4/3]">
                    {projects.map((project, index) => (
                      <div
                        key={project.title}
                        aria-hidden={index !== active}
                        className={cn(
                          "absolute inset-0 transition-opacity duration-500 ease-out",
                          index === active ? "opacity-100" : "pointer-events-none opacity-0",
                        )}
                      >
                        <img
                          src={project.image}
                          alt={project.title}
                          loading={index < 2 ? "eager" : "lazy"}
                          className="h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

                        <div className="absolute inset-x-0 bottom-0 p-6">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tags.map((tag) => (
                              <span
                                key={tag}
                                className="rounded-full border border-white/20 bg-black/25 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-white/80 backdrop-blur-md"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                          <h3 className="mt-3 font-display text-3xl text-white">{project.title}</h3>
                          <p className="mt-1.5 line-clamp-2 max-w-md text-xs leading-relaxed text-white/65">
                            {project.description}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </TiltCard>

              <div className="mt-4 flex items-center gap-2">
                {activeProject.github ? (
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-xs font-medium transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    <Github className="h-3.5 w-3.5" />
                    Source
                  </a>
                ) : null}
                {activeProject.live ? (
                  <a
                    href={activeProject.live}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Visit live
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : null}
                <span className="ml-auto font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                  {String(active + 1).padStart(2, "0")} / 07
                </span>
              </div>

              <div className="mt-4 flex gap-1">
                {projects.map((project, index) => (
                  <span
                    key={project.title}
                    className={cn(
                      "h-px flex-1 transition-colors duration-300",
                      index === active ? "bg-primary" : "bg-line",
                    )}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile / tablet cards */}
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:hidden">
          {projects.map((project, index) => (
            <Reveal key={project.title} delay={(index % 2) * 0.05}>
              <ProjectCard project={project} index={index} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  const href = project.live ?? project.github ?? "#";

  return (
    <div className="group flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-line bg-card/50 transition-colors duration-500 hover:border-primary/40">
      <a href={href} target="_blank" rel="noreferrer" className="relative block aspect-[4/3] overflow-hidden">
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/30 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.16em] text-white/80 backdrop-blur-md">
          {String(index + 1).padStart(2, "0")}
        </span>
        <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-white/15 bg-black/30 px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-white/80 backdrop-blur-md">
          <span className="h-1 w-1 rounded-full bg-[#7fd1a5]" />
          Live
        </span>
      </a>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-line px-2.5 py-1 font-mono text-[8px] uppercase tracking-[0.14em] text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        <h3 className="mt-4 font-display text-2xl leading-tight">{project.title}</h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="mt-auto flex items-center gap-4 border-t border-line/70 pt-4">
          <a
            href={project.live ?? project.github}
            target="_blank"
            rel="noreferrer"
            className="group/link inline-flex items-center gap-1.5 text-xs font-semibold text-primary"
          >
            Live demo
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
          </a>
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <Github className="h-3.5 w-3.5" />
              Code
            </a>
          ) : null}
        </div>
      </div>
    </div>
  );
};

export default Projects;

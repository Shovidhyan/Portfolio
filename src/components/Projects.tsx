import { ExternalLink, Github, ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import image2 from "./ui/assets/image2.png"; // Kept for Text to Speech
import image3 from "./ui/assets/image2.png"; // Kept for Sign to Speech
import Pic3 from "./ui/assets/Screenshot (165).png"; // Business Reputation Image
import Pic4 from "./ui/assets/Screenshot (166).png"; // Re-mapped to Business Reputation
import Pic5 from "./ui/assets/Screenshot (167).png"; // Re-mapped to Omega Care

import { useEffect, useState, useRef } from "react";

const projects = [
  {
    title: "Kaimas Shopping",
    description:
      "An e-commerce platform built to deliver a seamless online shopping experience with modern UI elements.",
    image:
      "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=600&fit=crop",
    live: "https://kaimasshopping.com/",
    tags: ["E-Commerce", "Web Development", "Live Project"],
  },
  {
    title: "Rockfour Energy",
    description:
      "A professional web interface designed for energy sector solutions, showcasing services and corporate features.",
    image:
      "https://images.unsplash.com/photo-1466611653911-95081537e5b7?w=800&h=600&fit=crop",
    live: "https://rockfourenergy.com/",
    tags: ["Energy", "Corporate", "Modern UI"],
  },
  {
    title: "Sign to Speech",
    description:
      "An accessibility tool converting sign language gestures into natural speech using ML.",
    image: image3,
    github: "https://github.com/Shovidhyan/Sign-to-Speech",
    live: "https://shovidhyan.github.io/Sign-to-Speech/",
    tags: ["TypeScript", "AI/ML", "Accessibility"],
  },
  {
    title: "Task Master",
    description:
      "A productivity app to manage tasks and projects with clean UI and smooth workflow.",
    image:
      "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?w=800&h=600&fit=crop",
    github: "https://github.com/Shovidhyan/Task-Master",
    live: "https://shovidhyan.github.io/Task-Master/",
    tags: ["TypeScript", "React", "Productivity"],
  },
  {
    title: "Text to Speech",
    description:
      "A web tool converting text into natural-sounding speech using browser APIs.",
    image: image2,
    github: "https://github.com/Shovidhyan/Text-to-Speech",
    live: "https://shovidhyan.github.io/Text-to-Speech/",
    tags: ["JavaScript", "Web Speech API", "Audio"],
  },
  {
    title: "Business Reputation Analyzer",
    description:
      "An AI-powered analytics tool providing business sentiment insights and scoring.",
    image: Pic4,
    live: "https://huggingface.co/spaces/shovidhyan/Business_Reputation_Insights_Analyzer",
    tags: ["AI/ML", "NLP", "HuggingFace"],
  },
  {
    title: "Omega Care Coimbatore",
    description:
      "A complete home nursing service website with maps, forms, and responsive sections.",
    image: Pic5,
    github: "https://github.com/Shovidhyan/omega-care-coimbatore",
    live: "https://shovidhyan.github.io/omega-care-coimbatore/",
    tags: ["React", "Healthcare", "UI/UX"],
  },
];

const Projects = () => {
  const [activeDot, setActiveDot] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const scrollRef = useRef(null);

  const cardWidth = 380 + 32; 

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        left: activeDot * cardWidth,
        behavior: "smooth",
      });
    }
  }, [activeDot, cardWidth]);

  useEffect(() => {
    if (isHovered) return;

    const interval = setInterval(() => {
      setActiveDot((prev) => (prev + 1) % projects.length);
    }, 2500);

    return () => clearInterval(interval);
  }, [isHovered]);

  const handlePrev = () => {
    setActiveDot((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveDot((prev) => (prev + 1) % projects.length);
  };

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-5xl md:text-6xl font-bold">
            <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground">MY CREATION</p>
        </div>

        {/* DESKTOP HORIZONTAL CAROUSEL WITH ARROWS */}
        <div 
          className="hidden lg:block relative group/carousel"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-6 z-20 bg-background/80 hover:bg-primary/20 border border-primary/30 p-3 rounded-full shadow-lg backdrop-blur-sm transition-all duration-300 opacity-0 group-hover/carousel:opacity-100 group-hover/carousel:translate-x-2"
            aria-label="Previous Projects"
          >
            <ChevronLeft className="w-6 h-6 text-primary" />
          </button>

          {/* Scrollable Frame Container */}
          <div
            ref={scrollRef}
            className="overflow-x-auto whitespace-nowrap no-scrollbar py-4 scroll-smooth"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }} 
          >
            <div className="flex gap-8">
              {projects.map((project) => (
                <div key={project.title} className="inline-block w-[380px] shrink-0 whitespace-normal">
                  <ProjectCard project={project} />
                </div>
              ))}
            </div>
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 z-20 bg-background/80 hover:bg-primary/20 border border-primary/30 p-3 rounded-full shadow-lg backdrop-blur-sm transition-all duration-300 opacity-0 group-hover/carousel:opacity-100 group-hover/carousel:-translate-x-2"
            aria-label="Next Projects"
          >
            <ChevronRight className="w-6 h-6 text-primary" />
          </button>
        </div>

        {/* DOTS NAVIGATION */}
        <div className="hidden lg:flex justify-center gap-2 mt-8">
          {projects.map((_, index) => (
            <button
              key={index}
              onClick={() => setActiveDot(index)}
              className={`h-2.5 rounded-full transition-all duration-300 ${
                index === activeDot ? "bg-primary w-8" : "bg-primary/20 w-2.5 hover:bg-primary/50"
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        {/* MOBILE/TABLET FALLBACK GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:hidden mt-10">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ project }) => (
  <div className="group relative bg-card border border-primary/20 rounded-2xl overflow-hidden transition-all duration-500 hover:border-primary/50 card-hover h-full flex flex-col justify-between">
    <div>
      <div className="relative h-64 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-card via-card/50 to-transparent z-10" />
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
      </div>

      <div className="p-6 space-y-4">
        <h3 className="text-2xl font-bold text-gradient group-hover:scale-105 transition-transform inline-block">
          {project.title}
        </h3>

        <p className="text-muted-foreground leading-relaxed line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-semibold bg-primary/10 text-primary border border-primary/30 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>

    <div className="p-6 pt-0">
      <div className="flex gap-3 pt-4 border-t border-primary/10">
        {project.github && (
          <Button
            size="sm"
            variant="outline"
            className="flex-1 border-primary/50 hover:bg-primary/10 hover:border-primary transition-all"
            onClick={() => window.open(project.github, "_blank")}
          >
            <Github className="w-4 h-4 mr-2" />
            Code
          </Button>
        )}

        <Button
          size="sm"
          className="flex-1 bg-gradient-to-r from-primary to-accent hover:from-primary-glow hover:to-accent-glow transition-all"
          onClick={() => window.open(project.live, "_blank")}
        >
          <ExternalLink className="w-4 h-4 mr-2" />
          Live Demo
        </Button>
      </div>
    </div>
  </div>
);

export default Projects;
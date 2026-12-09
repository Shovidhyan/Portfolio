import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import ThemeToggle from "@/components/ThemeToggle";

const navLinks = [
  { name: "Home", href: "#home", id: "home" },
  { name: "Skills", href: "#skills", id: "skills" },
  { name: "Services", href: "#services", id: "services" },
  { name: "Work", href: "#projects", id: "projects" },
  { name: "Contact", href: "#contact", id: "contact" },
];

const socials = [
  { label: "GitHub", href: "https://github.com/shovidhyan", icon: Github },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shovidhyan-devaraj/", icon: Linkedin },
  { label: "Email", href: "mailto:shovidhyan77@gmail.com", icon: Mail },
];

const Navigation = () => {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);

      const marker = window.scrollY + window.innerHeight * 0.32;
      let current = "home";

      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= marker) current = link.id;
      }

      setActive(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const scrollToSection = (href: string) => {
    const el = document.querySelector(href);
    setOpen(false);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="container-x">
          <div
            className={cn(
              "mt-3 flex h-16 items-center justify-between gap-3 rounded-full border px-4 transition-all duration-500 sm:mt-4 sm:px-5",
              scrolled
                ? "border-line/80 bg-background/75 shadow-[0_18px_60px_-34px_rgba(0,0,0,0.7)] backdrop-blur-xl"
                : "border-transparent bg-transparent",
            )}
          >
            <a
              href="#home"
              onClick={(event) => {
                event.preventDefault();
                scrollToSection("#home");
              }}
              className="group flex min-w-0 items-center gap-3"
              aria-label="Shovidhyan — home"
            >
              <span className="grid h-9 w-9 place-items-center rounded-full bg-primary font-display text-xl leading-none text-primary-foreground transition-transform duration-500 group-hover:rotate-[12deg]">
                S.
              </span>
              <span className="min-w-0 leading-tight">
                <span className="block truncate font-display text-lg">Shovidhyan</span>
                <span className="hidden font-mono text-[9px] uppercase tracking-[0.24em] text-muted-foreground sm:block">
                  Full-stack developer
                </span>
              </span>
            </a>

            <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(event) => {
                    event.preventDefault();
                    scrollToSection(link.href);
                  }}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm transition-colors duration-300",
                    active === link.id
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {active === link.id ? (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-full bg-secondary"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  ) : null}
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <a
                href="#contact"
                onClick={(event) => {
                  event.preventDefault();
                  scrollToSection("#contact");
                }}
                className="group hidden items-center gap-2 rounded-full bg-foreground px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-background transition-colors duration-300 hover:bg-primary hover:text-primary-foreground sm:inline-flex"
              >
                Let&apos;s talk
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <button
                type="button"
                onClick={() => setOpen((value) => !value)}
                aria-label={open ? "Close menu" : "Open menu"}
                aria-expanded={open}
                className="grid h-10 w-10 place-items-center rounded-full border border-line text-foreground transition-colors hover:border-primary/60 hover:text-primary lg:hidden"
              >
                {open ? <X className="h-[18px] w-[18px]" /> : <Menu className="h-[18px] w-[18px]" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div
              className="absolute inset-0 bg-background/95 backdrop-blur-2xl"
              onClick={() => setOpen(false)}
            />

            <div className="relative flex h-full flex-col justify-between overflow-y-auto px-6 pb-10 pt-28">
              <nav className="flex-1" aria-label="Mobile">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={(event) => {
                      event.preventDefault();
                      scrollToSection(link.href);
                    }}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 12 }}
                    transition={{ delay: 0.05 + index * 0.055, duration: 0.45 }}
                    className="group flex items-center justify-between border-b border-line/70 py-4"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] text-primary">0{index + 1}</span>
                      <span className="font-display text-4xl">{link.name}</span>
                    </span>
                    <ArrowUpRight className="h-5 w-5 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
                  </motion.a>
                ))}
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.35 }}
                className="mt-10 space-y-6"
              >
                <div className="space-y-1">
                  <p className="eyebrow">Based in Coimbatore, India</p>
                  <p className="text-sm text-muted-foreground">Open to freelance & full-time work.</p>
                </div>
                <div className="flex gap-3">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      target={social.href.startsWith("http") ? "_blank" : undefined}
                      rel="noreferrer"
                      aria-label={social.label}
                      className="grid h-11 w-11 place-items-center rounded-full border border-line text-foreground transition-colors hover:border-primary/60 hover:text-primary"
                    >
                      <social.icon className="h-4 w-4" />
                    </a>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
};

export default Navigation;

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { Marquee } from "./fx/Marquee";
import { Reveal } from "./fx/Reveal";
import { Magnetic } from "./fx/Magnetic";

const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "Skills", href: "#skills" },
  { label: "Services", href: "#services" },
  { label: "Work", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

const Footer = () => {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        setTime(
          new Intl.DateTimeFormat("en-IN", {
            timeZone: "Asia/Kolkata",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }).format(new Date()),
        );
      } catch {
        setTime("");
      }
    };

    update();
    const interval = window.setInterval(update, 30_000);
    return () => window.clearInterval(interval);
  }, []);

  const backToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative overflow-hidden border-t border-line">
      <div className="border-b border-line py-7">
        <Marquee
          items={["Let's work together", "Available for freelance", "Say hello"]}
          itemClassName="font-display text-4xl text-outline sm:text-6xl"
        />
      </div>

      <div className="container-x py-10">
        <Reveal y={22}>
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <a href="#home" className="font-display text-4xl">
                Shovidhyan<span className="text-primary">.</span>
              </a>
              <p className="mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-muted-foreground">
                Full-stack developer · Coimbatore, India
              </p>
            </div>

            <nav className="flex flex-wrap gap-x-7 gap-y-3" aria-label="Footer">
              {footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="link-sweep text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="md:text-right">
              <p className="eyebrow">Local time — {time || "--:--"} IST</p>
              <Magnetic strength={0.2} className="mt-3">
                <button
                  type="button"
                  onClick={backToTop}
                  className="group inline-flex items-center gap-2 text-sm transition-colors hover:text-primary"
                >
                  Back to top
                  <span className="grid h-8 w-8 place-items-center rounded-full border border-line transition-colors group-hover:border-primary/60">
                    <ArrowUp className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
                  </span>
                </button>
              </Magnetic>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} y={18}>
          <div className="mt-10 flex flex-col gap-2 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              © {new Date().getFullYear()} Shovidhyan D. All rights reserved.
            </p>
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-muted-foreground">
              Designed &amp; built with care — and a little stubbornness.
            </p>
          </div>
        </Reveal>
      </div>
    </footer>
  );
};

export default Footer;

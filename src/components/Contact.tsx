import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, MessageCircle, Phone, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Reveal } from "./fx/Reveal";
import { Magnetic } from "./fx/Magnetic";

const contactDetails = [
  {
    icon: Phone,
    label: "Phone",
    value: "+91 93448 04104",
    href: "tel:+919344804104",
    external: false,
  },
  {
    icon: MapPin,
    label: "Based in",
    value: "Coimbatore, India",
    href: undefined,
    external: false,
  },
];

const socials = [
  { label: "GitHub", href: "https://github.com/shovidhyan", icon: Github },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/shovidhyan-devaraj/",
    icon: Linkedin,
  },
  { label: "Email", href: "mailto:shovidhyan77@gmail.com", icon: Mail },
];

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const { toast } = useToast();
  const reduce = useReducedMotion();

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const targetPhoneNumber = "919344804104";
    const textMessage = `Hello Shovidhyan,\n\n*Name:* ${formData.name}\n*Email:* ${formData.email}\n*Message:* ${formData.message}`;
    const encodedText = encodeURIComponent(textMessage);

    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      navigator.userAgent,
    );

    const whatsappUrl = isMobile
      ? `whatsapp://send?phone=${targetPhoneNumber}&text=${encodedText}`
      : `https://web.whatsapp.com/send?phone=${targetPhoneNumber}&text=${encodedText}`;

    toast({
      title: "Opening WhatsApp…",
      description: "Your message is ready — just hit send.",
    });

    setFormData({ name: "", email: "", message: "" });
    window.open(whatsappUrl, "_blank");
  };

  const fieldClass =
    "h-12 w-full rounded-xl border border-line bg-transparent px-4 text-sm text-foreground transition-colors placeholder:text-muted-foreground/55 focus:border-primary/60 focus:outline-none focus:ring-0";

  return (
    <section id="contact" className="relative overflow-hidden pb-24 pt-8 md:pb-32 md:pt-10">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card/40 sm:rounded-[2.75rem]">
          {/* Panel backdrop */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="absolute inset-0 bg-grid opacity-[0.2] [mask-image:radial-gradient(ellipse_80%_80%_at_20%_0%,black,transparent)]" />
            <div className="absolute -right-24 -top-24 h-[420px] w-[420px] rounded-full bg-primary/[0.09] blur-[120px]" />
          </div>

          <div className="relative grid gap-12 p-6 sm:p-10 lg:grid-cols-2 lg:gap-16 lg:p-16">
            {/* Left: copy */}
            <div>
              <Reveal>
                <div className="flex items-center gap-3">
                  <span className="eyebrow text-primary">05</span>
                  <span className="h-px w-10 bg-line" />
                  <span className="eyebrow">Contact</span>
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
                    className="display-title mt-6 text-[clamp(2.75rem,5vw,4.6rem)]"
                  >
                    Have an idea?
                    <br />
                    <span className="italic text-primary">Let&apos;s make it real.</span>
                  </motion.h2>
                </motion.div>

                <p className="mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
                  Open to freelance projects, full-time roles and interesting conversations. Tell
                  me what you&apos;re building — I reply fast and honestly.
                </p>
              </Reveal>

              <Reveal delay={0.1}>
                <a
                  href="mailto:shovidhyan77@gmail.com"
                  className="group mt-9 inline-flex flex-col gap-1.5"
                >
                  <span className="eyebrow">Email me</span>
                  <span className="link-sweep font-display text-2xl text-foreground transition-colors group-hover:text-primary sm:text-3xl">
                    shovidhyan77@gmail.com
                  </span>
                </a>
              </Reveal>

              <Reveal delay={0.16} className="mt-8 grid gap-3 sm:grid-cols-2">
                {contactDetails.map((detail) => {
                  const Icon = detail.icon;
                  const content = (
                    <>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-line text-muted-foreground transition-colors group-hover:border-primary/40 group-hover:text-primary">
                        <Icon className="h-4 w-4" strokeWidth={1.5} />
                      </span>
                      <span className="min-w-0">
                        <span className="block font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                          {detail.label}
                        </span>
                        <span className="mt-0.5 block truncate text-sm font-medium">
                          {detail.value}
                        </span>
                      </span>
                    </>
                  );

                  return detail.href ? (
                    <a
                      key={detail.label}
                      href={detail.href}
                      className="group flex items-center gap-3 rounded-2xl border border-line bg-background/40 p-4 transition-colors hover:border-primary/40"
                    >
                      {content}
                    </a>
                  ) : (
                    <div
                      key={detail.label}
                      className="group flex items-center gap-3 rounded-2xl border border-line bg-background/40 p-4"
                    >
                      {content}
                    </div>
                  );
                })}
              </Reveal>

              <Reveal delay={0.22} className="mt-7 flex flex-wrap items-center gap-3">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    aria-label={social.label}
                    className="grid h-10 w-10 place-items-center rounded-full border border-line text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    <social.icon className="h-4 w-4" />
                  </a>
                ))}
                <span className="h-px flex-1 bg-line" />
                <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                  <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                  Available for work
                </span>
              </Reveal>
            </div>

            {/* Right: form */}
            <Reveal delay={0.12} y={34}>
              <form
                onSubmit={handleSubmit}
                className="rounded-[1.5rem] border border-line bg-background/60 p-6 backdrop-blur sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl">Send a message</h3>
                  <span className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                    <span className="relative flex h-1.5 w-1.5">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
                    </span>
                    Online
                  </span>
                </div>

                <div className="mt-7 space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block space-y-2">
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                        Your name
                      </span>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(event) => setFormData({ ...formData, name: event.target.value })}
                        placeholder="Ada Lovelace"
                        className={fieldClass}
                      />
                    </label>

                    <label className="block space-y-2">
                      <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                        Email
                      </span>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(event) =>
                          setFormData({ ...formData, email: event.target.value })
                        }
                        placeholder="you@example.com"
                        className={fieldClass}
                      />
                    </label>
                  </div>

                  <label className="block space-y-2">
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-muted-foreground">
                      Message
                    </span>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(event) =>
                        setFormData({ ...formData, message: event.target.value })
                      }
                      placeholder="Tell me about your idea, timeline or the problem you're solving…"
                      className="w-full resize-none rounded-xl border border-line bg-transparent px-4 py-3 text-sm text-foreground transition-colors placeholder:text-muted-foreground/55 focus:border-primary/60 focus:outline-none focus:ring-0"
                    />
                  </label>

                  <Magnetic strength={0.12} className="w-full">
                    <button
                      type="submit"
                      data-cursor
                      data-cursor-label="Send"
                      className="group relative inline-flex w-full items-center justify-center gap-3 overflow-hidden rounded-full bg-primary px-6 py-4 text-sm font-semibold text-primary-foreground transition-colors duration-300 hover:bg-primary/90"
                    >
                      <span
                        aria-hidden
                        className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-out group-hover:translate-x-full"
                      />
                      <span className="relative">Send message</span>
                      <Send className="relative h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </button>
                  </Magnetic>

                  <p className="flex items-center justify-center gap-2 text-center font-mono text-[9px] uppercase tracking-[0.14em] text-muted-foreground">
                    <MessageCircle className="h-3 w-3" />
                    Opens WhatsApp with your message ready
                  </p>
                </div>
              </form>
            </Reveal>
          </div>
        </div>

        <div className="mt-10 flex items-center justify-center">
          <a
            href="mailto:shovidhyan77@gmail.com"
            className="group inline-flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-muted-foreground transition-colors hover:text-foreground"
          >
            Still scrolling? Just email me
            <span className="grid h-7 w-7 place-items-center rounded-full border border-line transition-colors group-hover:border-primary/60 group-hover:text-primary">
              <ArrowUpRight className="h-3 w-3 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;

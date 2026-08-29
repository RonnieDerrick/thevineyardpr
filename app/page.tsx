"use client";

import Image from "next/image";
import emailjs from "@emailjs/browser";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ------------------------------------------------------------------ */
/*  Small utilities                                                   */
/* ------------------------------------------------------------------ */

function useInView<T extends HTMLElement>(threshold = 0.2) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, inView } = useInView<HTMLDivElement>(0.15);
  return (
    <div
      ref={ref}
      className={className}
      style={
        inView
          ? { animation: `fadeUp 0.8s cubic-bezier(0.22,1,0.36,1) forwards`, animationDelay: `${delay}ms`, opacity: 0 }
          : { opacity: 0 }
      }
    >
      {children}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Icons (inline SVG, single-stroke, minimal)                        */
/* ------------------------------------------------------------------ */

const icons: Record<string, ReactNode> = {
  pr: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="20" cy="20" r="12" />
      <path d="M20 8v4M20 28v4M8 20h4M28 20h4" strokeLinecap="round" />
      <circle cx="20" cy="20" r="4" />
    </svg>
  ),
  media: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <rect x="7" y="12" width="26" height="18" rx="1" />
      <path d="M7 17h26M14 12V9h12v3" strokeLinecap="round" />
      <circle cx="14" cy="23" r="2" />
      <path d="M20 21l7 4M20 25l7-4" strokeLinecap="round" />
    </svg>
  ),
  digital: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="20" cy="20" r="13" />
      <path d="M7 20h26M20 7c3.5 3.6 5.4 8.2 5.4 13S23.5 32.4 20 36M20 7c-3.5 3.6-5.4 8.2-5.4 13S16.5 32.4 20 36" />
    </svg>
  ),
  strategy: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M8 30l7-9 6 5 11-14" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M25 12h7v7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  brand: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M20 6l4 8 9 1.3-6.5 6.3 1.5 9-8-4.3-8 4.3 1.5-9L7 15.3 16 14z" strokeLinejoin="round" />
    </svg>
  ),
  social: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="11" cy="20" r="4" />
      <circle cx="28" cy="9" r="4" />
      <circle cx="28" cy="31" r="4" />
      <path d="M14.5 18l10-7M14.5 22l10 7" strokeLinecap="round" />
    </svg>
  ),
  crisis: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M20 6l15 26H5z" strokeLinejoin="round" />
      <path d="M20 17v7" strokeLinecap="round" />
      <circle cx="20" cy="28" r="0.8" fill="currentColor" />
    </svg>
  ),
  founder: (
    <svg viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="20" cy="14" r="6" />
      <path d="M8 33c1.5-7 6.5-11 12-11s10.5 4 12 11" strokeLinecap="round" />
    </svg>
  ),
};

const services = [
  { key: "pr", title: "Public Relations", text: "Strategic PR support that helps brands build visibility, credibility and meaningful relationships with their audiences." },
  { key: "media", title: "Media Relations", text: "Build stronger relationships with the media and create opportunities for meaningful brand exposure." },
  { key: "digital", title: "Digital Reputation Management", text: "Protect, strengthen and grow your brand's reputation across digital platforms." },
  { key: "strategy", title: "Strategic Communication", text: "Clear and purposeful communication strategies aligned with your organization's goals." },
  { key: "brand", title: "Brand Communication", text: "Develop consistent messaging that communicates who you are and what your brand stands for." },
  { key: "social", title: "Social Media & Digital Communication", text: "Build stronger digital presence and meaningful engagement with your audience." },
  { key: "crisis", title: "Crisis & Reputation Management", text: "Prepare for and respond to reputation challenges with clear, strategic communication." },
  { key: "founder", title: "Founder & Executive Profiling", text: "Position founders and public-facing professionals as credible voices within their industries." },
];

const values = [
  { title: "Boutique Attention", text: "Personalized communication support tailored to each client's needs." },
  { title: "Purpose-Driven", text: "Clear, ethical and meaningful communication." },
  { title: "Affordable Quality", text: "Professional PR support without the cost structure of large corporate agencies." },
  { title: "Measurable Outcomes", text: "Communication strategies focused on meaningful and measurable results." },
];

const CONTACT_EMAIL = "beckygitonga@thevineyardpr.com";

/**
 * EmailJS lets this static site send email straight from the browser,
 * with no backend server required. To activate:
 * 1. Create a free account at https://www.emailjs.com
 * 2. Add an Email Service (connect the inbox that should receive messages)
 * 3. Create an Email Template with variables: name, email, phone, company,
 *    service, message, to_email — and set the template's "To Email" field
 *    to {{to_email}} so it always routes to CONTACT_EMAIL above.
 * 4. Paste your Service ID, Template ID, and Public Key below.
 */
const EMAILJS_SERVICE_ID = "service_krz6kij";
const EMAILJS_TEMPLATE_ID = "template_4cwskk8";
const EMAILJS_PUBLIC_KEY = "ja9zUGeOq9BACFStM";

const navLinks = [
  { label: "Home", id: "home" },
  { label: "Products & Services", id: "services" },
  { label: "Pricing", id: "pricing" },
  { label: "About Us", id: "about" },
  { label: "Contact Us", id: "contact" },
];

const retainerPlans = [
  {
    name: "Starter",
    featured: false,
    features: ["2 press releases per month", "1 social media platform", "Monthly analytics report"],
  },
  {
    name: "Growth",
    featured: true,
    features: [
      "4 press releases per month",
      "2 social media platforms",
      "Media pitching and outreach",
      "Bi-weekly strategy calls",
      "Monthly analytics report",
    ],
  },
  {
    name: "Premium",
    featured: false,
    features: [
      "Unlimited press releases",
      "Unlimited social media platforms",
      "Media pitching and outreach",
      "Crisis communication",
      "Campaign planning",
      "Influencer co-ordination",
      "Weekly strategy calls",
      "Monthly analytics reports",
    ],
  },
  {
    name: "Project-Based Services",
    featured: false,
    features: ["PR Audit", "Product / Business Launch Campaign", "Crisis Management", "Personal Brand Package"],
  },
  {
    name: "Specialist Add-Ons",
    featured: false,
    features: [
      "Public image management",
      "Communication consultancy",
      "PR and marketing campaigns",
      "Social media management",
      "Digital reputation monitoring",
      "Media training",
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Decorative growth-line motif (signature element)                  */
/* ------------------------------------------------------------------ */

function GrowthLine({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 900"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M100 0 C 60 80, 140 140, 100 220 S 40 340, 100 420 S 160 540, 100 620 S 50 740, 100 900"
        stroke="#FFDE59"
        strokeWidth="1.5"
        strokeDasharray="1000"
        style={{ animation: "growLine 3.5s ease-out forwards" }}
      />
      {[110, 260, 400, 540, 690].map((y, i) => (
        <circle key={i} cx="100" cy={y} r="3" fill="#FFDE59" opacity="0.8" />
      ))}
    </svg>
  );
}

/* ------------------------------------------------------------------ */
/*  Main page                                                          */
/* ------------------------------------------------------------------ */

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [formStatus, setFormStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    setFormStatus("sending");
    try {
      await emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, formRef.current, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });
      setFormStatus("sent");
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setFormStatus("error");
    }
  };

  return (
    <main className="relative overflow-x-hidden bg-white text-black">
      {/* ============================= NAV ============================= */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-white/95 backdrop-blur border-b border-black/10 py-2" : "bg-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          <button onClick={() => scrollTo("home")} aria-label="Vineyard PR Firm — Home" className="shrink-0">
            <Image
              src="/VineyardPR%20Logo.png"
              alt="Vineyard PR Firm"
              width={200}
              height={200}
              priority
              className="h-16 w-16 object-contain lg:h-20 lg:w-20"
            />
          </button>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className={`relative text-[13px] uppercase tracking-[0.14em] transition-colors ${
                  activeSection === link.id ? "text-black" : "text-black/50 hover:text-black"
                }`}
              >
                {link.label}
                {activeSection === link.id && (
                  <span className="absolute -bottom-1.5 left-0 h-[2px] w-full bg-[#FFDE59]" />
                )}
              </button>
            ))}
            <button
              onClick={() => scrollTo("contact")}
              className="border border-black bg-[#FFDE59] px-5 py-2.5 text-[13px] font-medium uppercase tracking-[0.1em] transition-transform hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_0px_#000]"
            >
              Let&apos;s Talk
            </button>
          </nav>

          <button
            className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 lg:hidden"
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <span className={`h-[1.5px] w-6 bg-black transition-transform ${menuOpen ? "translate-y-[7px] rotate-45" : ""}`} />
            <span className={`h-[1.5px] w-6 bg-black transition-opacity ${menuOpen ? "opacity-0" : "opacity-100"}`} />
            <span className={`h-[1.5px] w-6 bg-black transition-transform ${menuOpen ? "-translate-y-[7px] -rotate-45" : ""}`} />
          </button>
        </div>

        {/* Mobile menu */}
        <div
          className={`overflow-hidden bg-white transition-[max-height] duration-300 lg:hidden ${
            menuOpen ? "max-h-96 border-t border-black/10" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-1 px-6 py-4">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.id)}
                className="py-3 text-left text-sm uppercase tracking-[0.12em] text-black/70 border-b border-black/5 last:border-0"
              >
                {link.label}
              </button>
            ))}
            <button
              onClick={() => scrollTo("contact")}
              className="mt-3 border border-black bg-[#FFDE59] py-3 text-sm font-medium uppercase tracking-[0.1em]"
            >
              Let&apos;s Talk
            </button>
          </div>
        </div>
      </header>

      {/* ============================= HERO ============================= */}
      <section id="home" className="relative flex min-h-screen items-center pt-32 pb-20 lg:pt-40">
        <GrowthLine className="pointer-events-none absolute right-4 top-0 hidden h-full w-24 md:block lg:right-16 lg:w-32" />
        <div className="absolute left-0 top-0 h-full w-full bg-[linear-gradient(180deg,#FAFAF8_0%,#FFFFFF_60%)] -z-10" />

        <div className="mx-auto grid w-full max-w-7xl gap-12 px-6 lg:grid-cols-12 lg:gap-6 lg:px-10">
          <div className="lg:col-span-9">
            <p className="reveal mb-6 flex items-center gap-3 text-[13px] uppercase tracking-[0.2em] text-black/50">
              <span className="h-px w-8 bg-[#FFDE59]" /> Boutique PR &amp; Reputation Agency &mdash; Kenya
            </p>

            <h1 className="reveal font-[family-name:var(--font-display)] text-[13vw] font-normal leading-[0.95] tracking-tight sm:text-6xl md:text-7xl lg:text-[6.2vw] xl:text-[88px]" style={{ animationDelay: "120ms" }}>
              Growing brands
              <br />
              with <span className="italic font-light">purpose.</span>
            </h1>

            <p className="reveal mt-8 max-w-xl text-lg leading-relaxed text-black/65" style={{ animationDelay: "260ms" }}>
              Purpose-driven public relations and digital reputation solutions for SMEs, founders, and public-facing professionals across Kenya and Africa.
            </p>

            <div className="reveal mt-10 flex flex-wrap gap-4" style={{ animationDelay: "400ms" }}>
              <button
                onClick={() => scrollTo("contact")}
                className="border border-black bg-[#FFDE59] px-8 py-4 text-sm font-medium uppercase tracking-[0.1em] transition-transform hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#000]"
              >
                Let&apos;s Talk
              </button>
              <button
                onClick={() => scrollTo("services")}
                className="border border-black/20 px-8 py-4 text-sm font-medium uppercase tracking-[0.1em] text-black/80 transition-colors hover:border-black hover:text-black"
              >
                Explore Our Services
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-black/30 md:flex">
          <span className="text-[11px] uppercase tracking-[0.2em]">Scroll</span>
          <span className="h-10 w-px bg-black/20" />
        </div>
      </section>

      {/* ========================= INTRODUCTION ========================= */}
      <section className="border-t border-black/10 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="text-[13px] uppercase tracking-[0.2em] text-black/40">01 &mdash; Introduction</span>
              <h2 className="font-[family-name:var(--font-display)] mt-5 text-4xl leading-[1.1] tracking-tight md:text-5xl">
                Purpose-driven communication for brands that want to grow.
              </h2>
            </Reveal>

            <div className="lg:col-span-1" />

            <div className="flex flex-col gap-8 lg:col-span-6">
              <Reveal delay={100} className="border-l-2 border-[#FFDE59] pl-6">
                <p className="text-lg leading-relaxed text-black/70">
                  Vineyard PR Firm is a Kenya-based boutique public relations and digital reputation agency built specifically for SMEs, founders, and public-facing professionals in Kenya and Africa at large.
                </p>
              </Reveal>
              <Reveal delay={220} className="border-l-2 border-black/15 pl-6">
                <p className="text-lg leading-relaxed text-black/70">
                  The firm delivers affordable, purpose-driven communication solutions that help clients build trust, manage reputation, and grow sustainably without the overhead and price tags of large corporate agencies.
                </p>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= SERVICES ========================= */}
      <section id="services" className="border-t border-black/10 bg-black py-24 text-white lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="mb-16 max-w-2xl">
            <span className="text-[13px] uppercase tracking-[0.2em] text-[#FFDE59]">What We Do</span>
            <h2 className="font-[family-name:var(--font-display)] mt-5 text-4xl leading-[1.1] tracking-tight md:text-5xl">
              Communication solutions designed to build visibility, trust and lasting reputation.
            </h2>
          </Reveal>

          <div className="grid gap-px overflow-hidden border border-white/15 bg-white/15 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s, i) => (
              <Reveal key={s.key} delay={i * 60} className="group relative bg-black p-8 transition-colors duration-300 hover:bg-[#0A0A0A]">
                <div className="mb-8 h-10 w-10 text-[#FFDE59] transition-transform duration-300 group-hover:-translate-y-1">
                  {icons[s.key]}
                </div>
                <h3 className="font-[family-name:var(--font-display)] text-xl leading-tight">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/55">{s.text}</p>
                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#FFDE59] transition-all duration-300 group-hover:w-full" />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= PRICING ========================= */}
      <section id="pricing" className="border-t border-black/10 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="mb-16 max-w-2xl">
            <span className="text-[13px] uppercase tracking-[0.2em] text-black/40">Packages</span>
            <h2 className="font-[family-name:var(--font-display)] mt-5 text-4xl leading-[1.1] tracking-tight md:text-5xl">
              Built for every stage of growth.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-black/60">
              From ongoing retainers to one-off projects and specialist add-ons — get in touch for a package tailored to your brand.
            </p>
          </Reveal>

          {/* Row 1 — retainer plans */}
          <div className="grid gap-6 lg:grid-cols-3">
            {retainerPlans.slice(0, 3).map((plan, i) => (
              <Reveal key={plan.name} delay={i * 90} className="h-full">
                <div
                  className={`relative flex h-full flex-col p-8 ${
                    plan.featured
                      ? "border-2 border-black bg-black text-white lg:-translate-y-3"
                      : "border border-black/15 bg-white"
                  }`}
                >
                  {plan.featured && (
                    <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFDE59] px-4 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-black">
                      Most Popular
                    </span>
                  )}

                  <span
                    className={`text-[13px] uppercase tracking-[0.2em] ${
                      plan.featured ? "text-[#FFDE59]" : "text-black/40"
                    }`}
                  >
                    {plan.name}
                  </span>

                  <div className={`my-6 h-px w-full ${plan.featured ? "bg-white/15" : "bg-black/10"}`} />

                  <ul className="flex flex-1 flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed">
                        <span className={plan.featured ? "text-[#FFDE59]" : "text-black"}>&#10003;</span>
                        <span className={plan.featured ? "text-white/80" : "text-black/70"}>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => scrollTo("contact")}
                    className={`mt-8 border px-6 py-3.5 text-sm font-medium uppercase tracking-[0.1em] transition-transform hover:-translate-y-0.5 ${
                      plan.featured
                        ? "border-[#FFDE59] bg-[#FFDE59] text-black hover:shadow-[4px_4px_0px_0px_#fff]"
                        : "border-black bg-white text-black hover:shadow-[4px_4px_0px_0px_#000]"
                    }`}
                  >
                    Get Started
                  </button>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Row 2 — project-based services & specialist add-ons */}
          <div className="mx-auto mt-6 grid max-w-4xl gap-6 sm:grid-cols-2">
            {retainerPlans.slice(3, 5).map((plan, i) => (
              <Reveal key={plan.name} delay={i * 90} className="h-full">
                <div className="flex h-full flex-col border border-black/15 bg-white p-8">
                  <span className="text-[13px] uppercase tracking-[0.2em] text-black/40">{plan.name}</span>

                  <div className="my-6 h-px w-full bg-black/10" />

                  <ul className="flex flex-1 flex-col gap-3">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm leading-relaxed">
                        <span className="text-black">&#10003;</span>
                        <span className="text-black/70">{feature}</span>
                      </li>
                    ))}
                  </ul>

                  <button
                    onClick={() => scrollTo("contact")}
                    className="mt-8 border border-black bg-white px-6 py-3.5 text-sm font-medium uppercase tracking-[0.1em] text-black transition-transform hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#000]"
                  >
                    Enquire Now
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= WHY VINEYARD ========================= */}
      <section className="border-t border-black/10 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal className="mb-16">
            <span className="text-[13px] uppercase tracking-[0.2em] text-black/40">Why Us</span>
            <h2 className="font-[family-name:var(--font-display)] mt-5 text-4xl leading-[1.1] tracking-tight md:text-5xl">
              Why Vineyard PR Firm?
            </h2>
          </Reveal>

          <div className="grid gap-0 border-t border-black/10 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((v, i) => (
              <Reveal
                key={v.title}
                delay={i * 90}
                className="border-b border-r border-black/10 px-2 py-10 first:lg:border-l"
              >
                <span className="font-[family-name:var(--font-display)] text-3xl italic text-[#FFDE59]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-lg font-medium">{v.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-black/55">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ========================= ABOUT ========================= */}
      <section id="about" className="border-t border-black/10 bg-[#FAFAF8] py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-14 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="text-[13px] uppercase tracking-[0.2em] text-black/40">About Us</span>
              <h2 className="font-[family-name:var(--font-display)] mt-5 text-4xl leading-[1.1] tracking-tight md:text-5xl">
                About Vineyard PR Firm
              </h2>
              <p className="font-[family-name:var(--font-display)] mt-8 border-t border-black/15 pt-6 text-2xl italic leading-snug">
                &ldquo;Growing brands with purpose.&rdquo;
              </p>
            </Reveal>

            <div className="flex flex-col gap-6 lg:col-span-7">
              <Reveal delay={100}>
                <p className="text-lg leading-relaxed text-black/70">
                  Vineyard PR Firm is a Kenya-based boutique public relations and digital reputation agency built specifically for SMEs, founders, and public-facing professionals in Kenya and Africa at large.
                </p>
              </Reveal>
              <Reveal delay={200}>
                <p className="text-lg leading-relaxed text-black/70">
                  The firm delivers affordable, purpose-driven communication solutions that help clients build trust, manage reputation, and grow sustainably without the overhead and price tags of large corporate agencies.
                </p>
              </Reveal>

              {/* Mission & Vision */}
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <Reveal delay={280} className="border border-black bg-white p-8">
                  <span className="text-[12px] uppercase tracking-[0.2em] text-black/40">Mission</span>
                  <p className="font-[family-name:var(--font-display)] mt-4 text-lg leading-snug">
                    To grow brands with purpose by delivering clear, ethical, and results-driven communication that builds trust and protects reputation.
                  </p>
                </Reveal>
                <Reveal delay={360} className="border border-black bg-black p-8 text-white">
                  <span className="text-[12px] uppercase tracking-[0.2em] text-[#FFDE59]">Vision</span>
                  <p className="font-[family-name:var(--font-display)] mt-4 text-lg leading-snug">
                    To become the trusted PR and reputation partner for SMEs, founders, and public-facing professionals across Kenya and Africa, known for affordable quality, boutique attention, and measurable outcomes.
                  </p>
                </Reveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================= CONTACT ========================= */}
      <section id="contact" className="border-t border-black/10 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-16 lg:grid-cols-12">
            <Reveal className="lg:col-span-5">
              <span className="text-[13px] uppercase tracking-[0.2em] text-black/40">Contact Us</span>
              <h2 className="font-[family-name:var(--font-display)] mt-5 text-4xl leading-[1.1] tracking-tight md:text-5xl">
                Let&apos;s grow your brand with purpose.
              </h2>
              <p className="mt-6 max-w-md text-base leading-relaxed text-black/60">
                Whether you are building a new brand, strengthening your reputation, or looking for strategic communication support, we&apos;d love to hear from you.
              </p>

              <div className="mt-12 flex flex-col gap-8">
                <div className="flex items-start gap-4">
                  <span className="mt-1 text-[12px] uppercase tracking-[0.15em] text-black/40 w-20 shrink-0">Phone</span>
                  <a href="tel:+254708119815" className="text-lg hover:text-black/60">+254 708 119 815</a>
                </div>
                <div className="flex items-start gap-4">
                  <span className="mt-1 text-[12px] uppercase tracking-[0.15em] text-black/40 w-20 shrink-0">Email</span>
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-lg hover:text-black/60 break-all">
                    {CONTACT_EMAIL}
                  </a>
                </div>
                <div className="flex items-start gap-4">
                  <span className="mt-1 text-[12px] uppercase tracking-[0.15em] text-black/40 w-20 shrink-0">Instagram</span>
                  <a href="https://instagram.com/thevineyardprfirm" target="_blank" rel="noopener noreferrer" className="text-lg hover:text-black/60">
                    @thevineyardprfirm
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120} className="lg:col-span-7">
              {formStatus === "sent" ? (
                <div className="flex h-full min-h-[420px] flex-col items-center justify-center border border-black/15 bg-[#FAFAF8] px-8 text-center">
                  <span className="text-4xl">&#10003;</span>
                  <h3 className="font-[family-name:var(--font-display)] mt-4 text-2xl">Message sent.</h3>
                  <p className="mt-2 max-w-sm text-black/60">
                    Thank you for reaching out. We&apos;ve received your message and will get back to you shortly.
                  </p>
                </div>
              ) : (
                <form ref={formRef} onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
                  <input type="hidden" name="to_email" value={CONTACT_EMAIL} />
                  <label className="flex flex-col gap-2 text-sm sm:col-span-1">
                    Full Name
                    <input required type="text" name="name" placeholder="Jane Wanjiru" className="border border-black/20 bg-transparent px-4 py-3 outline-none transition-colors focus:border-black" />
                  </label>
                  <label className="flex flex-col gap-2 text-sm sm:col-span-1">
                    Email Address
                    <input required type="email" name="email" placeholder="jane@company.com" className="border border-black/20 bg-transparent px-4 py-3 outline-none transition-colors focus:border-black" />
                  </label>
                  <label className="flex flex-col gap-2 text-sm sm:col-span-1">
                    Phone Number
                    <input type="tel" name="phone" placeholder="+254 7XX XXX XXX" className="border border-black/20 bg-transparent px-4 py-3 outline-none transition-colors focus:border-black" />
                  </label>
                  <label className="flex flex-col gap-2 text-sm sm:col-span-1">
                    Company / Organization
                    <input type="text" name="company" placeholder="Your organization" className="border border-black/20 bg-transparent px-4 py-3 outline-none transition-colors focus:border-black" />
                  </label>
                  <label className="flex flex-col gap-2 text-sm sm:col-span-2">
                    Service
                    <select name="service" defaultValue="" className="border border-black/20 bg-transparent px-4 py-3 outline-none transition-colors focus:border-black">
                      <option value="" disabled>Select a service</option>
                      {services.map((s) => (
                        <option key={s.key} value={s.title}>{s.title}</option>
                      ))}
                    </select>
                  </label>
                  <label className="flex flex-col gap-2 text-sm sm:col-span-2">
                    Message
                    <textarea required name="message" rows={5} placeholder="Tell us about your brand and what you need support with..." className="border border-black/20 bg-transparent px-4 py-3 outline-none transition-colors focus:border-black" />
                  </label>

                  {formStatus === "error" && (
                    <p className="sm:col-span-2 text-sm text-red-600">
                      Something went wrong sending your message. Please try again, or email us directly at{" "}
                      <a href={`mailto:${CONTACT_EMAIL}`} className="underline">{CONTACT_EMAIL}</a>.
                    </p>
                  )}

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      disabled={formStatus === "sending"}
                      className="w-full border border-black bg-[#FFDE59] px-8 py-4 text-sm font-medium uppercase tracking-[0.1em] transition-transform hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#000] disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:shadow-none sm:w-auto"
                    >
                      {formStatus === "sending" ? "Sending…" : "Send Message"}
                    </button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* ========================= FINAL CTA ========================= */}
      <section className="relative overflow-hidden border-t border-black/10 bg-black py-28 text-white">
        <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-[#FFDE59]/10 blur-3xl" />
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-10">
          <Reveal>
            <p className="text-[13px] uppercase tracking-[0.2em] text-[#FFDE59]">Ready when you are</p>
            <h2 className="font-[family-name:var(--font-display)] mt-6 text-4xl leading-[1.1] tracking-tight md:text-6xl">
              Your brand has a story.
              <br />
              Let&apos;s grow it with <span className="italic font-light">purpose.</span>
            </h2>
            <button
              onClick={() => scrollTo("contact")}
              className="mt-10 border border-[#FFDE59] bg-[#FFDE59] px-10 py-4 text-sm font-medium uppercase tracking-[0.12em] text-black transition-transform hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_0px_#fff]"
            >
              Let&apos;s Talk
            </button>
          </Reveal>
        </div>
      </section>

      {/* ========================= FOOTER ========================= */}
      <footer className="bg-white py-16 text-black">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 border-b border-black/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <Image
                src="/VineyardPR%20Logo.png"
                alt="Vineyard PR Firm"
                width={200}
                height={200}
                className="h-24 w-24 object-contain"
              />
              <p className="mt-4 max-w-xs text-sm italic text-black/50">Growing brands with purpose.</p>
            </div>

            <div>
              <span className="text-[12px] uppercase tracking-[0.15em] text-black/40">Navigate</span>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-black/70">
                {navLinks.map((link) => (
                  <li key={link.id}>
                    <button onClick={() => scrollTo(link.id)} className="hover:text-black">
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <span className="text-[12px] uppercase tracking-[0.15em] text-black/40">Contact</span>
              <ul className="mt-4 flex flex-col gap-2 text-sm text-black/70">
                <li><a href="tel:+254708119815" className="hover:text-black">+254 708 119 815</a></li>
                <li><a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-black break-all">{CONTACT_EMAIL}</a></li>
                <li><a href="https://instagram.com/thevineyardprfirm" target="_blank" rel="noopener noreferrer" className="hover:text-black">@thevineyardprfirm</a></li>
              </ul>
            </div>
          </div>

          <p className="pt-8 text-center text-xs text-black/40">
            &copy; 2026 Vineyard PR Firm. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
}
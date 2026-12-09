import { Link } from "wouter";
import { motion, useReducedMotion } from "framer-motion";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { SEO } from "@/components/SEO";
import { services } from "@/lib/data";
import { GoogleReviewsInline, GoogleRatingsHeader, GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { ArrowRight, Calendar, MessageCircle, Sparkles } from "lucide-react";
import { useTranslation } from "react-i18next";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";
import { useEffect } from "react";
import { useLocation } from "wouter";
import { projects } from "@/pages/past-projects";

function CalendlyEmbed() {
  const [, navigate] = useLocation();

  useEffect(() => {
    function handleMessage(e: MessageEvent) {
      if (e.origin === "https://calendly.com" && e.data && e.data.event === "calendly.event_scheduled") {
        window.whop?.track("lead");
        navigate("/onboarding");
      }
    }
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [navigate]);

  return (
    <iframe
      src={`https://calendly.com/autoploy/ai-implementation-discovery-call-clone?embed_domain=${window.location.hostname}&embed_type=Inline&hide_gdpr_banner=1&background_color=ffffff&text_color=1a1a1a&primary_color=f97316`}
      width="100%"
      height="700"
      frameBorder="0"
      className="rounded-2xl"
      title="Book a Free AI Strategy Call"
    />
  );
}

function FloatingIcon({ children, className, delay = 0 }: { children: React.ReactNode; className: string; delay?: number }) {
  const prefersReduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: delay + 0.3, duration: 0.5, ease: "easeOut" }}
      className={`absolute hidden md:flex ${className}`}
    >
      <motion.div
        animate={prefersReduced ? {} : { y: [0, -8, 0] }}
        transition={{ duration: 3 + delay, repeat: Infinity, ease: "easeInOut" }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

function CursorTag({ name, color, cursorColor, className, delay = 0 }: { name: string; color: string; cursorColor: string; className: string; delay?: number }) {
  const prefersReduced = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return (
    <motion.div
      aria-hidden="true"
      initial={{ opacity: 0, scale: 0.5 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: delay + 0.5, duration: 0.4, ease: "easeOut" }}
      className={`absolute hidden md:block ${className}`}
    >
      <motion.div
        animate={prefersReduced ? {} : { x: [0, 4, -2, 0], y: [0, -6, 2, 0] }}
        transition={{ duration: 4 + delay, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg width="20" height="24" viewBox="0 0 20 24" fill="none" className="drop-shadow-md" focusable="false">
          <path d="M1 1L7 19L10 12L18 10L1 1Z" fill={cursorColor} stroke="white" strokeWidth="1.5" />
        </svg>
        <span className={`ml-3 -mt-1 inline-block px-2.5 py-1 rounded-full text-white text-[11px] font-semibold shadow-md ${color}`}>
          {name}
        </span>
      </motion.div>
    </motion.div>
  );
}

function AppIcon({ children, className, delay = 0 }: { children: React.ReactNode; className: string; delay?: number }) {
  return (
    <FloatingIcon className={className} delay={delay}>
      <div className="w-10 h-10 rounded-full bg-white border border-gray-100 shadow-md flex items-center justify-center">
        {children}
      </div>
    </FloatingIcon>
  );
}

export default function Home() {
  const { t } = useTranslation();

  return (
    <PageTransition>
      <SEO title="Autoploy | Custom AI Agents & Automation For Your Business" description="We build AI teams that handle your calls, leads, emails, and operations 24/7. No monthly fees. You own everything. Book a free strategy call today." />
      <div className="flex flex-col min-h-screen">
        <section className="pt-48 pb-20 md:pt-56 md:pb-28 relative overflow-hidden bg-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.06),transparent_60%)]" />

          <AppIcon className="top-[14%] left-[6%]" delay={0}>
            <svg viewBox="0 0 24 24" className="w-5 h-5"><path d="M20 18.5H4a2 2 0 01-2-2v-9a2 2 0 012-2h16a2 2 0 012 2v9a2 2 0 01-2 2z" fill="#EA4335"/><path d="M22 7.5l-10 7-10-7" fill="none" stroke="white" strokeWidth="1.5"/></svg>
          </AppIcon>

          <AppIcon className="top-[8%] left-[22%]" delay={0.3}>
            <svg viewBox="0 0 24 24" className="w-5 h-5"><circle cx="12" cy="12" r="10" fill="#4285F4"/><path d="M8 12h8M12 8v8" stroke="white" strokeWidth="2"/></svg>
          </AppIcon>

          <AppIcon className="top-[10%] right-[22%]" delay={0.5}>
            <svg viewBox="0 0 24 24" className="w-5 h-5"><rect x="3" y="3" width="18" height="18" rx="2" fill="#0F9D58"/><path d="M7 12h10M7 8h10M7 16h6" stroke="white" strokeWidth="1.5"/></svg>
          </AppIcon>

          <AppIcon className="top-[16%] right-[8%]" delay={0.2}>
            <svg viewBox="0 0 24 24" className="w-5 h-5"><path d="M12 2L2 7l10 5 10-5-10-5z" fill="#0061FF"/><path d="M2 17l10 5 10-5" fill="#0061FF" opacity="0.5"/><path d="M2 12l10 5 10-5" fill="#0061FF" opacity="0.75"/></svg>
          </AppIcon>

          <FloatingIcon className="top-[38%] left-[4%]" delay={0.4}>
            <div className="w-11 h-11 rounded-xl bg-white border border-gray-100 shadow-md flex items-center justify-center">
              <svg viewBox="0 0 24 24" className="w-5 h-5"><rect x="3" y="3" width="7" height="7" rx="1" fill="#34A853"/><rect x="14" y="3" width="7" height="7" rx="1" fill="#4285F4"/><rect x="3" y="14" width="7" height="7" rx="1" fill="#FBBC05"/><rect x="14" y="14" width="7" height="7" rx="1" fill="#EA4335"/></svg>
            </div>
          </FloatingIcon>

          <AppIcon className="top-[55%] left-[10%]" delay={0.6}>
            <svg viewBox="0 0 24 24" className="w-5 h-5"><circle cx="12" cy="12" r="10" fill="#7C3AED"/><path d="M8 14s1.5 2 4 2 4-2 4-2" stroke="white" strokeWidth="1.5" fill="none"/><circle cx="9" cy="10" r="1" fill="white"/><circle cx="15" cy="10" r="1" fill="white"/></svg>
          </AppIcon>

          <AppIcon className="top-[60%] right-[6%]" delay={0.1}>
            <svg viewBox="0 0 24 24" className="w-5 h-5"><circle cx="12" cy="12" r="10" fill="#1DA1F2"/><path d="M8 12l3 3 5-6" stroke="white" strokeWidth="2" fill="none"/></svg>
          </AppIcon>

          <FloatingIcon className="top-[35%] right-[5%]" delay={0.7}>
            <div className="w-14 h-14 rounded-2xl bg-gray-200/60 shadow-lg flex items-center justify-center">
              <div className="flex gap-1">
                <div className="w-1.5 h-6 bg-white/80 rounded-full" />
                <div className="w-1.5 h-6 bg-white/80 rounded-full" />
              </div>
            </div>
          </FloatingIcon>

          <AppIcon className="top-[58%] right-[18%]" delay={0.35}>
            <svg viewBox="0 0 24 24" className="w-5 h-5"><circle cx="12" cy="12" r="10" fill="#333"/><path d="M12 2C6.477 2 2 6.477 2 12c0 4.42 2.865 8.166 6.839 9.49.5.09.682-.218.682-.483 0-.237-.009-.866-.013-1.7-2.782.603-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0112 6.836c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z" fill="white"/></svg>
          </AppIcon>

          <CursorTag name="Sarah" color="bg-primary" cursorColor="#f97316" className="top-[62%] left-[16%]" delay={0} />
          <CursorTag name="James" color="bg-blue-500" cursorColor="#3b82f6" className="top-[25%] right-[12%]" delay={0.4} />
          <CursorTag name="Aisha" color="bg-violet-500" cursorColor="#8b5cf6" className="top-[50%] right-[14%]" delay={0.8} />

          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <FadeIn>
              <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
                <span className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-primary/[0.06] text-primary text-sm font-semibold tracking-widest uppercase border border-primary/20">
                  {t("home.badge")}
                </span>
              </div>
            </FadeIn>

            <FadeIn delay={0.05}>
              <h1 className="text-5xl md:text-[4.8rem] font-extrabold tracking-tight text-gray-900 mb-8 leading-[1.1]">
                {t("home.heroPrefix")}<span className="text-gradient-accent">{t("home.heroHighlight")}</span>{t("home.heroSuffix")}
              </h1>
            </FadeIn>
            
            <FadeIn delay={0.1}>
              <p className="text-lg md:text-xl text-gray-500 max-w-3xl mx-auto mb-10 leading-relaxed">
                {t("home.heroSubtitle")}
              </p>
            </FadeIn>

            <FadeIn delay={0.15} className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a 
                href="#book"
                className="w-full sm:w-auto px-10 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25 text-center"
              >
                {t("home.bookCall")}
              </a>
              <a 
                href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-10 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25 flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5" />
                {t("home.messageWhatsApp")}
              </a>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="mt-14">
                <GoogleRatingsHeader />
              </div>
            </FadeIn>
          </div>

          <GoogleReviewsInline />

        </section>

        {/* Book a Call */}
        <section id="book" className="pt-8 pb-20 md:pt-10 md:pb-28 bg-white">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="max-w-3xl mx-auto mb-10 text-center">
                <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 leading-tight">
                  Book Your Free AI Strategy Call
                </h2>
                <p className="text-gray-500 text-lg max-w-xl mx-auto">
                  On this call, we'll map out exactly how to implement an AI Setup/System/Solution for your business needs.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.1}>
              <CalendlyEmbed />
            </FadeIn>
          </div>
        </section>

        <section className="py-8 md:py-10 bg-orange-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-16 text-center">
              <FadeIn>
                <p className="text-primary font-medium text-sm mb-3 uppercase tracking-wider">{t("home.servicesLabel")}</p>
                <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5">{t("home.servicesTitle")}</h2>
                <p className="text-gray-500 max-w-xl mx-auto text-lg">{t("home.servicesSubtitle")}</p>
              </FadeIn>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {(() => {
                const rest = services.slice(0, -1);
                const socialIndex = rest.findIndex((s) => s.id === "social-media-automation");
                const ordered = socialIndex >= 0
                  ? [rest[socialIndex], ...rest.filter((_, i) => i !== socialIndex)]
                  : rest;
                return ordered.map((service, index) => (
                  <FadeIn key={service.id} delay={index * 0.05}>
                    <Link href={`/services/${service.id}`} className="block h-full">
                      <div className="card-elevated p-8 h-full flex flex-col group relative">
                        {service.id === "social-media-automation" && (
                          <span className="absolute top-4 right-4 inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20">
                            <Sparkles className="w-3 h-3" />
                            {t("common.new")}
                          </span>
                        )}
                        <div className="w-12 h-12 rounded-2xl bg-gray-50 border border-gray-100 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-colors">
                          <service.icon className="w-5 h-5" />
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-3">{t(`services.${service.id}.title` as any)}</h3>
                        <p className="text-sm text-gray-500 leading-relaxed mb-6 flex-grow">{t(`services.${service.id}.description` as any)}</p>
                        <div className="flex items-center text-sm font-semibold text-primary mt-auto group-hover:gap-2 transition-all">
                          {t("home.learnMore")} <ArrowRight className="w-4 h-4 ml-1" />
                        </div>
                      </div>
                    </Link>
                  </FadeIn>
                ));
              })()}

              {/* Enterprise, full-width featured card */}
              <FadeIn delay={0.3} className="md:col-span-2 lg:col-span-3">
                <Link href="/enterprise" className="block group">
                  <div className="relative rounded-2xl overflow-hidden bg-white p-8 md:p-10 flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-10 border border-gray-200 hover:border-primary/40 transition-all shadow-sm">
                    {/* Left, icon + badge */}
                    <div className="relative shrink-0">
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <svg className="w-7 h-7 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" />
                        </svg>
                      </div>
                      <span className="absolute -top-2 -right-2 px-1.5 py-0.5 text-[9px] font-bold bg-primary text-white rounded uppercase tracking-wide">
                        {t("common.new")}
                      </span>
                    </div>

                    {/* Center, text */}
                    <div className="relative flex-1 min-w-0">
                      <p className="text-primary text-xs font-semibold uppercase tracking-widest mb-1.5">{t("home.enterpriseLabel")}</p>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2 leading-snug">{t("home.enterpriseTitle")}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed max-w-2xl">{t("home.enterpriseDesc")}</p>
                      <div className="flex flex-wrap gap-2 mt-4">
                        {["RAG Systems", "AI Agents", "Private LLMs", "Open Source", "Full IP Ownership"].map((tag) => (
                          <span key={tag} className="px-2.5 py-1 text-[11px] font-medium bg-gray-100 text-gray-500 rounded-full border border-gray-200">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Right, CTA */}
                    <div className="relative shrink-0 self-center">
                      <div className="inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-cta text-white font-semibold text-sm group-hover:opacity-90 transition-all shadow-lg shadow-primary/30 whitespace-nowrap">
                        {t("home.enterpriseCta")} <ArrowRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            </div>

          </div>
        </section>

        <section className="py-20 md:py-28 bg-gray-50 relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <FadeIn>
              <p className="text-primary font-medium text-sm mb-3 uppercase tracking-wider text-center">{t("home.whatHappens")}</p>
              <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-5 leading-tight text-center">
                {t("home.darkTitle1")}<br />
                <span className="text-gradient-accent">{t("home.darkTitle2")}</span>
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto mb-16 leading-relaxed text-center">
                {t("home.darkSubtitle")}
              </p>
            </FadeIn>

            <FadeIn>
              <HowItWorksSection steps={[
                {
                  step: "01",
                  title: "Book a Strategy Call",
                  desc: "Tell us what you need automated. We plan your agents, integrations, and workflows, free, no commitment.",
                  visual: <BarVisual items={[
                    { label: "Email & inbox management", value: "8h/wk", pct: 67 },
                    { label: "Lead outreach & follow-up", value: "10h/wk", pct: 83 },
                    { label: "Manual data entry & CRM", value: "6h/wk", pct: 50 },
                    { label: "Scheduling & calendar", value: "5h/wk", pct: 42 },
                  ]} summary="29 hrs/week returned to you" />,
                },
                {
                  step: "02",
                  title: "We Build Everything For You",
                  desc: "Custom AI agents, automations, and integrations, built around your exact tools and workflows. You sit back.",
                  visual: <FlowVisual inputLabel="Your Business" nodes={["AI Agents", "Automations", "Integrations"]} outputLabel="Running ✓" />,
                },
                {
                  step: "03",
                  title: "We Launch & Hand Over",
                  desc: "Everything tested, live, and documented. We walk you through it and make sure it runs exactly as planned.",
                  visual: <TimelineVisual milestones={[
                    { label: "Call", sub: "Day 1", done: true },
                    { label: "Build", sub: "Day 2–4", done: true },
                    { label: "Test", sub: "Day 5", active: true },
                    { label: "Live", sub: "Day 6" },
                  ]} />,
                },
                {
                  step: "04",
                  title: "Real Support, Real Humans",
                  desc: "30-day support on every build. WhatsApp us and the person who built your system responds, not a ticket queue.",
                  visual: <MetricVisual items={[
                    { value: "24/7", label: "Always Running" },
                    { value: "30d", label: "Support Included" },
                    { value: "0", label: "Code Required" },
                    { value: "Yours", label: "You Own It" },
                  ]} />,
                },
              ]} />
            </FadeIn>
          </div>
        </section>

        {/* See Our Work in Action */}
        <section className="py-20 md:py-28 bg-white border-t border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-16 tracking-tight">
                See Our Work in Action
              </h2>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {projects.slice(0, 6).map((project, i) => (
                <FadeIn key={project.title} delay={i * 0.05}>
                  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm overflow-hidden flex flex-col h-full hover:border-primary/30 hover:shadow-md transition-all">
                    <div className="p-7 flex flex-col flex-1">
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tags.map((tag) => (
                          <span key={tag} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-primary/8 text-primary">
                            {tag}
                          </span>
                        ))}
                      </div>
                      <h3 className="text-lg font-bold text-gray-900 mb-3 leading-tight">{project.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed flex-1">{project.metric}</p>
                      <Link
                        href="/past-projects"
                        className="inline-flex items-center gap-1.5 text-primary text-sm font-semibold mt-5 hover:gap-2.5 transition-all"
                      >
                        Read more <ArrowRight className="w-3.5 h-3.5" />
                      </Link>
                    </div>
                    {project.images?.[0] && (
                      <div className="relative h-40 overflow-hidden border-t border-gray-100">
                        <img
                          src={project.images[0]}
                          alt={project.title}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    )}
                  </div>
                </FadeIn>
              ))}
            </div>

            <FadeIn delay={0.3}>
              <div className="text-center mt-14">
                <Link
                  href="/past-projects"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-gray-200 text-gray-700 font-semibold text-sm hover:bg-gray-50 transition-all"
                >
                  View All Projects <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </FadeIn>
          </div>
        </section>

        <GoogleReviewsMarquee />

        <section className="py-28 md:py-36 bg-gradient-to-b from-orange-50/60 to-white relative overflow-hidden">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <FadeIn>
              <div className="text-center">
                <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-6">{t("home.ctaLabel")}</p>

                <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
                  {t("home.ctaTitle")}
                </h2>

                <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                  {t("home.ctaSubtitle")}
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
                  <a
                    href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20services."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25"
                  >
                    <MessageCircle className="w-5 h-5" />
                    {t("home.messageWhatsApp")}
                  </a>
                  <a
                    href="#book"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 rounded-2xl gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25"
                  >
                    <Calendar className="w-5 h-5" />
                    {t("home.bookCall")}
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, Briefcase, Users, Zap, Star, Tag, Sparkles, Phone, Monitor, MessageCircle, Send, Calendar, Database } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";
import { SEO } from "@/components/SEO";

const pillTags = [
  { icon: Send, text: "Agent that messages leads and books calls on autopilot" },
  { icon: Calendar, text: "Executes tasks and manages your schedule 24/7" },
  { icon: Database, text: "Plugged into your CRM, inbox, Slack, WhatsApp and more" },
];

const deliverables = [
  "Full Hermes Agent installation on your preferred setup",
  "Custom agent built for your specific business workflows",
  "Your tools integrated, CRM, email, WhatsApp, Slack, Google Workspace, and more",
  "Multi-channel messaging and task execution running 24/7",
  "Personality & behaviour tailored to how you work",
  "Skills picked & configured for your use case",
  "Proven Security Protocol Tested Through 100+ Setups",
  "Bug fixes & troubleshooting for existing setups",
  "30-day support included",
  "Full breakdown and walkthrough so you understand everything",
];

const audiences = [
  {
    icon: Briefcase,
    title: "Founders & CEOs",
    desc: "Delegate outreach, follow-ups, and ops to an AI that never sleeps",
  },
  {
    icon: Send,
    title: "Sales Teams",
    desc: "Automate prospecting, lead follow-up, and booking across every channel",
  },
  {
    icon: Users,
    title: "Small Teams",
    desc: "A shared AI agent for comms, ops, and customer support, no dev needed",
  },
  {
    icon: Zap,
    title: "Operators & Builders",
    desc: "Want a serious autonomous agent running properly without the headaches",
  },
];

const stats = [
  { value: "30 min", label: "Average Setup Time", desc: "Most clients are fully up and running in a single call" },
  { value: "0", label: "Code Required", desc: "You never need to touch a terminal or write a single line" },
  { value: "24/7", label: "Always On", desc: "Once set up, your Hermes Agent runs around the clock" },
];

const faqs = [
  {
    q: "Do I need technical knowledge?",
    a: "Not at all. We handle everything from start to finish. You just tell us what you need automated.",
  },
  {
    q: "What is Hermes Agent?",
    a: "Hermes is an autonomous AI agent framework built for real business execution, multi-channel messaging, task scheduling, CRM syncing, and more. Think of it as a fully operational AI employee.",
  },
  {
    q: "How is this different from the OpenClaw setup?",
    a: "Both are done-for-you AI agent setups. Hermes specialises in outreach, communication, and execution across multiple channels, great for sales, ops, and customer-facing workflows. OpenClaw leans more into personal assistant and knowledge-work automation.",
  },
  {
    q: "How long does setup take?",
    a: "Most setups are done in a single session. Complex multi-channel builds may take a few days.",
  },
  {
    q: "Can I add more capabilities later?",
    a: "Absolutely. You can upgrade, add new channels, or expand automations anytime.",
  },
  {
    q: "What if something breaks?",
    a: "Every setup comes with 30-day support. We also offer ongoing support packages for peace of mind.",
  },
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-gray-200">
      <button onClick={() => setOpen(!open)} className="w-full flex items-center justify-between py-6 text-left">
        <span className="text-base font-medium text-gray-900">{q}</span>
        <ChevronDown className={`w-5 h-5 text-gray-500 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && <p className="text-base text-gray-500 pb-6 -mt-1">{a}</p>}
    </div>
  );
}

export default function HermesAgent() {
  return (
    <PageTransition>
      <SEO title="Hermes Agent Done For You Setup | Autonomous AI Agent, Autoploy" description="Get a fully configured Hermes Agent that handles outreach, messaging, task execution, and CRM syncing, running 24/7 on autopilot. Done for you, no code required." />
      <div className="pt-28 pb-24 md:pt-36 md:pb-32 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <FadeIn>
            <Link href="/services" className="inline-flex items-center text-base text-gray-500 hover:text-primary mb-10 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" /> Services
            </Link>
          </FadeIn>

          {/* HERO */}
          <FadeIn className="text-center mb-24">
            <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
              <span className="text-sm text-primary font-medium tracking-wide uppercase">Personalised Hermes Agent setup for your business</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">No code required</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">
              Wake up to a Hermes Agent already working for you.
            </h1>

            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
              Everything your business needs, messaging, outreach, task execution, set up and running by tomorrow.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                Book a FREE Strategy Call
              </a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20Hermes%20Agent%20done%20for%20you%20setup." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                Message Us on WhatsApp
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide
            </p>
            <TrustpilotBadge />
          </FadeIn>

          {/* DONE FOR YOU */}
          <FadeIn className="mb-28">
            <div className="text-center mb-14">
              <p className="text-sm text-primary font-medium mb-4 tracking-wide uppercase">
                Autoploy / Hermes Agent / Done For You
              </p>
              <h2 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                Get a Done For You Custom Hermes Agent Setup
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                While you slept, your Hermes Agent messaged prospects, followed up with leads, updated your CRM, and executed your scheduled tasks. Every agent is built around YOUR business, your tools, your workflows, your rules. That's what our clients wake up to every single day.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
              {pillTags.map((tag) => (
                <span key={tag.text} className="inline-flex items-center gap-2 text-sm text-gray-500 border border-gray-200 rounded-full px-5 py-2.5">
                  <tag.icon className="w-4 h-4 text-gray-400 shrink-0" />
                  {tag.text}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-14">
              <div className="flex gap-1">
                {["A", "B", "C", "D", "E"].map((letter) => (
                  <div key={letter} className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-xs font-medium text-gray-400">{letter}</div>
                ))}
              </div>
              <span className="text-base text-gray-500">
                <Check className="w-4 h-4 text-primary inline mr-1" />
                100+ setups completed
              </span>
              <Link href="/contact" className="text-base text-primary hover:underline">Join them →</Link>
            </div>

            <h3 className="text-2xl font-semibold text-gray-900 text-center mb-10">Here's exactly what you get:</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-14">
              {deliverables.map((item, i) => (
                <div key={i} className="flex items-start gap-3 card-elevated p-5">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-base text-gray-600">{item}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                Book a FREE Strategy Call
              </a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20Hermes%20Agent%20done%20for%20you%20setup." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                Message Us on WhatsApp
              </a>
            </div>
          </FadeIn>

          {/* WHY PEOPLE HIRE US */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Built For</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Why People Hire Us</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {audiences.map((a) => (
                <div key={a.title} className="card-elevated p-7 text-center">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-gray-900 mx-auto mb-5">
                    <a.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{a.title}</h3>
                  <p className="text-sm text-gray-500">{a.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* HOW IT WORKS */}
          <FadeIn className="mb-28">
            <HowItWorksSection steps={[
              {
                step: "01",
                title: "Reach Out to Us",
                desc: "Tell us your goals and what you want automated. We plan your Hermes Agent, integrations, and workflows.",
                visual: <BarVisual items={[
                  { label: "Outreach follow-ups", value: "10h/wk", pct: 83 },
                  { label: "Meeting scheduling", value: "5h/wk", pct: 42 },
                  { label: "Lead qualification", value: "7h/wk", pct: 58 },
                  { label: "Report generation", value: "4h/wk", pct: 33 },
                ]} summary="26 hrs/week on autopilot" />,
              },
              {
                step: "02",
                title: "We Set Up Secure Access",
                desc: "We connect via Tailscale or AnyDesk, fully encrypted, no passwords shared.",
                visual: <FlowVisual inputLabel="Your Stack" nodes={["Tailscale", "AnyDesk"]} outputLabel="Secure ✓" />,
              },
              {
                step: "03",
                title: "We Build Everything For You",
                desc: "Custom Hermes Agent, integrations, and channel connections, all built for you. You sit back.",
                visual: <TimelineVisual milestones={[
                  { label: "Plan", sub: "Day 1", done: true },
                  { label: "Build", sub: "Day 2–3", done: true },
                  { label: "Connect", sub: "Day 4", active: true },
                  { label: "Deploy", sub: "Day 5" },
                ]} />,
              },
              {
                step: "04",
                title: "You're Up & Running",
                desc: "Everything tested and tailored. We walk you through it and hand over documentation.",
                visual: <MetricVisual items={[
                  { value: "24/7", label: "Always Active" },
                  { value: "Multi", label: "Channel Reach" },
                  { value: "Auto", label: "Autonomous" },
                  { value: "Yours", label: "Your Stack" },
                ]} />,
              },
            ]} />
          </FadeIn>

          {/* STATS */}
          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Why Clients Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {stats.map((s) => (
                <div key={s.label} className="card-elevated p-8 text-center">
                  <p className="text-4xl font-bold text-primary mb-3">{s.value}</p>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{s.label}</h3>
                  <p className="text-sm text-gray-500">{s.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <GoogleReviewsMarquee />
          </FadeIn>

          {/* FAQ */}
          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-10">Frequently Asked Questions</h2>
            <div className="max-w-2xl">
              {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
            </div>
          </FadeIn>

          {/* FINAL CTA */}
          <FadeIn>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.06),transparent_60%)]" />
              <div className="relative z-10">
                <p className="text-sm text-primary font-medium tracking-widest uppercase mb-4">Limited Availability</p>
                <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5">We take a limited number of clients per month. Don't wait.</h2>
                <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Book your setup call now. By tomorrow, you'll have a working Hermes Agent.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                    Book a FREE Strategy Call
                  </a>
                  <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20Hermes%20Agent%20done%20for%20you%20setup." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                    Message Us on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </PageTransition>
  );
}

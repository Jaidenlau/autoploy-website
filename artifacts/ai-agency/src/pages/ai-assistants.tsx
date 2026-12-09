import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, Briefcase, Paintbrush, Users, Zap, Tag, Sparkles, Send, Calendar, Database } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";
import { SEO } from "@/components/SEO";
import { BastienBookingBotShowcase } from "@/components/BastienBookingBotShowcase";

const pillTags = [
  { icon: Tag, text: "Personal AI assistant that manages your inbox & calendar (OpenClaw)" },
  { icon: Send, text: "Autonomous agent that messages leads & books calls (Hermes)" },
  { icon: Sparkles, text: "Both plugged into your tools, CRM, Slack, WhatsApp, email & more" },
];

const deliverables = [
  "Full OpenClaw installation on VPS, Mac Mini, or your preferred setup",
  "Hermes Agent configured for outreach, messaging & task execution",
  "Custom agents built for your specific business or personal needs",
  "Your tools integrated, CRM, email, WhatsApp, Slack, Google Workspace, and more",
  "Multi-channel messaging and task execution running 24/7",
  "Personality & memory tailored to how you work",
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
    desc: "Delegate outreach, follow-ups, email triage, and ops to AI that never sleeps",
  },
  {
    icon: Paintbrush,
    title: "Freelancers & Creators",
    desc: "Automate client comms, scheduling, and content workflows",
  },
  {
    icon: Users,
    title: "Small Teams",
    desc: "A shared AI team for sales, ops, and support, no dev needed",
  },
  {
    icon: Zap,
    title: "Tech Enthusiasts",
    desc: "Want both frameworks running properly without the headaches",
  },
];

const stats = [
  { value: "30 min", label: "Average Setup Time", desc: "Most clients are fully up and running in a single call" },
  { value: "0", label: "Code Required", desc: "You never need to touch a terminal or write a single line" },
  { value: "24/7", label: "Always On", desc: "Once set up, your AI team runs around the clock" },
];

const faqs = [
  {
    q: "What is OpenClaw?",
    a: "OpenClaw is an AI agent framework built for personal assistance and knowledge-work automation, it handles your email, calendar, CRM, Slack, and more. Think of it as your AI chief of staff.",
  },
  {
    q: "What is Hermes Agent?",
    a: "Hermes is an autonomous AI agent built for outreach, communication, and execution across multiple channels, email, WhatsApp, Slack, CRM. It messages leads, books calls, follows up, and handles tasks while you sleep.",
  },
  {
    q: "Do I get both in one setup?",
    a: "Yes. We set up whichever combination fits your needs best. Some clients run both, OpenClaw for internal knowledge-work and Hermes for external outreach. Others pick just one. We'll recommend the right setup on our discovery call.",
  },
  {
    q: "Do I need technical knowledge?",
    a: "Not at all. We handle everything from start to finish. You just tell us what you need automated.",
  },
  {
    q: "How long does setup take?",
    a: "Most setups are done in a single session. Complex multi-agent builds may take a few days.",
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

export default function AIAssistants() {
  return (
    <PageTransition>
      <SEO title="AI Agents & Assistants | OpenClaw + Hermes Done For You, Autoploy" description="Get a full AI team running 24/7, OpenClaw for personal assistance and Hermes Agent for autonomous outreach. Done for you, no code required." />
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
              <span className="text-sm text-primary font-medium tracking-wide uppercase">OpenClaw + Hermes Agent · Done For You</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">No code required</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">
              Wake up to an AI team already working for you.
            </h1>

            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
              OpenClaw manages your inbox, calendar, and tasks. Hermes messages your leads, books calls, and executes across every channel, all running by tomorrow.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                Book a FREE Strategy Call
              </a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20AI%20agents%20and%20assistants%20setup." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                Message Us on WhatsApp
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide
            </p>
            <TrustpilotBadge />
          </FadeIn>

          {/* TWO FRAMEWORKS */}
          <FadeIn className="mb-28">
            <div className="text-center mb-14">
              <p className="text-sm text-primary font-medium mb-4 tracking-wide uppercase">
                Two Frameworks. One Done-For-You Setup.
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                OpenClaw + Hermes Agent
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                While you slept, your OpenClaw assistant checked your emails and updated your calendar, while your Hermes Agent messaged prospects, followed up with leads, and updated your CRM. That's what our clients wake up to every single day.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14 max-w-3xl mx-auto">
              <div className="card-elevated p-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                  <Tag className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">OpenClaw</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">Your personal AI assistant and chief of staff. Handles email triaging, calendar management, knowledge work, CRM updates, and anything internal.</p>
                <ul className="space-y-2">
                  {["Email triaging & drafting", "Calendar & scheduling", "Slack & Teams integration", "CRM updates & notes"].map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-500">
                      <Check className="w-4 h-4 text-primary shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-elevated p-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                  <Send className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Hermes Agent</h3>
                <p className="text-sm text-gray-500 leading-relaxed mb-4">Your autonomous outreach agent. Messages leads, books calls, follows up across every channel, and executes tasks around the clock.</p>
                <ul className="space-y-2">
                  {["Multi-channel messaging", "Lead outreach & follow-up", "Call booking automation", "Task execution 24/7"].map(f => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-500">
                      <Check className="w-4 h-4 text-primary shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>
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
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20AI%20agents%20and%20assistants%20setup." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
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
                desc: "Tell us your goals. We plan which agents (OpenClaw, Hermes, or both) fit your workflows best.",
                visual: <BarVisual items={[
                  { label: "Email drafting & triage", value: "8h/wk", pct: 67 },
                  { label: "Outreach follow-ups", value: "10h/wk", pct: 83 },
                  { label: "Calendar scheduling", value: "5h/wk", pct: 42 },
                  { label: "Manual CRM updates", value: "6h/wk", pct: 50 },
                ]} summary="29 hrs/week returned to you" />,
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
                desc: "Custom agents, integrations, and channel connections, all built for you. You sit back.",
                visual: <TimelineVisual milestones={[
                  { label: "Plan", sub: "Day 1", done: true },
                  { label: "Build", sub: "Day 2–3", done: true },
                  { label: "Connect", sub: "Day 4", active: true },
                  { label: "Hand Off", sub: "Day 5" },
                ]} />,
              },
              {
                step: "04",
                title: "You're Up & Running",
                desc: "Everything tested and tailored. We walk you through it and hand over documentation.",
                visual: <MetricVisual items={[
                  { value: "24/7", label: "Always Active" },
                  { value: "0", label: "Code Required" },
                  { value: "Day 1", label: "Live & Running" },
                  { value: "Yours", label: "Your Stack" },
                ]} />,
              },
            ]} />
          </FadeIn>

          {/* Past Client Work */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Real Client Results</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5 text-center">What we've built for clients like you</h2>
            <p className="text-gray-500 text-center max-w-xl mx-auto mb-12">Every project below is a real AI assistant system we built, no fluff, no fake metrics.</p>
            <div className="grid md:grid-cols-2 gap-5 mb-8">
              {[
                { client: "Consulting Firm, California", title: "Sales Pipeline Autopilot", metric: "24/7 autonomous prospecting, founder wakes up to warm leads every morning. Zero manual outreach.", tags: ["OpenClaw", "Sales", "Prospecting"] },
                { client: "Busy Entrepreneur / Operator", title: "Albert, AI Morning Brief & Daily Assistant", metric: "Day planned and ready before 9am, zero manual effort. Discord-based daily brief with tasks and delegatable AI work.", tags: ["OpenClaw", "Morning Brief", "Productivity"] },
                { client: "AI Integration Agency, Montreal", title: "BizDev Setter Agent", metric: "Lead response time cut from hours to 60 seconds. Pre-qualifies leads via SMS and books calls automatically.", tags: ["OpenClaw", "Lead Gen", "CRM"] },
                { client: "Video Production Company, LA", title: "AI Chief of Staff + Sales Engine", metric: "2-agent system managing inbox, calendar, and enterprise outreach, 24/7, one-click approval.", tags: ["OpenClaw", "Executive AI", "Outreach"] },
              ].map(p => (
                <div key={p.title} className="card-elevated p-7 flex flex-col gap-3">
                  <p className="text-xs font-semibold text-primary uppercase tracking-widest">{p.client}</p>
                  <h3 className="text-base font-semibold text-gray-900">{p.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{p.metric}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                    {p.tags.map(tag => <span key={tag} className="px-2 py-0.5 text-xs bg-gray-50 text-gray-500 rounded-full border border-gray-100">{tag}</span>)}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link href="/past-projects?category=ai-personal-assistants" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 text-gray-700 font-medium text-sm hover:border-primary hover:text-primary transition-colors">
                View all AI Agent & Assistant projects →
              </Link>
            </div>
          </FadeIn>

          <FadeIn>
            <BastienBookingBotShowcase />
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
                <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Book your setup call now. By tomorrow, your AI agents will be working for you.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                    Book a FREE Strategy Call
                  </a>
                  <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20AI%20agents%20and%20assistants%20setup." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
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

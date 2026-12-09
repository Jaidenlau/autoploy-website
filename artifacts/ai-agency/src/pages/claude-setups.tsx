import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, Sparkles, Terminal, Plug, Bot, FileCode, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { SEO } from "@/components/SEO";

const deliverables = [
  "Claude Projects configured with custom instructions, knowledge, and style guides",
  "Claude Code / CLI workflows wired into your dev environment",
  "MCP server setup and integration with your internal tools and data sources",
  "Custom Claude API agent systems for support, ops, or research",
  "Prompt libraries and reusable artifact templates for your team",
  "Secure handling of API keys, secrets, and access controls",
  "Slack, Notion, GitHub, Linear, and CRM integrations as needed",
  "Team onboarding session and written playbook",
  "Cost monitoring and usage guardrails",
  "30-day post-launch tuning and support",
];

const useCases = [
  { icon: Sparkles, label: "Claude Projects for your team" },
  { icon: Terminal, label: "Claude Code dev workflows" },
  { icon: Plug, label: "MCP servers for internal tools" },
  { icon: Bot, label: "Custom Claude API agents" },
  { icon: FileCode, label: "Prompt & artifact libraries" },
  { icon: ShieldCheck, label: "Governance & access control" },
];

const stats = [
  { value: "Done For You", label: "Zero-Lift Setup", desc: "We handle the entire build, you just use it." },
  { value: "Your Stack", label: "Plugs Into Your Tools", desc: "Slack, Notion, GitHub, CRMs, and more via MCP." },
  { value: "Secure", label: "Keys & Access Controls", desc: "Sensible defaults for API keys, scopes, and audit." },
];

const faqs = [
  { q: "What exactly is a 'Claude setup'?", a: "It's a custom configuration of Claude tailored to your business, Claude Projects with your knowledge and style, Claude Code wired into your dev workflow, MCP servers connecting Claude to your internal tools, or fully custom agent systems built on the Claude API." },
  { q: "What's the difference between this and your OpenClaw service?", a: "OpenClaw is a specific framework we set up for AI assistants. Our Claude service focuses specifically on Anthropic's Claude, Claude Projects, Claude Code, MCP integrations, and Claude-API-based agent systems. Many clients use both together." },
  { q: "Can you connect Claude to our internal tools?", a: "Yes. We build and configure MCP (Model Context Protocol) servers so Claude can securely read from and act on your internal systems, databases, GitHub, Notion, Slack, your CRM, and more." },
  { q: "Do we need our own Anthropic account?", a: "Yes, we'll set you up on your own Anthropic / Claude account so you own the keys, billing, and data. We never lock you in." },
  { q: "How long does a typical setup take?", a: "Most setups take 1–3 weeks depending on scope. Simple Claude Projects can be live in days; full MCP + agent systems take a few weeks." },
  { q: "Will my team know how to use what you build?", a: "Yes. Every engagement includes a live onboarding session and a written playbook so your team can use, extend, and maintain the setup confidently." },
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

export default function ClaudeSetups() {
  return (
    <PageTransition>
      <SEO title="Claude Setups & Systems Done For You | Claude Projects, Code, MCP & Agents, Autoploy" description="Done-for-you Claude setups: Claude Projects, Claude Code workflows, MCP server integrations, and custom Claude API agent systems built for your business." />
      <div className="pt-28 pb-24 md:pt-36 md:pb-32 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn><Link href="/services" className="inline-flex items-center text-base text-gray-500 hover:text-primary mb-10 transition-colors"><ArrowLeft className="w-5 h-5 mr-2" /> Services</Link></FadeIn>

          <FadeIn className="text-center mb-24">
            <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
              <span className="text-sm text-primary font-medium tracking-wide uppercase">Claude, set up properly</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">Projects · Code · MCP · Agents</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">Claude setups & systems, done for you.</h1>
            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-3xl mx-auto">We build your Claude Projects, Claude Code workflows, MCP server integrations, and custom Claude API agent systems, so your team plugs in and ships from day one.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20Claude%20setups%20and%20systems%20service." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
            <p className="text-sm text-gray-500 mt-3">Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide</p>
            <TrustpilotBadge />
          </FadeIn>

          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Use Cases</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">What We Build With Claude</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {useCases.map((item) => (
                <div key={item.label} className="card-elevated p-7 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-gray-900 shrink-0"><item.icon className="w-5 h-5" /></div>
                  <span className="text-base font-medium text-gray-900">{item.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <h3 className="text-2xl font-semibold text-gray-900 text-center mb-10">Here's exactly what you get:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-14">
              {deliverables.map((item, i) => (<div key={i} className="flex items-start gap-3 card-elevated p-5"><Check className="w-5 h-5 text-primary shrink-0 mt-0.5" /><span className="text-base text-gray-600">{item}</span></div>))}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20Claude%20setups%20and%20systems%20service." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-10 text-center">How It Works</h2>
            <div className="space-y-4">
                {[
                  { step: "01", ord: "ONE", title: "Discovery & Scoping", desc: "We map your workflows, tools, and goals to figure out the right mix of Claude Projects, Claude Code, MCP servers, and API agents." },
                  { step: "02", ord: "TWO", title: "Build & Integrate", desc: "We configure Claude Projects, set up Claude Code, build MCP servers, and ship custom agent systems wired into your stack." },
                  { step: "03", ord: "THREE", title: "Onboard Your Team", desc: "Live walk-through, prompt library, and a written playbook so your team can use and extend everything from day one." },
                  { step: "04", ord: "FOUR", title: "Tune & Support", desc: "30 days of post-launch tuning, plus optional ongoing support as your needs evolve." },
                ].map((item) => (
                  <div key={item.step} className="relative rounded-2xl border border-gray-200 bg-white shadow-sm p-8 md:p-10 overflow-hidden hover:border-primary/30 hover:shadow-md transition-all">
                    <span aria-hidden="true" className="absolute right-6 top-1/2 -translate-y-1/2 text-[8rem] font-extrabold text-gray-900/[0.04] leading-none select-none pointer-events-none">{item.step}</span>
                    <div className="relative z-10">
                      <span className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-primary/70 border border-primary/20 bg-primary/[0.06] rounded mb-5">Step {item.ord}</span>
                      <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-3 leading-tight">{item.title}</h3>
                      <p className="text-gray-500 text-base leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Why Clients Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {stats.map((s) => (<div key={s.label} className="card-elevated p-8 text-center"><p className="text-4xl font-bold text-primary mb-3">{s.value}</p><h3 className="text-base font-semibold text-gray-900 mb-2">{s.label}</h3><p className="text-sm text-gray-500">{s.desc}</p></div>))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <GoogleReviewsMarquee />
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-10">Frequently Asked Questions</h2>
            <div className="max-w-2xl">{faqs.map((faq, i) => (<FAQItem key={i} q={faq.q} a={faq.a} />))}</div>
          </FadeIn>

          <FadeIn>
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.06),transparent_60%)]" />
                <div className="relative z-10">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-4">Limited Availability</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5">Get Claude working for your business, properly.</h2>
            <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Book a call and we'll scope your Claude setup, Projects, Code, MCP, or full agent systems. No commitment.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20Claude%20setups%20and%20systems%20service." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>

                </div>
              </div>
          </FadeIn>
        </div>
      </div>
    </PageTransition>
  );
}

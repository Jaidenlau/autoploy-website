import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, Users, Zap, Target, TrendingUp, MessageCircle, BarChart3, Search, Headphones, Megaphone, Settings } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";
import { SEO } from "@/components/SEO";
import { BastienProjectShowcase } from "@/components/BastienProjectShowcase";

const pillTags = [
  { icon: Users, text: "A full team of specialized AI agents working toward your mission" },
  { icon: Zap, text: "Each agent has a dedicated role, none of them overlap or waste time" },
  { icon: Target, text: "Every output is evaluated against your goals before it ships" },
];

const agentRoles = [
  {
    icon: MessageCircle,
    title: "Sales & Outreach Agent",
    desc: "Prospects leads, sends outreach, follows up, qualifies, and books calls, running 24/7 across email, LinkedIn, and WhatsApp.",
  },
  {
    icon: Megaphone,
    title: "Marketing & Content Agent",
    desc: "Writes copy, generates content, manages your editorial calendar, and ensures every piece is aligned to your brand voice.",
  },
  {
    icon: Headphones,
    title: "Customer Support Agent",
    desc: "Handles inbound queries, resolves tickets, answers FAQs, and escalates when a human is actually needed.",
  },
  {
    icon: Search,
    title: "Research & Intelligence Agent",
    desc: "Monitors competitors, tracks industry trends, surfaces insights, and feeds relevant intelligence to the rest of the team.",
  },
  {
    icon: BarChart3,
    title: "Operations & Reporting Agent",
    desc: "Generates daily briefings, tracks KPIs, updates your CRM, and keeps every system clean and current without you asking.",
  },
  {
    icon: Settings,
    title: "Coordination Agent",
    desc: "The glue. Routes tasks between agents, manages handoffs, resolves conflicts, and ensures the whole system runs toward your mission.",
  },
];

const deliverables = [
  "Custom team of specialized AI agents built for your business",
  "Each agent has a dedicated role with clear inputs, outputs, and goals",
  "All agents coordinated toward your specific mission",
  "Full integration with your tools, CRM, email, Slack, WhatsApp, and more",
  "Coordination agent managing handoffs between team members",
  "Daily briefings and output summaries so you stay in control",
  "Mission review built into the development process",
  "Extensive testing at every stage, we don't ship until it performs",
  "30-day support and refinement after launch",
  "Complete documentation of your AI operating system",
];

const audiences = [
  {
    icon: TrendingUp,
    title: "Growing Businesses",
    desc: "Scale operations without scaling your headcount or your stress",
  },
  {
    icon: Users,
    title: "Agencies",
    desc: "Run multiple client workflows simultaneously, each one on autopilot",
  },
  {
    icon: Target,
    title: "Founders",
    desc: "Build the leverage you need to focus on decisions only you can make",
  },
  {
    icon: Zap,
    title: "Enterprise Teams",
    desc: "Augment your team with AI specialists who never burn out or call in sick",
  },
];

const stats = [
  { value: "6+", label: "Specialized Agents", desc: "Each one focused on a specific function and outcome" },
  { value: "24/7", label: "Team Always On", desc: "Your AI operating system never clocks out or takes leave" },
  { value: "1", label: "Unified Mission", desc: "Every agent evaluated against the same goal, yours" },
];

const faqs = [
  {
    q: "What makes this different from just setting up a few automations?",
    a: "Automations do tasks. An AI agent team makes decisions, adapts, and coordinates. Each agent is built with context about your business, your goals, and your mission, and they work together, not in silos. It's a complete operating system, not a collection of scripts.",
  },
  {
    q: "How do you make sure the outputs are actually good?",
    a: "Mission-alignment is built into the build process. During development, we run extensive testing on every agent's output, checking that what they produce serves your actual goals. We refine until the outputs are genuinely useful, not just technically correct.",
  },
  {
    q: "Can I choose which agents I need?",
    a: "Absolutely. We'll recommend the right team composition on your discovery call based on your bottlenecks and goals. You might need all six roles, or you might need a focused four-agent team. We build what's right for you.",
  },
  {
    q: "How long does it take to set up?",
    a: "A standard AI agent team takes 1–3 weeks depending on complexity and number of integrations. We work fast but we don't rush, quality of output matters more than speed of delivery.",
  },
  {
    q: "Will I lose control of my business?",
    a: "No. You set the mission, approve the strategy, and get daily briefings. The agents execute, you stay in control of direction. Think of it as having a team that does exactly what you'd ask, without you having to ask.",
  },
  {
    q: "What tools does the team integrate with?",
    a: "Everything, CRM, email, Slack, WhatsApp, Google Workspace, Notion, Airtable, Zapier, and more. If your business uses it, we can connect it.",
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

export default function AIAgentTeam() {
  return (
    <PageTransition>
      <SEO title="Custom AI Agent Team | Your Complete AI Operating System, Autoploy" description="A full team of specialized AI agents, sales, marketing, support, research, ops, all coordinated toward your mission and running 24/7. Your complete AI operating system." />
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
              <span className="text-sm text-primary font-medium tracking-wide uppercase">Custom AI Agent Team · Mission-Driven</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">Your Complete AI Operating System</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">
              Your complete AI team, working toward your mission.
            </h1>

            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
              Sales, marketing, support, ops, research, each role handled by a specialized AI agent, coordinated together, and focused entirely on helping your business win.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                Book a FREE Strategy Call
              </a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20Custom%20AI%20Agent%20Team." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                Message Us on WhatsApp
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide
            </p>
            <TrustpilotBadge />
          </FadeIn>

          {/* THE TEAM */}
          <FadeIn className="mb-28">
            <div className="text-center mb-14">
              <p className="text-sm text-primary font-medium mb-4 tracking-wide uppercase">
                Meet Your AI Team
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Every role. One mission.
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Each agent has a dedicated focus, a defined output, and a constant eye on your goal. Together they form a complete AI operating system for your business.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
              {agentRoles.map((role) => (
                <div key={role.title} className="card-elevated p-7">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                    <role.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{role.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{role.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
              {pillTags.map((tag) => (
                <span key={tag.text} className="inline-flex items-center gap-2 text-sm text-gray-500 border border-gray-200 rounded-full px-5 py-2.5">
                  <tag.icon className="w-4 h-4 text-gray-400 shrink-0" />
                  {tag.text}
                </span>
              ))}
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
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20Custom%20AI%20Agent%20Team." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                Message Us on WhatsApp
              </a>
            </div>
          </FadeIn>

          {/* WHO IT'S FOR */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Built For</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Who This Is For</h2>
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
                title: "Define Your Mission",
                desc: "We map your business goals, bottlenecks, and the outputs that actually matter. This mission becomes the north star for every agent.",
                visual: <BarVisual items={[
                  { label: "Sales & outreach tasks", value: "High load", pct: 90 },
                  { label: "Customer support volume", value: "Rising", pct: 75 },
                  { label: "Content & marketing output", value: "Backlogged", pct: 80 },
                  { label: "Ops & reporting overhead", value: "Manual", pct: 65 },
                ]} summary="All handled by your agent team" />,
              },
              {
                step: "02",
                title: "We Design Your Team",
                desc: "We architect the right agent roles, define handoffs, and map integrations with your existing tools.",
                visual: <FlowVisual inputLabel="Your Mission" nodes={["Agent Roles", "Tool Integrations", "Coordination Layer"]} outputLabel="AI OS ✓" />,
              },
              {
                step: "03",
                title: "We Build, Test & Refine",
                desc: "Each agent is built, tested, and refined against your mission before the next is added. No cutting corners.",
                visual: <TimelineVisual milestones={[
                  { label: "Architecture", sub: "Week 1", done: true },
                  { label: "Build Agents", sub: "Week 2", done: true },
                  { label: "Test & Refine", sub: "Week 3", active: true },
                  { label: "Go Live", sub: "Week 4" },
                ]} />,
              },
              {
                step: "04",
                title: "Your AI OS Goes Live",
                desc: "A complete AI operating system, briefings, outputs, and coordination running 24/7 toward your mission.",
                visual: <MetricVisual items={[
                  { value: "6+", label: "Agent Roles" },
                  { value: "24/7", label: "Always Active" },
                  { value: "1", label: "Shared Mission" },
                  { value: "Yours", label: "Fully Custom" },
                ]} />,
              },
            ]} />
          </FadeIn>

          {/* Past Client Work */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Real Client Results</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5 text-center">What we've built for clients like you</h2>
            <p className="text-gray-500 text-center max-w-xl mx-auto mb-12">Real custom AI agent teams deployed and running, no fluff, no fake metrics.</p>
            <div className="grid md:grid-cols-2 gap-5 mb-8">
              {[
                { client: "Digital Marketing Agency", title: "Full AI Marketing Team", metric: "6-agent AI team running autonomously: Researcher, Ads Specialist, Content Creator, Data Analyst, Marketing Manager, Project Manager. Owner reviews in under 10 mins/day.", tags: ["OpenClaw", "6-Agent", "Marketing", "Agency"] },
                { client: "Content Agency", title: "Discord AI Content Team", metric: "3-agent Discord system: Otto researches, Alberto drafts long-form copy, Quill edits. Publication-ready content in under 20 minutes.", tags: ["OpenClaw", "Discord", "3-Agent", "Content"] },
                { client: "Operations Team", title: "Full Business Ops AI Team", metric: "5 agents covering inbound, outreach, reporting, scheduling, and CRM updates, so the team focuses only on decisions, not data entry.", tags: ["Multi-Agent", "Ops", "CRM", "Automation"] },
                { client: "E-commerce Brand", title: "Customer Experience AI Team", metric: "Support, upsell, returns, and review management agents working together, 80%+ of customer interactions handled without a human.", tags: ["Customer Service", "E-commerce", "Multi-Agent"] },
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
              <Link href="/past-projects?category=ai-agent-team" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 text-gray-700 font-medium text-sm hover:border-primary hover:text-primary transition-colors">
                View all Custom AI Agent Team projects →
              </Link>
            </div>
          </FadeIn>

          <FadeIn>
            <BastienProjectShowcase />
          </FadeIn>

          {/* STATS */}
          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Why This Changes Everything</h2>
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
                <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Book your strategy call and we'll map out exactly which agents your business needs and what they'll achieve.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                    Book a FREE Strategy Call
                  </a>
                  <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20Custom%20AI%20Agent%20Team." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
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

import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, AlertTriangle, Mail, Copy, Bell, Users, HelpCircle, Zap, Brain, UserPlus, BarChart3, FileText, CreditCard, Briefcase, Send, X, CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";

import { SEO } from "@/components/SEO";
const painPoints = [
  { icon: AlertTriangle, title: "Leads Slipping Away", body: "Form filled at 11pm. You see it Monday. They already hired your competitor." },
  { icon: Mail, title: "Drowning in Emails", body: "2 hours every morning sorting your inbox. Half of it doesn't need you." },
  { icon: Copy, title: "Manual Data Entry", body: "Same info copied 4 times, email to spreadsheet to CRM to invoice. It's 2026." },
  { icon: Bell, title: "Forgotten Follow-Ups", body: "That prospect from last week? That unpaid invoice? Still on a sticky note somewhere." },
  { icon: Users, title: "You're the Bottleneck", body: "Your team keeps asking: Where's that template? What's the process? How do I do X?" },
  { icon: HelpCircle, title: "AI Feels Too Complicated", body: "You've tried ChatGPT. You've watched the videos. Connecting it all together? That's where you got stuck." },
];

const automations = [
  { icon: Zap, title: "Instant Lead Response", body: "New lead → AI responds in 60 seconds → qualifies → books a call. You wake up to appointments." },
  { icon: Mail, title: "Smart Email Management", body: "AI reads, drafts replies, flags urgent ones, files the rest. 200 emails/day becomes 10." },
  { icon: UserPlus, title: "Automated Onboarding", body: "New client → welcome email, contract, intake form, and calendar booking sent automatically." },
  { icon: BarChart3, title: "Self-Updating CRM", body: "Every call, email, and meeting logged. Pipeline always accurate. Zero manual entry." },
  { icon: Send, title: "Content on Autopilot", body: "AI writes posts in your brand voice, schedules across platforms, sends weekly reports." },
  { icon: CreditCard, title: "Auto Invoicing", body: "Project done → invoice sent → payment tracked → overdue reminder fired. Cash flow on autopilot." },
  { icon: Briefcase, title: "Daily Briefing", body: "8am every day: new leads, revenue, tasks, and what needs your attention. Your personal chief of staff." },
  { icon: FileText, title: "Team Automation", body: "New hire → docs sent. Client assigned → team notified. Report due → auto-generated." },
];

const stats = [
  { value: "60s", label: "Lead Response", desc: "vs 24+ hours manually" },
  { value: "10+ hrs", label: "Saved Weekly", desc: "Per business owner" },
  { value: "3x", label: "More Conversions", desc: "Lead-to-call rate" },
  { value: "$0", label: "Software Fees", desc: "Self-hosted & open-source" },
];

const toolGrid = [
  ["Gmail", "Outlook", "Google Sheets", "Excel"],
  ["HubSpot", "Salesforce", "Pipedrive", "Zoho"],
  ["Slack", "WhatsApp", "Telegram", "SMS"],
  ["Stripe", "QuickBooks", "Xero", "PayPal"],
  ["Shopify", "WordPress", "Calendly", "Notion"],
  ["Facebook Ads", "Google Ads", "LinkedIn", "Instagram"],
];

const goodFit = [
  "Spending 10+ hours/week on repetitive tasks",
  "2-50 employees, ready to scale without hiring",
  "Sales teams losing leads to slow follow-up",
  "Service businesses drowning in onboarding",
  "Tried Zapier/Make and hit a wall",
];

const notFit = [
  "You want a generic chatbot",
  "You're looking for the cheapest option",
  "You don't have a business yet",
];

const _packages = [
  {
    name: "Starter", price: "$499", tag: null,
    features: ["1 custom workflow", "AI-powered", "Full setup & training", "14-day support"],
    perfect: "Your #1 time-waster, eliminated",
  },
  {
    name: "Growth", price: "$1,499", tag: "Most Popular",
    features: ["3 custom workflows", "Business process mapping", "AI agents integrated", "30-day priority support", "48-hour turnaround"],
    perfect: "Core operations automated",
  },
  {
    name: "Enterprise", price: "$3,999", tag: null,
    features: ["Unlimited workflows", "Complete automation", "90-day dedicated support", "Monthly strategy calls", "Ongoing optimization"],
    perfect: "Business on autopilot",
  },
];

const faqs = [
  { q: "I'm not technical. Is this for me?", a: "That's exactly who this is for. You tell us what's eating your time. We make it stop." },
  { q: "How is this different from Zapier?", a: "More powerful, more flexible, self-hosted. Your data stays yours. No monthly software fees." },
  { q: "How fast do I see results?", a: "Most clients have their first automation running within 48 hours." },
  { q: "What if I need changes later?", a: "We train you on simple tweaks. For bigger changes, we're a message away." },
  { q: "Is my data safe?", a: "Everything runs on your server. Your data never touches a third-party cloud." },
  { q: "What if something breaks?", a: "All setups include support. If it breaks, we fix it. That's the deal." },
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

export default function N8nWorkflows() {
  return (
    <PageTransition>
      <SEO title="AI Workflow Automation | n8n Experts, Autoploy" description="Automate lead follow-ups, data entry, email sequences, and internal workflows with custom n8n automations. Built once, runs forever." />
      <div className="pt-28 pb-24 md:pt-36 md:pb-32 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <Link href="/services" className="inline-flex items-center text-base text-gray-500 hover:text-primary mb-10 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" /> Services
            </Link>
          </FadeIn>

          <FadeIn className="text-center mb-24">
            <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
              <span className="text-sm text-primary font-medium tracking-wide uppercase">Powered by n8n</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">AI-Powered Automation</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">
              Stop Losing Customers to Tasks You Shouldn't Be Doing
            </h1>
            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
              We build AI-powered systems that handle your emails, follow-ups, and data entry, so you focus on revenue.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20AI%20workflow%20automations%20(n8n)." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
            <p className="text-sm text-gray-500">15-minute call. We'll find at least 3 tasks AI can handle today.</p>
            <p className="text-sm text-gray-500 mt-3">Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide</p>
            <TrustpilotBadge />
          </FadeIn>

          <FadeIn className="mb-28">
            <p className="text-sm text-red-400 font-medium tracking-widest uppercase mb-3 text-center">Pain Points</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Sound Familiar?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {painPoints.map((item) => (
                <div key={item.title} className="card-elevated p-7">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <div className="max-w-3xl mx-auto text-center">
              <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3">What We Do</p>
              <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-6">We Build Systems That Kill Your Busywork</h2>
              <p className="text-base text-gray-400 leading-relaxed">We don't sell software. We learn how your business runs and build custom workflows that handle the repetitive stuff, lead follow-up, email, onboarding, invoicing, reporting, running 24/7. Built on n8n, trusted by 50,000+ companies. Not a template. Not a chatbot. A system built around <span className="text-gray-900">your</span> operations.</p>
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Solutions</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Automations Owners Actually Ask For</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {automations.map((item) => (
                <div key={item.title} className="card-elevated p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Real Results</h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
              {stats.map((s) => (
                <div key={s.label} className="card-elevated p-6 text-center">
                  <p className="text-3xl font-bold text-primary mb-2">{s.value}</p>
                  <h3 className="text-sm font-semibold text-gray-900 mb-1">{s.label}</h3>
                  <p className="text-xs text-gray-500">{s.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <HowItWorksSection steps={[
              {
                step: "01",
                title: "Free Audit (15 min)",
                desc: "Quick call. We map your workflow and find 3+ tasks to automate immediately.",
                visual: <BarVisual items={[
                  { label: "Manual data entry", value: "12h/wk", pct: 100 },
                  { label: "Copy-paste between tools", value: "8h/wk", pct: 67 },
                  { label: "Report generation", value: "6h/wk", pct: 50 },
                  { label: "Invoice processing", value: "5h/wk", pct: 42 },
                ]} summary="31 hrs/week of automatable work found" />,
              },
              {
                step: "02",
                title: "We Design Your System",
                desc: "Custom blueprint, what gets automated, how it connects. You approve before we build.",
                visual: <FlowVisual inputLabel="Your Tasks" nodes={["Blueprint", "Approval"]} outputLabel="Built System" />,
              },
              {
                step: "03",
                title: "We Build & Test",
                desc: "We build it, test end-to-end, integrate with your tools. You don't touch anything technical.",
                visual: <TimelineVisual milestones={[
                  { label: "Blueprint", sub: "Day 1", done: true },
                  { label: "Build", sub: "Day 2–4", done: true },
                  { label: "Test", sub: "Day 5", active: true },
                  { label: "Go Live", sub: "Day 6" },
                ]} />,
              },
              {
                step: "04",
                title: "Go Live",
                desc: "Automations go live. We walk you through everything and provide ongoing support.",
                visual: <MetricVisual items={[
                  { value: "31h", label: "Saved/Week" },
                  { value: "1,000+", label: "Integrations" },
                  { value: "0", label: "Manual Work" },
                  { value: "24/7", label: "Runs Itself" },
                ]} />,
              },
            ]} />
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-3 text-center">Works With Your Tools</h2>
            <p className="text-base text-gray-500 text-center mb-14">1,000+ integrations. If you use it, we can automate it.</p>
            <div className="max-w-3xl mx-auto space-y-3">
              {toolGrid.map((row, i) => (
                <div key={i} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {row.map((tool) => (
                    <div key={tool} className="card-elevated py-3 px-4 text-center">
                      <span className="text-sm font-medium text-gray-600">{tool}</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Who This Is For</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="card-elevated p-8">
                <h3 className="text-lg font-semibold text-green-400 mb-6 flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Great fit</h3>
                <div className="space-y-3">
                  {goodFit.map((item) => (<div key={item} className="flex items-start gap-3"><Check className="w-4 h-4 text-green-400 shrink-0 mt-0.5" /><span className="text-sm text-gray-600">{item}</span></div>))}
                </div>
              </div>
              <div className="card-elevated p-8">
                <h3 className="text-lg font-semibold text-red-400 mb-6 flex items-center gap-2"><X className="w-5 h-5" /> Not for you</h3>
                <div className="space-y-3">
                  {notFit.map((item) => (<div key={item} className="flex items-start gap-3"><X className="w-4 h-4 text-red-400 shrink-0 mt-0.5" /><span className="text-sm text-gray-600">{item}</span></div>))}
                </div>
              </div>
            </div>
          </FadeIn>


          <FadeIn className="mb-28">
            <GoogleReviewsMarquee />
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-10">FAQ</h2>
            <div className="max-w-2xl">{faqs.map((faq, i) => (<FAQItem key={i} q={faq.q} a={faq.a} />))}</div>
          </FadeIn>

          <FadeIn>
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.06),transparent_60%)]" />
                <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5">You're Working Too Hard on Things That Don't Need You</h2>
            <p className="text-gray-500 text-lg mb-10 max-w-md mx-auto">Let AI handle the busywork. You handle the business.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20AI%20workflow%20automations%20(n8n)." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
            <p className="text-sm text-gray-400">15 minutes. No commitment. No jargon.</p>
          
                </div>
              </div>
          </FadeIn>
        </div>
      </div>
    </PageTransition>
  );
}

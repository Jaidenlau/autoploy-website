import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, Target, Mail, MessageSquare, Linkedin, BarChart3, FileSpreadsheet, Users, Building2 } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";
import { SEO } from "@/components/SEO";

const BASE = import.meta.env.BASE_URL;

const deliverables = [
  "ICP-based lead discovery across LinkedIn, Reddit, Google & more",
  "Every lead delivered into a live Google Sheet you can always access",
  "Automated email outreach sequences with follow-ups",
  "LinkedIn direct message automation",
  "SMS outreach campaigns via Twilio",
  "Real-time lead status tracking and reply detection",
  "Custom filters: industry, job title, company size, location",
  "De-duplication and bounce filtering built in",
  "Auto-pause outreach when a lead replies, you take it from there",
  "30-day support and optimization included",
];

const useCases = [
  { icon: Building2,       label: "B2B Sales Teams" },
  { icon: Target,          label: "SaaS & Tech Companies" },
  { icon: Users,           label: "Recruiting & Staffing" },
  { icon: Mail,            label: "Marketing Agencies" },
  { icon: FileSpreadsheet, label: "Real Estate & Property" },
  { icon: BarChart3,       label: "Service Businesses" },
];

const stats = [
  { value: "1,000+", label: "Leads Found Per Day",     desc: "Continuously sourced leads matching your exact ICP criteria" },
  { value: "3",      label: "Outreach Channels",        desc: "Email, LinkedIn, and SMS, all running simultaneously" },
  { value: "Auto",   label: "Set Once, Runs Forever",   desc: "The system keeps finding and reaching out while you focus elsewhere" },
];

const faqs = [
  { q: "How do you find leads?", a: "We use a combination of data APIs, web scrapers, and enrichment tools to source leads from LinkedIn, Apollo, Reddit, Google, and other platforms, all filtered by your target criteria." },
  { q: "Can I review leads before outreach starts?", a: "Yes. Every lead goes into your Google Sheet first. You can review, flag, or mark contacts as 'do not contact' before any messages are sent." },
  { q: "What channels do you automate?", a: "Email, SMS (via Twilio), and LinkedIn direct messages. We can run one channel or all three depending on your audience and preference." },
  { q: "Will this get flagged as spam?", a: "We follow best practices, warmup schedules, daily sending limits, unsubscribe handling, and personalized copy. Outreach is paced to land in inboxes, not spam folders." },
  { q: "How quickly can this be set up?", a: "Most systems are live within 1–2 weeks from our first call. Scope and channel complexity determine the exact timeline." },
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

const pastProjectScreenshots = [
  {
    title: "BRO Clinics, Public Patient Intent Signals",
    desc: "Automated lead feed pulling location-based patient intent signals from Reddit, Facebook, and Nextdoor, filtered by city and intent type, delivered daily into a live sheet.",
    img: `${BASE}leadgen-sheet-1.png`,
  },
  {
    title: "SFG Capital, IEEPA / Tariffs Prospect Pipeline",
    desc: "24,539 total prospects sourced and tiered. Outreach status tracked across direct, email, and phone channels, all automated and visible in a single dashboard.",
    img: `${BASE}leadgen-dashboard.png`,
  },
  {
    title: "TONGAL AI, Sales Tracking Engine",
    desc: "Priority-ranked lead database with company descriptions, industry verticals, trend tags, and outreach status, continuously updated and color-coded for the sales team.",
    img: `${BASE}leadgen-sheet-2.png`,
  },
];

export default function LeadGenOutreach() {
  return (
    <PageTransition>
      <SEO
        title="Automated Lead Gen & Outreach Systems | Autoploy"
        description="We build systems that find your ideal leads, populate a live Google Sheet, and automatically reach out via email, LinkedIn, and SMS, all on autopilot."
      />
      <div className="pt-28 pb-24 md:pt-36 md:pb-32 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <FadeIn>
            <Link href="/services" className="inline-flex items-center text-base text-gray-500 hover:text-primary mb-10 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" /> Services
            </Link>
          </FadeIn>

          {/* Hero */}
          <FadeIn className="text-center mb-24">
            <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
              <span className="text-sm text-primary font-medium tracking-wide uppercase">Lead Generation & Outreach</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">Email · LinkedIn · SMS</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.02] mb-8 max-w-4xl mx-auto">
              10X your business with 10x the leads.
            </h1>
            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-3xl mx-auto">
              We build a system that finds leads matching your exact target audience, populates a live Google Sheet you can always refer to, and automatically sends personalized outreach across email, LinkedIn, and SMS.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                Book a FREE Strategy Call
              </a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20Lead%20Gen%20%26%20Outreach%20Systems." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full bg-gray-900 text-white font-semibold text-lg hover:bg-black transition-all">
                Message Us on WhatsApp
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-3">Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide</p>
            <TrustpilotBadge />
          </FadeIn>

          {/* Use Cases */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Who It's For</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Works for any business that sells</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {useCases.map((item) => (
                <div key={item.label} className="card-elevated p-7 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-base font-medium text-gray-900">{item.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Deliverables */}
          <FadeIn className="mb-28">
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
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20Lead%20Gen%20%26%20Outreach%20Systems." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full bg-gray-900 text-white font-semibold text-lg hover:bg-black transition-all">
                Message Us on WhatsApp
              </a>
            </div>
          </FadeIn>

          {/* Past Work, Screenshots (moved here, after deliverables) */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Real Client Work</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5 text-center">What Our Systems Look Like in Practice</h2>

            <div className="bg-amber-50 border border-amber-200 rounded-xl px-6 py-4 mb-12 max-w-3xl mx-auto">
              <p className="text-sm text-amber-800 leading-relaxed text-center">
                <span className="font-semibold">Note:</span> Because most of this process is already automated, the only thing we can show is the Google Sheet where clients can refer to the feeds.
              </p>
            </div>

            <div className="space-y-6">
              {pastProjectScreenshots.map((project, i) => (
                <FadeIn key={project.title} delay={i * 0.07}>
                  <div className="card-elevated overflow-hidden">
                    <div className="relative overflow-hidden bg-gray-100" style={{ maxHeight: "340px" }}>
                      <img src={project.img} alt={project.title} className="w-full object-cover object-top" />
                    </div>
                    <div className="p-7">
                      <h3 className="text-lg font-bold text-gray-900 mb-2">{project.title}</h3>
                      <p className="text-gray-500 text-sm leading-relaxed">{project.desc}</p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </FadeIn>

          {/* How It Works */}
          <FadeIn className="mb-28">
            <HowItWorksSection steps={[
              {
                step: "01",
                title: "Tell Us Your ICP",
                desc: "Share your ideal customer profile, industry, job title, company size, geography, or any signal that matters. The more specific, the better the leads.",
                visual: <BarVisual items={[
                  { label: "Manual prospecting", value: "15h/wk", pct: 100 },
                  { label: "Email follow-ups", value: "10h/wk", pct: 67 },
                  { label: "LinkedIn outreach", value: "8h/wk", pct: 53 },
                  { label: "CRM updates", value: "5h/wk", pct: 33 },
                ]} summary="38 hrs/week of manual work automated" />,
              },
              {
                step: "02",
                title: "We Build the Lead Engine",
                desc: "We configure scrapers, data APIs, and enrichment tools that continuously find new prospects matching your criteria across LinkedIn, Apollo, Reddit, Google, and more.",
                visual: <FlowVisual inputLabel="Your ICP" nodes={["LinkedIn", "Apollo", "Google"]} outputLabel="1,000+ Leads" />,
              },
              {
                step: "03",
                title: "Leads Flow Into Your Sheet",
                desc: "Every lead gets added to a Google Sheet in real-time, name, company, contact details, source, and any qualifying data. You always have full visibility.",
                visual: <TimelineVisual milestones={[
                  { label: "Found", sub: "Real-time", done: true },
                  { label: "Enriched", sub: "Auto", done: true },
                  { label: "In Sheet", sub: "Live", active: true },
                  { label: "Outreach", sub: "Scheduled" },
                ]} />,
              },
              {
                step: "04",
                title: "Outreach Runs Automatically",
                desc: "Personalized emails, LinkedIn messages, and SMS go out on a schedule. When someone replies, outreach pauses and you're notified to take over the conversation.",
                visual: <MetricVisual items={[
                  { value: "1,000+", label: "Leads/Day" },
                  { value: "3", label: "Channels" },
                  { value: "Auto", label: "Pauses on Reply" },
                  { value: "0", label: "Manual Work" },
                ]} />,
              },
            ]} />
          </FadeIn>

          {/* Stats */}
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

          {/* Bottom CTA */}
          <FadeIn>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.06),transparent_60%)]" />
              <div className="relative z-10">
                <p className="text-sm text-primary font-medium tracking-widest uppercase mb-4">Limited Availability</p>
                <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5">Ready to fill your pipeline automatically?</h2>
                <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Book a call and we'll scope your lead gen system, no commitment required.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                    Book a FREE Strategy Call
                  </a>
                  <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20Lead%20Gen%20%26%20Outreach%20Systems." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full bg-gray-900 text-white font-semibold text-lg hover:bg-black transition-all">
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

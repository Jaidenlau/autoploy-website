import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, PenTool, Target, Zap, TrendingUp, FileText, Mail, Globe, BookOpen } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";
import { SEO } from "@/components/SEO";

const pillTags = [
  { icon: Globe, text: "Websites & landing pages that convert visitors into buyers" },
  { icon: Mail, text: "Sales email sequences that get replies and close deals" },
  { icon: BookOpen, text: "Case studies that build trust and prove your results" },
];

const deliverables = [
  "Full audit of your existing copy, brand voice, and past campaigns",
  "AI system trained on YOUR materials, not generic templates",
  "Website & landing page copy written and refined for your funnel",
  "Sales email sequences tested for open rates and conversions",
  "Case studies that tell your clients' success stories compellingly",
  "Funnel strategy embedded into every piece of copy",
  "Multiple rounds of testing and refinement against your goals",
  "Copy that stays on-mission, every line serves a purpose",
  "30-day support for revisions and iteration",
  "Full documentation of your AI copywriting system",
];

const copyTypes = [
  {
    icon: Globe,
    title: "Websites & Landing Pages",
    desc: "Homepage, service pages, and landing pages written to convert, trained on your voice, tested against your goals.",
  },
  {
    icon: Mail,
    title: "Sales Email Sequences",
    desc: "Cold outreach, nurture sequences, and follow-up campaigns that get replies and move prospects toward a decision.",
  },
  {
    icon: BookOpen,
    title: "Case Studies",
    desc: "In-depth client success stories that build credibility, answer objections, and close deals before the sales call.",
  },
  {
    icon: FileText,
    title: "Funnel Copy",
    desc: "Every touchpoint in your funnel, ads, opt-in pages, thank-you pages, upsell sequences, aligned to one mission.",
  },
];

const audiences = [
  {
    icon: Target,
    title: "Founders & Startups",
    desc: "Get copy that sounds like you, not like a generic AI tool, from day one",
  },
  {
    icon: TrendingUp,
    title: "Marketing Teams",
    desc: "Scale your content output without scaling headcount or losing brand voice",
  },
  {
    icon: Zap,
    title: "E-commerce Brands",
    desc: "Product pages, email flows, and ad copy that drives revenue on autopilot",
  },
  {
    icon: PenTool,
    title: "Agencies",
    desc: "Deliver high-quality copy for multiple clients without burning out your team",
  },
];

const stats = [
  { value: "100%", label: "Brand Voice Match", desc: "Trained on YOUR existing content, not generic templates" },
  { value: "Multi", label: "Rounds of Testing", desc: "We refine until the copy is actually doing its job" },
  { value: "0", label: "Generic Filler", desc: "Every line is written with conversion and mission in mind" },
];

const faqs = [
  {
    q: "How do you make sure the copy sounds like me?",
    a: "We start by auditing everything you've already written, emails, website, social posts, sales calls. We use that to train the AI system on your voice, your patterns, and the way you communicate. The result sounds like you on your best day.",
  },
  {
    q: "What makes your AI copywriting different from just using ChatGPT?",
    a: "ChatGPT writes generic copy. Our system is specifically trained on your brand, your audience, your past wins, and your mission. We also focus heavily on funnel logic, every piece of copy is built to move someone toward a decision.",
  },
  {
    q: "How do you ensure the copy actually converts?",
    a: "We don't just write and deliver. We go through multiple rounds of testing and refinement during the build process, checking that the copy aligns with your funnel goals, answers real objections, and serves your mission.",
  },
  {
    q: "What materials do you need from me?",
    a: "Anything you have, past emails, your website, case studies, sales call recordings, social posts. The more you give us, the better the system gets trained to sound like you.",
  },
  {
    q: "Can you write copy for a new brand with no existing materials?",
    a: "Yes. We run a brand voice discovery session to extract your voice, values, and positioning, then build the system from there.",
  },
  {
    q: "Do I own the copy?",
    a: "Completely. Everything we write is yours to use, modify, and deploy however you like.",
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

export default function AICopywriting() {
  return (
    <PageTransition>
      <SEO title="AI Copywriting Systems | Websites, Emails & Funnels, Autoploy" description="AI copywriting trained on your brand voice, websites, landing pages, sales emails, and case studies written to convert. Tested and refined until it works." />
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
              <span className="text-sm text-primary font-medium tracking-wide uppercase">AI Copywriting · Trained On Your Brand</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">Tested Until It Converts</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">
              Copy that sounds like you and sells like crazy.
            </h1>

            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
              Websites, landing pages, sales emails, and case studies, written by AI trained on your voice, your materials, and your mission. Refined until it converts.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                Book a FREE Strategy Call
              </a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20AI%20copywriting%20service." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                Message Us on WhatsApp
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide
            </p>
            <TrustpilotBadge />
          </FadeIn>

          {/* WHAT WE WRITE */}
          <FadeIn className="mb-28">
            <div className="text-center mb-14">
              <p className="text-sm text-primary font-medium mb-4 tracking-wide uppercase">
                What We Write
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Every type of copy your funnel needs
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                We don't just write words, we build a system trained on your brand that produces copy aligned to your mission at every step of the funnel.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-14 max-w-3xl mx-auto">
              {copyTypes.map((ct) => (
                <div key={ct.title} className="card-elevated p-7">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                    <ct.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{ct.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{ct.desc}</p>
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
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20AI%20copywriting%20service." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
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
                title: "We Audit Your Existing Content",
                desc: "We collect everything you've written, emails, website, social posts, recordings. This is how we learn your voice.",
                visual: <BarVisual items={[
                  { label: "Emails & sequences", value: "High value", pct: 90 },
                  { label: "Website & landing pages", value: "Critical", pct: 100 },
                  { label: "Social media posts", value: "Voice signals", pct: 75 },
                  { label: "Sales call recordings", value: "Gold", pct: 85 },
                ]} summary="Your voice captured & systemized" />,
              },
              {
                step: "02",
                title: "We Train the AI on Your Brand",
                desc: "Your materials become the training foundation. The AI learns your patterns, tone, objection handling, and mission.",
                visual: <FlowVisual inputLabel="Your Content" nodes={["Voice Training", "Funnel Logic", "Mission Alignment"]} outputLabel="Brand Model ✓" />,
              },
              {
                step: "03",
                title: "We Write, Test & Refine",
                desc: "We generate copy across all your assets, then spend significant time testing and refining against your conversion goals.",
                visual: <TimelineVisual milestones={[
                  { label: "Draft", sub: "Week 1", done: true },
                  { label: "Review", sub: "Week 2", done: true },
                  { label: "Test & Refine", sub: "Week 3", active: true },
                  { label: "Deliver", sub: "Week 4" },
                ]} />,
              },
              {
                step: "04",
                title: "Copy That Performs",
                desc: "Every asset delivered, documented, and ready to deploy. The system keeps producing as your brand grows.",
                visual: <MetricVisual items={[
                  { value: "100%", label: "Your Voice" },
                  { value: "Multi", label: "Rounds Refined" },
                  { value: "0", label: "Generic Filler" },
                  { value: "Yours", label: "You Own It" },
                ]} />,
              },
            ]} />
          </FadeIn>

          {/* Past Client Work */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Real Client Results</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5 text-center">What we've built for clients like you</h2>
            <p className="text-gray-500 text-center max-w-xl mx-auto mb-12">Real AI copywriting systems deployed for real businesses, no fluff, no fake metrics.</p>
            <div className="grid md:grid-cols-2 gap-5 mb-8">
              {[
                { client: "SFG Capital, ERC & Tariff Firm", title: "AI Copywriting + Concierge Website", metric: "Full animated website with Higgs field effects + 'Ask the Concierge' AI chatbot trained on services, FAQs, and qualification criteria.", tags: ["Website Build", "Chatbot", "Animations"] },
                { client: "E-commerce & Service Businesses", title: "AI Copywriting + Customer Service System", metric: "80% of customer queries resolved automatically. Ad copy, email sequences, and landing pages produced on demand in the client's brand voice.", tags: ["Email Sequences", "Brand Voice", "Customer Service AI"] },
                { client: "SaaS Startup", title: "Landing Page Copy System", metric: "AI trained on 50+ winning SaaS landing pages and the client's product, produces variant copy for A/B testing in under 10 minutes per test.", tags: ["SaaS", "Landing Pages", "A/B Testing"] },
                { client: "B2B Agency", title: "Case Study & Proposal Generator", metric: "Turns client results and project notes into polished case studies and pitch proposals in 20 minutes, ready for outreach.", tags: ["Case Studies", "Proposals", "B2B"] },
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
              <Link href="/past-projects?category=ai-copywriting" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 text-gray-700 font-medium text-sm hover:border-primary hover:text-primary transition-colors">
                View all AI Copywriting projects →
              </Link>
            </div>
          </FadeIn>

          {/* STATS */}
          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">What Sets Our Copy Apart</h2>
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
                <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Book your strategy call and we'll show you exactly how we'd build your AI copywriting system.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                    Book a FREE Strategy Call
                  </a>
                  <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20AI%20copywriting%20service." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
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

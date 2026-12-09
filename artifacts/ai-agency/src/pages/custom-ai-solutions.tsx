import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, Lightbulb, Cog, Rocket, HeartHandshake, Target, Puzzle } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";
import { BastienProjectShowcase } from "@/components/BastienProjectShowcase";
import { BastienBookingBotShowcase } from "@/components/BastienBookingBotShowcase";

import { SEO } from "@/components/SEO";
const deliverables = [
  "Free consultation call to understand your challenge",
  "Feasibility assessment, we tell you honestly what's possible",
  "Custom architecture designed for your specific use case",
  "End-to-end build, from prototype to production",
  "Integration with your existing tools and workflows",
  "Testing and refinement until it's exactly right",
  "Full documentation and handover",
  "Training for your team on how to use it",
  "Post-launch support and iteration",
  "Ongoing partnership if you need it",
];

const whatWeHelp = [
  { icon: Lightbulb, label: "AI ideas you're not sure are possible" },
  { icon: Cog, label: "Complex automation challenges" },
  { icon: Rocket, label: "MVP and prototype builds" },
  { icon: HeartHandshake, label: "AI strategy consulting" },
  { icon: Target, label: "Industry-specific AI solutions" },
  { icon: Puzzle, label: "Connecting AI to legacy systems" },
];

const stats = [
  { value: "Free", label: "Initial Consultation", desc: "We assess your idea and tell you what's possible, no cost" },
  { value: "100%", label: "Custom Built", desc: "Every solution is designed from scratch for your needs" },
  { value: "Honest", label: "Feasibility First", desc: "We only build what we know will work for you" },
];

const faqs = [
  { q: "I have an AI idea but I'm not sure if it's possible. Can you help?", a: "That's exactly what we're here for. Book a free consultation and we'll assess your idea honestly, what's possible, what's not, and what the best approach would be." },
  { q: "How much does a custom AI solution cost?", a: "It depends entirely on the scope. Simple tools might be a few hundred dollars, complex systems more. We always give you a clear quote before any work begins." },
  { q: "Do I need to know anything about AI?", a: "Not at all. You bring the business problem, we bring the AI expertise. We handle all the technical work." },
  { q: "How long does a custom project take?", a: "Simple solutions can be done in days. More complex builds typically take 1-3 weeks. We'll give you a realistic timeline during our consultation." },
  { q: "What if my idea doesn't work out?", a: "We'll tell you upfront during the consultation. We'd rather be honest and save you money than build something that won't deliver value." },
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

export default function CustomAISolutions() {
  return (
    <PageTransition>
      <SEO title="Custom AI Solutions For Business | Built To Your Specs, Autoploy" description="Need something specific? We build custom AI tools, competitor trackers, campaign generators, data pipelines, tailored to exactly how your business works." />
      <div className="pt-28 pb-24 md:pt-36 md:pb-32 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn><Link href="/services" className="inline-flex items-center text-base text-gray-500 hover:text-primary mb-10 transition-colors"><ArrowLeft className="w-5 h-5 mr-2" /> Services</Link></FadeIn>

          <FadeIn className="text-center mb-24">
            <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
              <span className="text-sm text-primary font-medium tracking-wide uppercase">Custom builds</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">If you can imagine it, we can build it</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">Got an AI idea? Let's talk.</h1>
            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-3xl mx-auto">Got a unique AI idea or challenge? We'll assess what you need, figure out the best approach, and build it for you, no matter how custom.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20Custom%20AI%20Solutions." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
            <p className="text-sm text-gray-500 mt-3">Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide</p>
            <TrustpilotBadge />
          </FadeIn>

          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">How We Help</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">What We Can Build For You</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {whatWeHelp.map((item) => (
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
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20Custom%20AI%20Solutions." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <HowItWorksSection steps={[
              {
                step: "01",
                title: "Free Consultation",
                desc: "Tell us your idea. We'll assess feasibility, discuss approaches, and give you honest feedback.",
                visual: <BarVisual items={[
                  { label: "Use-case viability", value: "Assessed", pct: 100 },
                  { label: "Data & infrastructure", value: "Reviewed", pct: 75 },
                  { label: "Integration complexity", value: "Mapped", pct: 60 },
                  { label: "Timeline & budget", value: "Quoted", pct: 40 },
                ]} summary="Full picture in under 30 minutes" />,
              },
              {
                step: "02",
                title: "Proposal & Plan",
                desc: "If it's a go, we design the architecture, give you a clear quote, and set a realistic timeline.",
                visual: <FlowVisual inputLabel="Your Idea" nodes={["Assessment", "Architecture"]} outputLabel="Clear Quote" />,
              },
              {
                step: "03",
                title: "We Build It",
                desc: "Our team builds your custom solution with regular progress updates and feedback loops.",
                visual: <TimelineVisual milestones={[
                  { label: "Spec", sub: "Week 1", done: true },
                  { label: "Build", sub: "Week 2–3", done: true },
                  { label: "Review", sub: "Week 4", active: true },
                  { label: "Delivered", sub: "Week 5" },
                ]} />,
              },
              {
                step: "04",
                title: "Launch & Support",
                desc: "We deploy, train your team, and provide ongoing support to make sure everything runs smoothly.",
                visual: <MetricVisual items={[
                  { value: "Custom", label: "Built for You" },
                  { value: "Fully", label: "Yours to Own" },
                  { value: "Docs", label: "Included" },
                  { value: "30-day", label: "Support" },
                ]} />,
              },
            ]} />
          </FadeIn>

          <FadeIn>
            <BastienProjectShowcase />
            <BastienBookingBotShowcase />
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
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5">Have an AI idea? Let's make it real.</h2>
            <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Book a free consultation. We'll tell you what's possible and how we'd build it, no commitment.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20Custom%20AI%20Solutions." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
          
                </div>
              </div>
          </FadeIn>
        </div>
      </div>
    </PageTransition>
  );
}

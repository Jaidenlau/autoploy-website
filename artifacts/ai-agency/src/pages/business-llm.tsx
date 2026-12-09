import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, Lock, MessageSquare, Sliders, BarChart3, Shield, Globe } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";

import { SEO } from "@/components/SEO";
const deliverables = [
  "Custom LLM fine-tuned on your proprietary business data",
  "Private deployment, your data never touches external servers",
  "Brand-consistent AI personality and tone of voice",
  "Integration with Slack, CRM, email, and your existing tools",
  "Ongoing model management and optimization",
  "Access controls and permission management",
  "Custom training pipeline for continuous improvement",
  "API access for your development team",
  "Performance monitoring and analytics dashboard",
  "30-day support and tuning included",
];

const useCases = [
  { icon: MessageSquare, label: "Internal company chatbot" },
  { icon: Lock, label: "Secure document analysis" },
  { icon: Sliders, label: "Custom content generation" },
  { icon: BarChart3, label: "Business intelligence assistant" },
  { icon: Shield, label: "Compliance-safe AI interactions" },
  { icon: Globe, label: "Customer-facing AI experiences" },
];

const stats = [
  { value: "Private", label: "Fully Private Deployment", desc: "Your data stays on your infrastructure, always" },
  { value: "Your Voice", label: "Brand-Consistent AI", desc: "Fine-tuned to speak exactly like your company" },
  { value: "Unlimited", label: "No Per-Query Costs", desc: "Your own LLM means no token limits or usage fees" },
];

const faqs = [
  { q: "What does 'fine-tuned on our data' mean?", a: "We take a powerful base model and train it further using your company's documents, communications, and knowledge. This makes it an expert in your specific business." },
  { q: "Is our data safe?", a: "Yes. We deploy the model on your own infrastructure. Your data never leaves your servers and is never used to train any external models." },
  { q: "How is this different from just using ChatGPT?", a: "ChatGPT is a general-purpose tool that doesn't know your business. A custom LLM is trained on your data, speaks your brand voice, and is privately deployed with no data leakage." },
  { q: "Can it integrate with our existing tools?", a: "Absolutely. We integrate with Slack, Teams, CRM systems, email, databases, and any tool with an API." },
  { q: "How long does it take to build?", a: "Typically 2-4 weeks depending on the amount of training data and complexity of integrations. We provide a clear timeline during our consultation." },
  { q: "Can we update the model over time?", a: "Yes. We set up training pipelines so you can continuously improve the model as your business evolves and new data becomes available." },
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

export default function BusinessLLM() {
  return (
    <PageTransition>
      <SEO title="Business LLM Solutions | Custom AI Models, Autoploy" description="Custom language models trained on your business data. Private, secure, and tailored to your specific needs." />
      <div className="pt-28 pb-24 md:pt-36 md:pb-32 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn><Link href="/services" className="inline-flex items-center text-base text-gray-500 hover:text-primary mb-10 transition-colors"><ArrowLeft className="w-5 h-5 mr-2" /> Services</Link></FadeIn>

          <FadeIn className="text-center mb-24">
            <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
              <span className="text-sm text-primary font-medium tracking-wide uppercase">Your own AI model</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">Private & brand-consistent</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">Your business deserves its own AI.</h1>
            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-3xl mx-auto">A custom large language model fine-tuned on your proprietary data. Privately deployed, brand-consistent, and seamlessly integrated into the tools your team already uses.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20building%20my%20own%20Business%20LLM." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
            <p className="text-sm text-gray-500 mt-3">Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide</p>
            <TrustpilotBadge />
          </FadeIn>

          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Use Cases</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">What You Can Build</h2>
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
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20building%20my%20own%20Business%20LLM." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <HowItWorksSection steps={[
              {
                step: "01",
                title: "Discovery & Data Assessment",
                desc: "We assess your data, understand your use case, and design the optimal model architecture.",
                visual: <BarVisual items={[
                  { label: "SOPs & Policies", value: "200+ docs", pct: 100 },
                  { label: "Call Transcripts", value: "150+ hrs", pct: 75 },
                  { label: "Product Documentation", value: "80+ pages", pct: 40 },
                  { label: "Customer FAQs", value: "500+ items", pct: 50 },
                ]} summary="Your knowledge base, ready to fine-tune" />,
              },
              {
                step: "02",
                title: "Fine-Tuning & Training",
                desc: "We fine-tune a powerful base model on your proprietary data to create your custom business LLM.",
                visual: <FlowVisual inputLabel="Your Data" nodes={["Fine-Tuning", "Validation"]} outputLabel="Custom LLM" />,
              },
              {
                step: "03",
                title: "Deploy & Integrate",
                desc: "Your LLM is deployed on your infrastructure and integrated with Slack, CRM, email, or any tool you use.",
                visual: <TimelineVisual milestones={[
                  { label: "Train", sub: "Week 1–2", done: true },
                  { label: "Test", sub: "Week 3", done: true },
                  { label: "Deploy", sub: "Week 4", active: true },
                  { label: "Monitor", sub: "Ongoing" },
                ]} />,
              },
              {
                step: "04",
                title: "Optimize & Evolve",
                desc: "We monitor performance, gather feedback, and continuously improve your model over time.",
                visual: <MetricVisual items={[
                  { value: "Private", label: "Your Infra" },
                  { value: "∞", label: "No Token Limits" },
                  { value: "On-Brand", label: "Your Voice" },
                  { value: "Yours", label: "Forever" },
                ]} />,
              },
            ]} />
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
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5">Give your business its own AI brain.</h2>
            <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Book a call and we'll assess your data and design a custom LLM strategy, no commitment.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20building%20my%20own%20Business%20LLM." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
          
                </div>
              </div>
          </FadeIn>
        </div>
      </div>
    </PageTransition>
  );
}

import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, FileText, Search, Shield, BookOpen, Database, Users } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";

import { SEO } from "@/components/SEO";
const deliverables = [
  "Custom RAG pipeline built on your documents and data",
  "Secure ingestion of PDFs, Notion pages, Google Docs, and more",
  "AI that cites its sources, no hallucinations",
  "Role-based access control for sensitive information",
  "Natural language search across your entire knowledge base",
  "Integration with Slack, Teams, or your internal tools",
  "Automatic updates when your documents change",
  "Custom AI personality tuned to your brand voice",
  "Private deployment, your data never leaves your infrastructure",
  "30-day support and optimization included",
];

const useCases = [
  { icon: FileText, label: "Internal documentation Q&A" },
  { icon: Search, label: "Contract & legal research" },
  { icon: Shield, label: "Compliance & policy lookup" },
  { icon: BookOpen, label: "Employee onboarding assistant" },
  { icon: Database, label: "Technical knowledge base" },
  { icon: Users, label: "Customer support automation" },
];

const stats = [
  { value: "< 3s", label: "Average Response Time", desc: "Get answers from thousands of documents in seconds" },
  { value: "100%", label: "Source Citations", desc: "Every answer links back to the exact source document" },
  { value: "Private", label: "Your Data, Your Infrastructure", desc: "Nothing leaves your servers, fully private deployment" },
];

const faqs = [
  { q: "What file formats do you support?", a: "PDFs, Word docs, Google Docs, Notion pages, Confluence, text files, CSVs, and more. If it contains text, we can ingest it." },
  { q: "Is my data secure?", a: "Absolutely. We deploy on your infrastructure. Your data never leaves your servers and is never used to train any external models." },
  { q: "How accurate are the answers?", a: "RAG systems ground their answers in your actual documents and cite sources. This dramatically reduces hallucinations compared to general AI." },
  { q: "Can it handle multiple languages?", a: "Yes. Modern embedding models support multilingual content, so your RAG system works across languages." },
  { q: "How do updates work when we add new documents?", a: "We set up automatic ingestion pipelines. When you add or update a document, the knowledge base refreshes automatically." },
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

export default function RAGKnowledge() {
  return (
    <PageTransition>
      <SEO title="AI Knowledge Base Systems | Instant Answers From Your Docs, Autoploy" description="We build AI systems trained on your company docs so your team gets instant, accurate answers. Cut internal support tickets and training time." />
      <div className="pt-28 pb-24 md:pt-36 md:pb-32 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn><Link href="/services" className="inline-flex items-center text-base text-gray-500 hover:text-primary mb-10 transition-colors"><ArrowLeft className="w-5 h-5 mr-2" /> Services</Link></FadeIn>

          <FadeIn className="text-center mb-24">
            <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
              <span className="text-sm text-primary font-medium tracking-wide uppercase">AI-Powered Knowledge</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">Your docs, instant answers</span>
            </div>
            <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">Your entire knowledge base, one question away.</h1>
            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-3xl mx-auto">Custom AI that understands your business docs, SOPs, and data. Get instant, accurate answers from your own knowledge base, with source citations.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20RAG%20Knowledge%20Systems." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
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
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20RAG%20Knowledge%20Systems." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <HowItWorksSection steps={[
              {
                step: "01",
                title: "Send Us Your Documents",
                desc: "Share your docs, SOPs, policies, or connect your Notion/Drive. We handle the rest.",
                visual: <BarVisual items={[
                  { label: "SOPs & Procedures", value: "200+ docs", pct: 100 },
                  { label: "Training Materials", value: "100+ docs", pct: 50 },
                  { label: "Product & FAQs", value: "300+ pages", pct: 75 },
                  { label: "Company Policies", value: "50+ docs", pct: 25 },
                ]} summary="All knowledge searchable in seconds" />,
              },
              {
                step: "02",
                title: "We Build Your RAG Pipeline",
                desc: "We ingest, chunk, and embed your data into a custom knowledge base with retrieval-augmented generation.",
                visual: <FlowVisual inputLabel="Your Docs" nodes={["Ingest", "Embed", "Index"]} outputLabel="AI Search" />,
              },
              {
                step: "03",
                title: "Deploy & Integrate",
                desc: "Your AI knowledge assistant gets deployed and connected to Slack, Teams, or any tool your team uses.",
                visual: <TimelineVisual milestones={[
                  { label: "Ingest", sub: "Week 1", done: true },
                  { label: "Embed", sub: "Week 1", done: true },
                  { label: "Test", sub: "Week 2", active: true },
                  { label: "Deployed", sub: "Week 3" },
                ]} />,
              },
              {
                step: "04",
                title: "Continuously Improving",
                desc: "As you add new documents, the system updates automatically. We provide 30 days of support and tuning.",
                visual: <MetricVisual items={[
                  { value: "<1s", label: "Answer Time" },
                  { value: "Cited", label: "Sources Always" },
                  { value: "Auto", label: "Self-Updates" },
                  { value: "0", label: "IT Required" },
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
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5">Your team deserves instant answers.</h2>
            <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Book a call and we'll scope your knowledge base, no commitment required.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20RAG%20Knowledge%20Systems." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
          
                </div>
              </div>
          </FadeIn>
        </div>
      </div>
    </PageTransition>
  );
}

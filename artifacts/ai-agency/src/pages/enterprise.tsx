import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { SEO } from "@/components/SEO";
import {
  ArrowRight,
  Calendar,
  MessageCircle,
  ChevronDown,
  Database,
  Bot,
  Workflow,
  Server,
  Plug,
  GitBranch,
  Shield,
  Lock,
  Key,
  CheckCircle2,
} from "lucide-react";
import { useState } from "react";
import { useTranslation } from "react-i18next";

const capabilities = [
  {
    icon: Database,
    titleKey: "enterprise.cap1Title" as const,
    descKey: "enterprise.cap1Desc" as const,
    tags: ["LlamaIndex", "ChromaDB", "pgvector", "Weaviate"],
  },
  {
    icon: Bot,
    titleKey: "enterprise.cap2Title" as const,
    descKey: "enterprise.cap2Desc" as const,
    tags: ["LangChain", "CrewAI", "AutoGen", "Custom orchestration"],
  },
  {
    icon: Workflow,
    titleKey: "enterprise.cap3Title" as const,
    descKey: "enterprise.cap3Desc" as const,
    tags: ["n8n", "Apache Airflow", "Custom pipelines"],
  },
  {
    icon: Server,
    titleKey: "enterprise.cap4Title" as const,
    descKey: "enterprise.cap4Desc" as const,
    tags: ["Ollama", "vLLM", "HuggingFace", "Fine-tuning"],
  },
  {
    icon: Plug,
    titleKey: "enterprise.cap5Title" as const,
    descKey: "enterprise.cap5Desc" as const,
    tags: ["REST APIs", "Webhooks", "CRM", "ERP"],
  },
  {
    icon: GitBranch,
    titleKey: "enterprise.cap6Title" as const,
    descKey: "enterprise.cap6Desc" as const,
    tags: ["PostgreSQL", "ETL", "Vector stores", "Embeddings"],
  },
];

const techStack = [
  { name: "LangChain", color: "bg-green-50 text-green-700 border-green-100" },
  { name: "LlamaIndex", color: "bg-purple-50 text-purple-700 border-purple-100" },
  { name: "Ollama", color: "bg-gray-50 text-gray-700 border-gray-200" },
  { name: "ChromaDB", color: "bg-orange-50 text-orange-700 border-orange-100" },
  { name: "n8n", color: "bg-red-50 text-red-700 border-red-100" },
  { name: "Weaviate", color: "bg-blue-50 text-blue-700 border-blue-100" },
  { name: "pgvector", color: "bg-indigo-50 text-indigo-700 border-indigo-100" },
  { name: "HuggingFace", color: "bg-yellow-50 text-yellow-800 border-yellow-100" },
  { name: "vLLM", color: "bg-slate-50 text-slate-700 border-slate-200" },
  { name: "CrewAI", color: "bg-teal-50 text-teal-700 border-teal-100" },
  { name: "Anthropic Claude", color: "bg-orange-50 text-orange-700 border-orange-100" },
  { name: "OpenAI APIs", color: "bg-green-50 text-green-700 border-green-100" },
];

const steps = [
  {
    num: "01",
    titleKey: "enterprise.step1Title" as const,
    descKey: "enterprise.step1Desc" as const,
  },
  {
    num: "02",
    titleKey: "enterprise.step2Title" as const,
    descKey: "enterprise.step2Desc" as const,
  },
  {
    num: "03",
    titleKey: "enterprise.step3Title" as const,
    descKey: "enterprise.step3Desc" as const,
  },
  {
    num: "04",
    titleKey: "enterprise.step4Title" as const,
    descKey: "enterprise.step4Desc" as const,
  },
  {
    num: "05",
    titleKey: "enterprise.step5Title" as const,
    descKey: "enterprise.step5Desc" as const,
  },
];

const faqs = [
  { qKey: "enterprise.faq1q" as const, aKey: "enterprise.faq1a" as const },
  { qKey: "enterprise.faq2q" as const, aKey: "enterprise.faq2a" as const },
  { qKey: "enterprise.faq3q" as const, aKey: "enterprise.faq3a" as const },
  { qKey: "enterprise.faq4q" as const, aKey: "enterprise.faq4a" as const },
  { qKey: "enterprise.faq5q" as const, aKey: "enterprise.faq5a" as const },
];

function FAQItem({ qKey, aKey }: { qKey: string; aKey: string }) {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();
  return (
    <div className="border-b border-gray-200">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between py-6 text-left"
      >
        <span className="text-base font-medium text-gray-900">{t(qKey)}</span>
        <ChevronDown
          className={`w-5 h-5 text-gray-400 transition-transform shrink-0 ml-4 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && <p className="text-base text-gray-500 pb-6 -mt-1 leading-relaxed">{t(aKey)}</p>}
    </div>
  );
}

export default function Enterprise() {
  const { t } = useTranslation();

  return (
    <PageTransition>
      <SEO
        title="Enterprise AI Solutions | Custom AI Systems Built for Scale, Autoploy"
        description="We partner with enterprise teams to design and build fully custom AI systems, RAG pipelines, AI agents, private LLM deployments, and automation, using open source foundations. You own everything."
      />

      {/* Hero */}
      <section className="pt-44 pb-20 md:pt-52 md:pb-28 relative overflow-hidden bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.12),transparent_65%)]" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-orange-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-200/30 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4 pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative text-center">
          <FadeIn>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/8 text-primary text-sm font-medium mb-8">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              {t("enterprise.badge")}
            </div>
          </FadeIn>

          <FadeIn delay={0.05}>
            <h1 className="text-5xl md:text-[4.5rem] font-extrabold tracking-tight text-gray-900 mb-8 leading-[1.08]">
              {t("enterprise.heroPrefix")}
              <span className="text-gradient-accent">{t("enterprise.heroHighlight")}</span>
              {t("enterprise.heroSuffix")}
            </h1>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-lg md:text-xl text-gray-500 max-w-2xl mx-auto mb-12 leading-relaxed">
              {t("enterprise.heroSubtitle")}
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://calendly.com/autoploy/aiimplementationcall"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full gradient-cta text-white font-semibold text-base hover:opacity-90 transition-all shadow-lg shadow-primary/30"
              >
                <Calendar className="w-4 h-4" />
                {t("enterprise.bookCall")}
              </a>
              <a
                href="https://wa.me/85228105510"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-gray-200 bg-white text-gray-700 font-semibold text-base hover:border-gray-300 hover:bg-gray-50 transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                {t("enterprise.messageWhatsApp")}
              </a>
            </div>
          </FadeIn>

          {/* Trust signals */}
          <FadeIn delay={0.2}>
            <div className="mt-14 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-400">
              {[
                t("enterprise.trust1"),
                t("enterprise.trust2"),
                t("enterprise.trust3"),
              ].map((item) => (
                <div key={item} className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* Why custom */}
      <section className="bg-white py-20 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4 text-center">
              {t("enterprise.whyLabel")}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-5 leading-tight">
              {t("enterprise.whyTitle")}
            </h2>
            <p className="text-gray-500 text-center max-w-2xl mx-auto mb-14 text-lg leading-relaxed">
              {t("enterprise.whySubtitle")}
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Shield,
                titleKey: "enterprise.why1Title" as const,
                descKey: "enterprise.why1Desc" as const,
              },
              {
                icon: Lock,
                titleKey: "enterprise.why2Title" as const,
                descKey: "enterprise.why2Desc" as const,
              },
              {
                icon: Key,
                titleKey: "enterprise.why3Title" as const,
                descKey: "enterprise.why3Desc" as const,
              },
            ].map(({ icon: Icon, titleKey, descKey }) => (
              <FadeIn key={titleKey}>
                <div className="bg-white border border-gray-200 rounded-2xl p-7 shadow-sm hover:border-primary/20 hover:shadow-md transition-all">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">{t(titleKey)}</h3>
                  <p className="text-gray-500 leading-relaxed text-sm">{t(descKey)}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* What we build, capabilities */}
      <section className="py-20 md:py-24 bg-orange-50/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4 text-center">
              {t("enterprise.capsLabel")}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-5 leading-tight">
              {t("enterprise.capsTitle")}
            </h2>
            <p className="text-gray-500 text-center max-w-2xl mx-auto mb-14 text-lg leading-relaxed">
              {t("enterprise.capsSubtitle")}
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {capabilities.map(({ icon: Icon, titleKey, descKey, tags }) => (
              <FadeIn key={titleKey}>
                <div className="border border-gray-100 rounded-2xl p-6 hover:border-primary/20 hover:shadow-md hover:shadow-primary/5 transition-all group">
                  <div className="w-10 h-10 rounded-xl bg-primary/8 flex items-center justify-center mb-5 group-hover:bg-primary/12 transition-colors">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{t(titleKey)}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed mb-4">{t(descKey)}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[11px] font-medium bg-gray-50 text-gray-500 rounded-full border border-gray-100"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Open source tech stack */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4 text-center">
              {t("enterprise.stackLabel")}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-5 leading-tight">
              {t("enterprise.stackTitle")}
            </h2>
            <p className="text-gray-500 text-center max-w-2xl mx-auto mb-14 text-lg leading-relaxed">
              {t("enterprise.stackSubtitle")}
            </p>
          </FadeIn>

          <FadeIn>
            <div className="flex flex-wrap justify-center gap-3">
              {techStack.map(({ name, color }) => (
                <span
                  key={name}
                  className={`px-4 py-2 rounded-full text-sm font-medium border ${color}`}
                >
                  {name}
                </span>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="text-center text-sm text-gray-400 mt-10 max-w-xl mx-auto">
              {t("enterprise.stackNote")}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* How we work */}
      <section className="py-20 md:py-24 bg-orange-50/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4 text-center">
              {t("enterprise.processLabel")}
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-5 leading-tight">
              {t("enterprise.processTitle")}
            </h2>
            <p className="text-gray-500 text-center max-w-2xl mx-auto mb-16 text-lg leading-relaxed">
              {t("enterprise.processSubtitle")}
            </p>
          </FadeIn>

          <div className="relative">
            {/* Connecting line */}
            <div className="hidden md:block absolute top-8 left-[calc(12.5%+1px)] right-[calc(12.5%+1px)] h-px bg-gray-100" />

            <div className="grid md:grid-cols-5 gap-8">
              {steps.map(({ num, titleKey, descKey }) => (
                <FadeIn key={num}>
                  <div className="flex flex-col items-center text-center relative">
                    <div className="w-16 h-16 rounded-2xl bg-primary/8 flex items-center justify-center mb-5 relative z-10">
                      <span className="text-2xl font-bold text-primary">{num}</span>
                    </div>
                    <h3 className="text-base font-semibold text-gray-900 mb-2">{t(titleKey)}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{t(descKey)}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-primary text-sm font-semibold uppercase tracking-widest mb-4 text-center">Enterprise Case Studies</p>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-5 leading-tight">Real enterprise systems we've built</h2>
            <p className="text-gray-500 text-center max-w-2xl mx-auto mb-14 text-lg leading-relaxed">
              Full-scale deployments for regulated industries. Details shared under NDA; below is what we can disclose.
            </p>
          </FadeIn>

          <div className="space-y-6">
            {/* Case Study 1: Saludsa */}
            <FadeIn>
              <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 border-b border-gray-100 px-8 py-6 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Health Insurance · Latin America</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Saludsa: Enterprise Email Marketing Automation</h3>
                    <p className="text-sm text-gray-500">OpenClaw multi-agent system · HubSpot CRM · Custom campaign pipeline</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-2xl font-extrabold text-primary">Enterprise</div>
                    <div className="text-xs text-gray-400 mt-0.5">Multi-agent deployment</div>
                    <a
                      href="https://rufoiot.github.io/saludsa-agencia-bolsillo/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 mt-3 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      View Website <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="px-8 py-7 grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="text-sm font-semibold text-gray-900 mb-2">Challenge</div>
                    <p className="text-sm text-gray-500 leading-relaxed">Saludsa's marketing team was manually managing segmented email campaigns across thousands of policyholders and prospects. Campaign creation, A/B testing, send-time optimisation, and performance analysis were all done by hand, creating bottlenecks that slowed their go-to-market and led to inconsistent messaging across customer segments.</p>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900 mb-2">Solution</div>
                    <p className="text-sm text-gray-500 leading-relaxed">Deployed an enterprise OpenClaw agent system integrated with HubSpot CRM. A Campaign Strategist agent segments the audience by profile, policy type, and engagement history and generates personalised campaign briefs. A Copywriter agent produces email sequences in Saludsa's brand voice, localised for the market. A Performance Analyst agent monitors open rates, CTR, and conversions, then feeds learnings back into the next campaign cycle, allowing the system to improve with every send. Full audit trail and human approval at each campaign launch.</p>
                  </div>
                </div>
                <div className="px-8 py-5 border-t border-gray-100 bg-gray-50/50 flex flex-wrap gap-2">
                  {["OpenClaw", "HubSpot CRM", "Email Automation", "Multi-Agent", "Campaign Personalisation"].map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs font-medium bg-white border border-gray-200 rounded-full text-gray-600">{tag}</span>
                  ))}
                </div>
              </div>
            </FadeIn>

            {/* Case Study 2: Enterprise AI Sales Agent */}
            <FadeIn delay={0.08}>
              <div className="border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
                <div className="bg-gradient-to-br from-orange-50 to-amber-50 border-b border-gray-100 px-8 py-6 flex items-start justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold text-primary uppercase tracking-widest mb-2">Regulated Services · 30 Advisors</div>
                    <h3 className="text-xl font-bold text-gray-900 mb-1">Enterprise AI Sales Agent: Agentic Orchestration & Security Stack</h3>
                    <p className="text-sm text-gray-500">OpenClaw · n8n · LangGraph · Claude Enterprise · 5-layer architecture · 7-layer security</p>
                  </div>
                  <div className="shrink-0 text-right">
                    <div className="text-2xl font-extrabold text-primary">12-week</div>
                    <div className="text-xs text-gray-400 mt-0.5">Implementation window</div>
                    <a
                      href="/projects/RFQ_AI_Sales_Agent_Orchestration_Stack.docx"
                      download
                      className="inline-flex items-center gap-1.5 px-4 py-2 mt-3 rounded-full bg-primary text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                    >
                      Download RFQ <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
                <div className="px-8 py-7 grid md:grid-cols-2 gap-8">
                  <div>
                    <div className="text-sm font-semibold text-gray-900 mb-2">Challenge</div>
                    <p className="text-sm text-gray-500 leading-relaxed">A commercial sales force of 30 advisors in a regulated industry faced three structural bottlenecks: low conversion from digital leads due to slow manual response, generic quotations that failed to resonate with individual prospect profiles, and limited follow-up productivity from manual CRM work. Sensitive end-user data had to remain entirely within the client perimeter at all times.</p>
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-gray-900 mb-2">Solution</div>
                    <p className="text-sm text-gray-500 leading-relaxed">Built a three-function enterprise AI Sales Agent on a five-layer architecture. Function 1 (Lead Intelligence) scrapes and scores prospects, generating a tailored sales argument per lead before the advisor engages. Function 2 (24/7 Conversion Agent) responds to inbound WhatsApp and web form leads instantly, qualifies them, and books advisor calls automatically via HubSpot. Function 3 (Offer Hyper-Personalisation) generates a fully personalised quotation and unique landing page per prospect using enriched profile data. The security stack includes AWS WAF, container isolation per agent, automatic PII tokenisation before any data reaches an orchestrator, immutable audit logging, and zero-retention Claude Enterprise contracts, meeting ISO 27001 and local data protection regulation.</p>
                  </div>
                </div>
                <div className="px-8 py-5 border-t border-gray-100 bg-gray-50/50 flex flex-wrap gap-2">
                  {["OpenClaw", "n8n", "LangGraph", "Claude Enterprise", "HubSpot", "WhatsApp API", "AWS WAF", "PII Tokenisation", "ISO 27001"].map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs font-medium bg-white border border-gray-200 rounded-full text-gray-600">{tag}</span>
                  ))}
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Ownership section */}
      <section className="py-20 md:py-24 bg-orange-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-5 leading-tight">
              {t("enterprise.ownershipTitle")}
            </h2>
            <p className="text-gray-500 text-center max-w-2xl mx-auto mb-14 text-lg leading-relaxed">
              {t("enterprise.ownershipSubtitle")}
            </p>
          </FadeIn>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                titleKey: "enterprise.own1Title" as const,
                descKey: "enterprise.own1Desc" as const,
              },
              {
                titleKey: "enterprise.own2Title" as const,
                descKey: "enterprise.own2Desc" as const,
              },
              {
                titleKey: "enterprise.own3Title" as const,
                descKey: "enterprise.own3Desc" as const,
              },
            ].map(({ titleKey, descKey }) => (
              <FadeIn key={titleKey}>
                <div className="bg-white rounded-2xl p-7 border border-orange-100/50 shadow-sm">
                  <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center mb-5">
                    <CheckCircle2 className="w-4 h-4 text-white" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{t(titleKey)}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{t(descKey)}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              {t("enterprise.faqTitle")}
            </h2>
          </FadeIn>
          <FadeIn>
            <div>
              {faqs.map(({ qKey, aKey }) => (
                <FAQItem key={qKey} qKey={qKey} aKey={aKey} />
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-br from-orange-50 via-amber-50 to-orange-100 py-20 md:py-28 text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.10),transparent_65%)]" />
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">
              Ready to build your AI system?
            </h2>
            <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">
              Book a strategy call and we'll scope your project in the first session.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://calendly.com/autoploy/aiimplementationcall"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full gradient-cta text-white font-bold text-base shadow-lg shadow-primary/25 hover:opacity-90 transition-all duration-200"
              >
                {t("enterprise.bookCall")}
              </a>
              <a
                href="https://wa.me/85228105510"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full border border-gray-300 bg-white text-gray-700 font-bold text-base hover:border-gray-400 hover:bg-gray-50 transition-all duration-200"
              >
                {t("enterprise.messageWhatsApp")}
              </a>
            </div>
          </FadeIn>
        </div>
      </section>

    </PageTransition>
  );
}

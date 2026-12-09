import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import {
  CheckCircle2,
  Calendar,
  MessageCircle,
  ArrowRight,
  ShieldCheck,
  Zap,
  Building2,
  ExternalLink,
} from "lucide-react";
import { SEO } from "@/components/SEO";
import { useTranslation } from "react-i18next";
import { TrustpilotReviews } from "@/components/TrustpilotReviews";

const standardFeatures = [
  "Full discovery & requirements document",
  "Custom-built to your exact specification",
  "Integrated with your existing tools",
  "Tested and handed over working",
  "30-day post-launch support",
  "You own all code, agents & workflows",
  "No monthly fees to us",
];

const enterpriseFeatures = [
  "Dedicated project team across the engagement",
  "Architecture & system design upfront",
  "RAG systems, private LLM deployments, AI agents",
  "Full integration into your existing infrastructure",
  "IP and source code ownership transferred",
  "Ongoing retainer options available",
];

export default function Pricing() {
  const { t } = useTranslation();

  return (
    <PageTransition>
      <SEO
        title="Pricing | Custom AI Solutions, Autoploy"
        description="Transparent pricing for AI automation services. From $300 for simple setups to $5,000+ for complex systems. 100% money-back guarantee if we don't deliver."
      />
      <div className="min-h-screen">

        {/* Hero */}
        <section className="bg-white pt-36 pb-20 md:pt-44 md:pb-24 relative overflow-hidden">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
            <FadeIn>
              <p className="text-primary font-semibold text-sm mb-5 uppercase tracking-widest">
                {t("pricing.label")}
              </p>
              <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-[1.08] mb-6">
                {t("pricing.heroPrefix")}
                <span className="text-gradient-accent">{t("pricing.heroHighlight")}</span>
                {t("pricing.heroSuffix")}
              </h1>
              <p className="text-gray-500 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">
                {t("pricing.heroSubtitle")}
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Two cards */}
        <section className="bg-white pb-24">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-5 items-start">

              {/* Left, Standard */}
              <FadeIn>
                <div className="rounded-2xl gradient-cta p-8 md:p-9 relative overflow-hidden h-full flex flex-col">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_90%,rgba(255,255,255,0.08),transparent_55%)] pointer-events-none" />
                  <div className="relative flex-1 flex flex-col">

                    {/* Header */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-white/15 flex items-center justify-center">
                        <Zap className="w-5 h-5 text-white" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-white/60 border border-white/20 px-2.5 py-1 rounded-full">
                        {t("pricing.card1Badge")}
                      </span>
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-2 leading-tight">
                      {t("pricing.card1Title")}
                    </h2>
                    <p className="text-white/70 text-sm leading-relaxed mb-6">
                      {t("pricing.card1Desc")}
                    </p>

                    {/* Price */}
                    <div className="bg-white/10 border border-white/15 rounded-xl px-5 py-4 mb-7">
                      <p className="text-white/60 text-xs font-semibold uppercase tracking-wider mb-1">
                        {t("pricing.card1PriceLabel")}
                      </p>
                      <div className="flex items-baseline gap-2">
                        <span className="text-4xl font-extrabold text-white">$500</span>
                        <span className="text-4xl font-extrabold text-white">- $7,000+</span>
                      </div>
                      <p className="text-white/50 text-xs mt-1">{t("pricing.card1PriceNote")}</p>
                    </div>

                    {/* Features */}
                    <ul className="space-y-3 mb-8 flex-1">
                      {standardFeatures.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                          <span className="text-white/85 text-sm leading-snug">{f}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Guarantee */}
                    <div className="border-2 border-white/50 rounded-xl p-4 mb-6">
                      <div className="flex items-start gap-3">
                        <ShieldCheck className="w-5 h-5 text-white shrink-0 mt-0.5" />
                        <div>
                          <p className="text-white font-bold text-sm mb-0.5">
                            {t("pricing.guaranteeTitle")}
                          </p>
                          <p className="text-white/80 text-xs leading-relaxed">
                            {t("pricing.guaranteeDesc")}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="flex flex-col gap-3">
                      <a
                        href="https://calendly.com/autoploy/aiimplementationcall"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-8 py-5 rounded-full bg-white text-gray-900 font-semibold text-base hover:bg-gray-50 transition-all shadow-md"
                      >
                        <Calendar className="w-5 h-5" />
                        {t("pricing.bookCall")}
                      </a>
                      <a
                        href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20pricing."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-8 py-5 rounded-full bg-gray-900 text-white font-semibold text-base hover:bg-black transition-all"
                      >
                        <MessageCircle className="w-5 h-5" />
                        {t("pricing.messageWhatsApp")}
                      </a>
                    </div>
                  </div>
                </div>
              </FadeIn>

              {/* Right column */}
              <div className="flex flex-col gap-5">

                {/* Enterprise card */}
                <FadeIn delay={0.05}>
                  <div className="rounded-2xl bg-white border border-gray-200 shadow-sm p-8 md:p-9">

                    <div className="flex items-start justify-between mb-6">
                      <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center">
                        <Building2 className="w-5 h-5 text-primary" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-primary border border-primary/30 px-2.5 py-1 rounded-full">
                        {t("pricing.card2Badge")}
                      </span>
                    </div>

                    <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2 leading-tight">
                      {t("pricing.card2Title")}
                    </h2>
                    <p className="text-gray-500 text-sm leading-relaxed mb-6">
                      {t("pricing.card2Desc")}
                    </p>

                    <ul className="space-y-3 mb-7">
                      {enterpriseFeatures.map((f) => (
                        <li key={f} className="flex items-start gap-3">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-gray-600 text-sm leading-snug">{f}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Fair compensation note */}
                    <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 mb-6">
                      <p className="text-gray-500 text-sm leading-relaxed italic">
                        {t("pricing.card2FairNote")}
                      </p>
                    </div>

                    <a
                      href="https://calendly.com/autoploy/aiimplementationcall"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 w-full px-8 py-5 rounded-full gradient-cta text-white font-semibold text-base hover:opacity-90 transition-all shadow-lg shadow-primary/25"
                    >
                      <Calendar className="w-5 h-5" />
                      {t("pricing.card2Cta")}
                    </a>
                  </div>
                </FadeIn>

                {/* Free course */}
                <FadeIn delay={0.1}>
                  <div className="rounded-2xl bg-gray-50 border border-gray-200 p-7">
                    <p className="text-primary text-xs font-bold uppercase tracking-widest mb-3">
                      {t("pricing.courseLabel")}
                    </p>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{t("pricing.courseTitle")}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-5">
                      {t("pricing.courseDesc")}
                    </p>
                    <a
                      href="https://www.skool.com/the-ai-free-tools-community-5548"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gray-900 border border-gray-800 text-white font-semibold text-sm hover:bg-gray-800 transition-all"
                    >
                      {t("pricing.courseCta")}
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </FadeIn>

              </div>
            </div>
          </div>
        </section>

        {/* Trustpilot reviews */}
        <section className="bg-white py-20 md:py-24">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <TrustpilotReviews count={3} />
          </div>
        </section>

        {/* Ownership strip */}
        <section className="bg-gray-50 border-t border-gray-100 py-10">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-gray-600 font-medium text-base">
              {t("pricing.youOwn")}
            </p>
          </div>
        </section>

      </div>
    </PageTransition>
  );
}

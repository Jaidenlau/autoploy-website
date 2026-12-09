import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { SEO } from "@/components/SEO";
import { services } from "@/lib/data";
import { ArrowRight, MessageSquare } from "lucide-react";
import { useTranslation } from "react-i18next";

export default function Services() {
  const { t } = useTranslation();
  const regularServices = services.filter(s => s.id !== "custom-ai-solutions");
  const customService = services.find(s => s.id === "custom-ai-solutions");

  return (
    <PageTransition>
      <SEO title="AI Services | Agents, Automation, Voice & Custom Solutions, Autoploy" description="From AI assistants to workflow automation and 24/7 voice agents, we build custom AI systems that run your business while you sleep. One-time setup, no subscriptions." />
      <div className="min-h-screen">
        <section className="bg-white pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn className="text-center max-w-2xl mx-auto">
              <p className="text-primary font-medium text-sm mb-3 uppercase tracking-wider">{t("services.pageLabel")}</p>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">{t("services.pageTitle")}</h1>
              <p className="text-gray-500">{t("services.pageSubtitle")}</p>
            </FadeIn>
          </div>
        </section>

        <section className="pb-24 md:pb-32 -mt-4">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {regularServices.map((service, index) => (
                <FadeIn key={service.id} delay={index * 0.05}>
                  <Link href={`/services/${service.id}`} className="block h-full">
                    <div className="card-elevated p-8 h-full flex flex-col group">
                      <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6 group-hover:bg-primary group-hover:text-white transition-colors">
                        <service.icon className="w-5 h-5" />
                      </div>
                      <h2 className="text-lg font-semibold text-gray-900 mb-3">{t(`services.${service.id}.title` as any)}</h2>
                      <p className="text-sm text-gray-500 leading-relaxed mb-8">{t(`services.${service.id}.description` as any)}</p>
                      
                      <div className="space-y-2.5 mb-8">
                        {(t(`services.${service.id}.features`, { returnObjects: true }) as string[]).slice(0, 3).map((feature, i) => (
                          <div key={i} className="text-xs text-gray-500 flex items-center">
                            <span className="w-1.5 h-1.5 bg-primary/40 rounded-full mr-2.5"></span>
                            {feature}
                          </div>
                        ))}
                      </div>

                      <div className="mt-auto pt-6 border-t border-gray-100">
                        <span className="flex items-center text-sm font-medium text-primary group-hover:gap-2 transition-all">
                          {t("services.viewDetails")} <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </FadeIn>
              ))}
            </div>

            {customService && (
              <FadeIn delay={regularServices.length * 0.05}>
                <Link href={`/services/${customService.id}`} className="block mt-5">
                  <div className="relative overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 p-10 md:p-14 group">
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
                    <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
                      <div className="flex-1">
                        <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary mb-6">
                          <MessageSquare className="w-6 h-6" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">{t(`services.${customService.id}.title` as any)}</h2>
                        <p className="text-gray-500 leading-relaxed max-w-2xl mb-6">{t(`services.${customService.id}.description` as any)}</p>
                        <div className="flex flex-wrap gap-3">
                          {(t(`services.${customService.id}.features`, { returnObjects: true }) as string[]).map((feature, i) => (
                            <span key={i} className="px-3 py-1.5 rounded-full bg-white text-xs text-gray-600 border border-gray-200">
                              {feature}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="shrink-0">
                        <span className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full gradient-cta text-white font-semibold text-sm group-hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                          Learn More <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </FadeIn>
            )}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

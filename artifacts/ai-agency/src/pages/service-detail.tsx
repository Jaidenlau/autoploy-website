import { useParams, Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { services } from "@/lib/data";
import { ArrowLeft, CheckCircle2, ArrowRight } from "lucide-react";
import NotFound from "./not-found";
import { useTranslation } from "react-i18next";
import { BastienProjectShowcase } from "@/components/BastienProjectShowcase";
import { BastienBookingBotShowcase } from "@/components/BastienBookingBotShowcase";

export default function ServiceDetail() {
  const { t } = useTranslation();
  const { slug } = useParams();
  const service = services.find(s => s.id === slug);

  if (!service) {
    return <NotFound />;
  }

  return (
    <PageTransition>
      <div className="min-h-screen">
        <section className="bg-white pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <Link href="/services" className="inline-flex items-center text-sm text-gray-500 hover:text-primary mb-12 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" /> {t("services.backToServices")}
              </Link>
            </FadeIn>

            <FadeIn>
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-6">
                <service.icon className="w-6 h-6" />
              </div>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                {t(`services.${service.id}.title` as any)}
              </h1>
              <p className="text-lg text-gray-500 leading-relaxed mb-10">
                {t(`services.${service.id}.description` as any)}
              </p>
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full gradient-cta text-white font-medium text-sm hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                {t("services.discussSolution")} <ArrowRight className="w-4 h-4" />
              </a>
            </FadeIn>
          </div>
        </section>

        <section className="pb-24 md:pb-32">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12">
              <FadeIn delay={0.1}>
                <div className="card-elevated p-8">
                  <h3 className="text-sm font-semibold text-primary mb-6 uppercase tracking-wider">{t("services.featuresLabel")}</h3>
                  <ul className="space-y-4">
                    {(t(`services.${service.id}.features`, { returnObjects: true }) as string[]).map((feature, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <div className="w-5 h-5 rounded-full bg-green-50 flex items-center justify-center shrink-0 mt-0.5">
                          <CheckCircle2 className="w-3 h-3 text-green-500" />
                        </div>
                        <span className="text-sm text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>

              <FadeIn delay={0.2}>
                <div className="card-elevated p-8">
                  <h3 className="text-sm font-semibold text-primary mb-6 uppercase tracking-wider">{t("services.useCasesLabel")}</h3>
                  <ul className="space-y-4">
                    {(t(`services.${service.id}.useCases`, { returnObjects: true }) as string[]).map((useCase, i) => (
                      <li key={i} className="text-sm text-gray-600 border-l-2 border-primary/30 pl-4 py-1">
                        {useCase}
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeIn>
            </div>
            {service.id === "custom-ai-solutions" && (
              <FadeIn className="mt-24">
                <BastienProjectShowcase />
                <BastienBookingBotShowcase />
              </FadeIn>
            )}
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

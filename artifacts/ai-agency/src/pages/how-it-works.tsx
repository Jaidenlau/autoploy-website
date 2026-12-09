import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { processSteps } from "@/lib/data";
import { Link } from "wouter";
import { ArrowRight } from "lucide-react";

export default function HowItWorks() {
  return (
    <PageTransition>
      <div className="min-h-screen">
        <section className="bg-white pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn>
              <p className="text-primary font-medium text-sm mb-3 uppercase tracking-wider">Our Process</p>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-4">How It Works</h1>
              <p className="text-gray-500">
                A frictionless onboarding framework designed for speed.
              </p>
            </FadeIn>
          </div>
        </section>

        <section className="pb-24 md:pb-32">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="space-y-4">
                {processSteps.map((step, index) => {
                  const ords = ["ONE", "TWO", "THREE", "FOUR"];
                  return (
                    <FadeIn key={step.num} delay={index * 0.06}>
                      <div className="relative rounded-2xl border border-gray-200 bg-white shadow-sm p-8 md:p-10 overflow-hidden hover:border-primary/30 hover:shadow-md transition-all">
                        <span aria-hidden="true" className="absolute right-6 top-1/2 -translate-y-1/2 text-[8rem] font-extrabold text-gray-900/[0.04] leading-none select-none pointer-events-none">{step.num}</span>
                        <div className="relative z-10">
                          <span className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-primary/70 border border-primary/20 bg-primary/[0.06] rounded mb-5">
                            Step {ords[index] ?? step.num}
                          </span>
                          <h3 className="text-xl md:text-2xl font-extrabold text-gray-900 mb-3 leading-tight">{step.title}</h3>
                          <p className="text-gray-500 text-base leading-relaxed">{step.description}</p>
                        </div>
                      </div>
                    </FadeIn>
                  );
                })}
            </div>

            <FadeIn delay={0.25} className="mt-12 text-center">
              <a
                href="https://calendly.com/autoploy/aiimplementationcall"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full gradient-cta text-white font-semibold text-base hover:opacity-90 transition-all shadow-lg shadow-primary/30"
              >
                Book a FREE Strategy Call <ArrowRight className="w-4 h-4" />
              </a>
            </FadeIn>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}

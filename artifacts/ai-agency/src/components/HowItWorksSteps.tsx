import { FadeIn } from "@/components/ui/PageTransition";
import { ArrowRight } from "lucide-react";

const ordinals = ["ONE", "TWO", "THREE", "FOUR", "FIVE", "SIX"];

export interface HowItWorksStep {
  num: string;
  title: string;
  desc: string;
}

interface Props {
  steps: HowItWorksStep[];
  title?: string;
  ctaHref?: string;
  ctaLabel?: string;
}

export function HowItWorksSteps({
  steps,
  title = "How It Works",
  ctaHref,
  ctaLabel = "Get Started",
}: Props) {
  return (
    <div className="bg-slate-900 py-20 md:py-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white text-center mb-16 tracking-tight">
            {title}
          </h2>
        </FadeIn>

        <div className="space-y-5">
          {steps.map((step, index) => (
            <FadeIn key={step.num} delay={index * 0.06}>
              <div className="relative rounded-2xl border border-white/10 bg-white/[0.025] p-9 md:p-12 overflow-hidden group hover:border-white/20 transition-colors">
                {/* Large faded number background */}
                <span
                  aria-hidden="true"
                  className="absolute right-6 top-1/2 -translate-y-1/2 text-[9rem] md:text-[11rem] font-extrabold text-white/[0.04] leading-none select-none pointer-events-none"
                >
                  {step.num}
                </span>

                <div className="relative z-10 max-w-2xl">
                  {/* Step label pill */}
                  <span className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-white/50 border border-white/15 rounded mb-6">
                    Step {ordinals[index] ?? step.num}
                  </span>

                  {/* Title */}
                  <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4 leading-tight">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                    {step.desc}
                  </p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>

        {ctaHref && (
          <FadeIn delay={0.25}>
            <div className="text-center mt-14">
              <a
                href={ctaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-full gradient-cta text-white font-semibold text-base hover:opacity-90 transition-all shadow-lg shadow-primary/30"
              >
                {ctaLabel} <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </FadeIn>
        )}
      </div>
    </div>
  );
}

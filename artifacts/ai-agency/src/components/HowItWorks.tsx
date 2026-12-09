import type { ReactNode } from "react";
import { Check } from "lucide-react";

// ─── Bar Visual ────────────────────────────────────────────────────────────────
export function BarVisual({
  items,
  summary,
}: {
  items: { label: string; value: string; pct: number }[];
  summary?: string;
}) {
  return (
    <div className="w-full space-y-3">
      {items.map((item) => (
        <div key={item.label}>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-gray-400">{item.label}</span>
            <span className="text-primary font-semibold">{item.value}</span>
          </div>
          <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-primary to-orange-400"
              style={{ width: `${item.pct}%` }}
            />
          </div>
        </div>
      ))}
      {summary && (
        <div className="mt-3 px-3 py-2 rounded-lg bg-primary/8 border border-primary/15 text-xs text-primary font-semibold">
          {summary}
        </div>
      )}
    </div>
  );
}

// ─── Flow Visual ───────────────────────────────────────────────────────────────
export function FlowVisual({
  inputLabel,
  nodes,
  outputLabel,
}: {
  inputLabel: string;
  nodes: string[];
  outputLabel: string;
}) {
  return (
    <div className="flex items-center gap-2 justify-center flex-wrap gap-y-2">
      <div className="px-3 py-2 rounded-lg bg-gray-100 border border-gray-200 text-gray-700 text-xs font-medium text-center">
        {inputLabel}
      </div>
      <div className="text-gray-300 text-xs">→</div>
      <div className="flex flex-col gap-1.5">
        {nodes.map((node) => (
          <div
            key={node}
            className="px-2.5 py-1 rounded-lg bg-primary/10 border border-primary/20 text-xs text-primary font-medium text-center"
          >
            {node}
          </div>
        ))}
      </div>
      <div className="text-gray-300 text-xs">→</div>
      <div className="px-3 py-2 rounded-xl bg-primary text-white text-xs font-bold text-center min-w-[60px]">
        {outputLabel}
      </div>
    </div>
  );
}

// ─── Timeline Visual ───────────────────────────────────────────────────────────
export function TimelineVisual({
  milestones,
}: {
  milestones: { label: string; sub: string; done?: boolean; active?: boolean }[];
}) {
  return (
    <div className="flex items-start justify-between w-full">
      {milestones.map((m, i) => (
        <div key={m.label} className="flex items-center">
          <div className="text-center">
            <div
              className={`w-8 h-8 rounded-full mx-auto flex items-center justify-center text-xs font-bold ${
                m.done
                  ? "bg-primary text-white"
                  : m.active
                  ? "border-2 border-primary text-primary bg-white"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              {m.done ? <Check className="w-3.5 h-3.5" /> : String(i + 1).padStart(2, "0")}
            </div>
            <p className="text-[10px] font-semibold text-gray-700 mt-1.5 whitespace-nowrap">{m.label}</p>
            <p className="text-[9px] text-gray-400 whitespace-nowrap">{m.sub}</p>
          </div>
          {i < milestones.length - 1 && (
            <div className={`h-px w-6 mb-6 shrink-0 mx-1 ${m.done ? "bg-primary/30" : "bg-gray-200"}`} />
          )}
        </div>
      ))}
    </div>
  );
}

// ─── Metric Visual ─────────────────────────────────────────────────────────────
export function MetricVisual({
  items,
}: {
  items: { value: string; label: string }[];
}) {
  return (
    <div className="grid grid-cols-2 gap-2 w-full">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl bg-gray-50 border border-gray-100 p-3 text-center">
          <p className="text-sm font-bold text-primary leading-tight">{item.value}</p>
          <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

// ─── Main Section ──────────────────────────────────────────────────────────────
interface HowItWorksStep {
  step: string;
  title: string;
  desc: string;
  visual?: ReactNode;
}

export function HowItWorksSection({
  heading = "How It Works",
  steps,
}: {
  heading?: string;
  steps: HowItWorksStep[];
}) {
  return (
    <div className="rounded-3xl bg-gray-50 border border-gray-100 overflow-hidden">
      <div className="p-8 md:p-12">
        <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-10 text-center">
          {heading}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {steps.map((item) => (
            <div
              key={item.step}
              className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col gap-5 shadow-sm hover:border-primary/30 hover:shadow-md transition-all"
            >
              <div>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">Step {item.step}</p>
                <h3 className="text-gray-900 text-xl font-bold mb-3 leading-tight">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
              {item.visual && (
                <div className="rounded-xl bg-gray-50 border border-gray-100 p-4 flex items-center justify-center min-h-[120px]">
                  {item.visual}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

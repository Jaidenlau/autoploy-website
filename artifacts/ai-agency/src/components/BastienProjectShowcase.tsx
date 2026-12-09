import { Linkedin } from "lucide-react";

const BASE = import.meta.env.BASE_URL;

const screenshots = [
  { src: `${BASE}bastien-verified-knowledge-home.png`, alt: "Verified Knowledge Base homepage" },
  { src: `${BASE}bastien-verified-knowledge-products.png`, alt: "Verified Knowledge Base product system" },
  { src: `${BASE}bastien-verified-knowledge-library.png`, alt: "Verified Knowledge Base ingredient library" },
  { src: `${BASE}bastien-verified-knowledge-chat.png`, alt: "Verified Knowledge Base AI assistant" },
];

export function BastienProjectShowcase() {
  return (
    <section className="mb-28">
      <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4 text-center">
        Verified Knowledge Base
      </h2>
      <p className="text-gray-500 text-center max-w-2xl mx-auto mb-4">
        A custom evidence-led knowledge platform with product guidance, an ingredient library, market comparisons, and an AI assistant grounded in verified sources.
      </p>
      <div className="flex justify-center mb-10">
        <a
          href="https://www.linkedin.com/in/bastienlecoz/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-primary transition-colors"
        >
          Built for Bastien Le Coz
          <Linkedin className="w-4 h-4" />
        </a>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {screenshots.map((screenshot) => (
          <div key={screenshot.src} className="rounded-2xl border border-gray-200 bg-white p-2 shadow-sm overflow-hidden">
            <img
              src={screenshot.src}
              alt={screenshot.alt}
              loading="lazy"
              className="w-full h-full max-h-[360px] object-contain rounded-xl bg-gray-50"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
import { useState } from "react";
import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { Play, ChevronLeft, ChevronRight, MessageSquareQuote, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Story {
  client: string;
  title: string;
  quote: string;
  metric: string;
  metricLabel: string;
  videoUrl: string;
}

const stories: Story[] = [
  {
    client: "William, Real Estate Investment Firm",
    title: "AI-powered CRM that never lets a lead slip",
    quote: "Before Autoploy, we were losing 30% of our leads because nobody followed up fast enough. Now every lead gets a response in under 60 seconds, and I get a daily briefing on my entire pipeline without lifting a finger.",
    metric: "15 hrs/week",
    metricLabel: "saved on manual lead tracking",
    videoUrl: "",
  },
  {
    client: "Frank, Independent Business Consultant",
    title: "From 0 to 200+ leads per month on autopilot",
    quote: "I used to spend 3 hours a day manually searching LinkedIn and job boards. Now an AI agent does it all for me, finds prospects, enriches their data, and even sends personalized outreach. I just focus on closing.",
    metric: "200+",
    metricLabel: "qualified leads generated per month",
    videoUrl: "",
  },
  {
    client: "Dustin, Small Business Owner, Canada",
    title: "Zero tech experience to a fully automated business",
    quote: "I had never used any AI tools before. The Autoploy team set everything up on a screen-share, trained me step by step, and now I have an AI assistant handling my emails and daily tasks 24/7. Phase 2 is already in progress.",
    metric: "24/7",
    metricLabel: "AI assistant running autonomously",
    videoUrl: "",
  },
  {
    client: "Deano, ERC Claims Company",
    title: "Automated prospecting that fills the pipeline weekly",
    quote: "We needed to find businesses eligible for ERC claims at scale. Autoploy built an agent that scrapes, enriches, and delivers 40+ qualified leads every week. My team just handles the outreach, the research is completely automated.",
    metric: "40+",
    metricLabel: "qualified leads delivered per week",
    videoUrl: "",
  },
];

function VideoModal({ videoUrl, onClose }: { videoUrl: string; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="relative w-full max-w-4xl aspect-video bg-black rounded-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 z-10 p-2 bg-black/50 rounded-full text-white hover:bg-black/70 transition-colors">
          <X className="w-5 h-5" />
        </button>
        {videoUrl ? (
          <iframe
            src={videoUrl}
            className="w-full h-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-white/50">
            <p className="text-lg">Video coming soon</p>
          </div>
        )}
      </motion.div>
    </motion.div>
  );
}

export default function SuccessStories() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [videoModal, setVideoModal] = useState<string | null>(null);

  const story = stories[currentIndex];

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % stories.length);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);

  return (
    <PageTransition>
      <div className="min-h-screen">
        <section className="bg-gray-50 pt-32 pb-24 md:pt-40 md:pb-32">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <div className="flex items-start justify-between mb-16">
                <div>
                  <h1 className="text-primary text-2xl md:text-3xl font-semibold mb-1">Hear our</h1>
                  <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900">Success Stories</h2>
                </div>
                <div className="flex items-center gap-3 mt-4">
                  <button
                    onClick={goPrev}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-400 hover:text-gray-900 hover:border-gray-900 transition-colors"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    onClick={goNext}
                    className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-400 hover:text-gray-900 hover:border-gray-900 transition-colors"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </FadeIn>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center"
              >
                <div>
                  <p className="text-lg font-semibold text-gray-900 mb-4">{story.title}</p>

                  <div className="mb-6">
                    <MessageSquareQuote className="w-8 h-8 text-gray-300 mb-3" />
                    <p className="text-gray-600 leading-relaxed text-base italic">"{story.quote}"</p>
                  </div>

                  <div className="border-t border-gray-200 pt-6 mb-6">
                    <div className="flex items-baseline gap-3">
                      <span className="text-4xl font-extrabold text-primary">{story.metric}</span>
                      <span className="text-sm text-gray-500">{story.metricLabel}</span>
                    </div>
                  </div>

                  <p className="text-sm font-semibold text-gray-900">{story.client}</p>
                </div>

                <div className="relative group">
                  <div
                    className="w-full aspect-[4/5] bg-gray-200 rounded-2xl overflow-hidden cursor-pointer relative"
                    onClick={() => setVideoModal(story.videoUrl)}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center group-hover:bg-black/80 transition-all group-hover:scale-110">
                        <Play className="w-7 h-7 text-white ml-1" fill="white" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>

            <FadeIn delay={0.1}>
              <div className="flex items-center justify-center gap-2 mt-12">
                {stories.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentIndex(i)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${
                      i === currentIndex ? "bg-primary w-8" : "bg-gray-300 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            </FadeIn>
          </div>
        </section>

        <section className="py-20 bg-white">
          <div className="max-w-3xl mx-auto px-4 text-center">
            <FadeIn>
              <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">Want results like these?</h3>
              <p className="text-gray-500 mb-8">Book a free strategy call and we'll show you exactly how AI can transform your business.</p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="https://calendly.com/autoploy/aiimplementationcall"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30"
                >
                  Book a FREE Strategy Call
                </a>
                <a
                  href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20services."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25"
                >
                  Message Us on WhatsApp
                </a>
              </div>
            </FadeIn>
          </div>
        </section>
      </div>

      <AnimatePresence>
        {videoModal !== null && (
          <VideoModal videoUrl={videoModal} onClose={() => setVideoModal(null)} />
        )}
      </AnimatePresence>
    </PageTransition>
  );
}

import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, Video, Layout, Calendar, Target, TrendingUp, Play, Users, Globe } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";
import { SEO } from "@/components/SEO";

const deliverables = [
  "AI content generation system built with Higgsfield and the best tools for your niche",
  "Custom content dashboard: view planned, in-progress, and published content at a glance",
  "Algorithm-aligned content calendar built from trends and your best-performing posts",
  "Hook engineering: first-5-second scripts and visuals optimised for maximum retention",
  "Video style pipeline: founder-led or UGC, or both, depending on your strategy",
  "Brand mission layer: every piece routes back to grow your community, drive sales, or build presence",
  "Brand voice and style guide baked into every AI output",
  "Multi-platform publishing to Instagram, TikTok, YouTube Shorts, LinkedIn, and more",
  "Performance feedback loop: what works gets amplified, what doesn't gets refined",
  "30-day post-launch support and system optimisation",
];

const useCases = [
  { icon: Video,      label: "AI Video Generation (Higgsfield + top tools)" },
  { icon: Layout,     label: "Content Dashboard & Calendar" },
  { icon: Calendar,   label: "Algorithm-Aligned Content Planning" },
  { icon: Play,       label: "Founder-Led Content Pipeline" },
  { icon: TrendingUp, label: "UGC-Style Content Systems" },
  { icon: Target,     label: "Brand Mission Routing" },
];

const stats = [
  { value: "5 Sec",      label: "Hook-First Always",       desc: "Every video starts with a retention-engineered hook designed to capture attention in the first 5 seconds." },
  { value: "3 Goals",    label: "Mission-Aligned Content", desc: "Every piece routes to your mission: grow the community, drive sales, or build your online presence." },
  { value: "Done For You", label: "Zero Guesswork",        desc: "We build, run, and optimise the system. You review, approve, and publish." },
];

const faqs = [
  { q: "What AI tools do you use for content generation?", a: "We use Higgsfield for AI video generation, combined with the best tools for your specific platform and niche, whether that's short-form video, carousels, static images, or captions. The stack is selected based on what produces the highest quality output for your brand and goal." },
  { q: "What's the difference between founder-led and UGC style?", a: "Founder-led content puts the business owner or a key team member on camera, building trust, personality, and authority. UGC-style content looks and feels like organic, user-generated posts, casual, relatable, and designed to blend into the feed. We help you choose the right format (or both) based on your audience and goals." },
  { q: "How does the content dashboard work?", a: "You get a central view of all your content, what's been generated, what's scheduled, and what's live. The system learns from your existing content to match your style, and plans new content based on what you want to build next, all mapped against the algorithm." },
  { q: "Can the system publish content automatically?", a: "Yes. We connect to your platforms and set up auto-scheduling so content goes out at the optimal time for your audience. You can review and approve everything before it publishes, or set it to fully automatic, your call." },
  { q: "How do you keep content aligned to our brand?", a: "We build your brand voice and style guide into the AI system from the start, your tone, your visual identity, your message. Every output is filtered through your mission (grow community, drive sales, or build presence) before it's surfaced in your dashboard." },
  { q: "What platforms do you support?", a: "Instagram, TikTok, YouTube Shorts, LinkedIn, X (Twitter), and Facebook. We prioritise the platforms that matter most for your business and build the content pipeline around them." },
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

export default function SocialMediaAutomation() {
  return (
    <PageTransition>
      <SEO
        title="Social Media Automation Systems | AI Content Generation Done For You, Autoploy"
        description="We build AI content generation systems using Higgsfield and top tools, custom dashboard, algorithm-aligned calendar, hook engineering, and every piece routed to your brand's mission."
      />
      <div className="pt-28 pb-24 md:pt-36 md:pb-32 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <Link href="/services" className="inline-flex items-center text-base text-gray-500 hover:text-primary mb-10 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" /> Services
            </Link>
          </FadeIn>

          {/* ===== HERO ===== */}
          <FadeIn className="text-center mb-24">
            <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
              <span className="text-sm text-primary font-medium tracking-wide uppercase">AI Content, built around your brand</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">Generate · Plan · Publish · Grow</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">
              Social media content, generated, planned & published for you.
            </h1>
            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-3xl mx-auto">
              We build your AI content system using Higgsfield and the best tools for your niche, custom dashboard, algorithm-aligned calendar, hook engineering, and every piece routed back to your brand's mission.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20Social%20Media%20Automation%20Systems." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
            <p className="text-sm text-gray-500 mt-3">Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide</p>
            <TrustpilotBadge />
          </FadeIn>

          {/* ===== WHAT WE BUILD ===== */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">What We Build</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Your Complete AI Content Engine</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {useCases.map((item) => (
                <div key={item.label} className="card-elevated p-7 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-gray-900 shrink-0">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="text-base font-medium text-gray-900">{item.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* ===== DELIVERABLES ===== */}
          <FadeIn className="mb-28">
            <h3 className="text-2xl font-semibold text-gray-900 text-center mb-10">Here's exactly what you get:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-14">
              {deliverables.map((item, i) => (
                <div key={i} className="flex items-start gap-3 card-elevated p-5">
                  <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-base text-gray-600">{item}</span>
                </div>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20Social%20Media%20Automation%20Systems." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
          </FadeIn>

          {/* ===== MISSION SECTION ===== */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Built Around Your Goal</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5 text-center">Every piece of content has a purpose</h2>
            <p className="text-gray-500 text-lg text-center max-w-2xl mx-auto mb-14">
              Before we generate a single frame, we lock in your mission. Every post, reel, and short routes back to one of three goals:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {[
                {
                  Icon: Users,
                  title: "Grow the Community",
                  desc: "Shares, saves, and follows, content built to attract the right audience and keep them.",
                },
                {
                  Icon: TrendingUp,
                  title: "Drive More Sales",
                  desc: "Hook-to-CTA content: demos, social proof, and offers that move viewers from scroll to purchase.",
                },
                {
                  Icon: Globe,
                  title: "Build Online Presence",
                  desc: "Consistent output across platforms that builds authority and makes your brand impossible to ignore.",
                },
              ].map(({ Icon, title, desc }) => (
                <div key={title} className="card-elevated p-8 text-center">
                  <div className="w-12 h-12 rounded-2xl bg-primary/8 flex items-center justify-center mx-auto mb-5">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900 mb-3">{title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* ===== VIDEO STYLES ===== */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Video Format</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5 text-center">Founder-Led or UGC? We build both.</h2>
            <p className="text-gray-500 text-lg text-center max-w-2xl mx-auto mb-14">
              The best-performing content picks its style intentionally. We set up the right pipeline for your audience, or both in parallel.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="card-elevated p-8">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Play className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">Founder-Led</h3>
                </div>
                <p className="text-gray-500 leading-relaxed mb-5">
                  Puts your face and voice on the brand. Builds trust, authority, and personal connection, the format that's dominating every platform right now.
                </p>
                <ul className="space-y-2.5">
                  {[
                    "Story-driven scripts and talking points",
                    "Hook templates engineered for the first 5 seconds",
                    "Professional but authentic visual style",
                    "Personality-first, algorithm-second",
                  ].map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-primary shrink-0" />{f}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="card-elevated p-8">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                    <Video className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">UGC Style</h3>
                </div>
                <p className="text-gray-500 leading-relaxed mb-5">
                  Looks and feels organic, like a real customer sharing their experience. Designed to blend into the feed and drive engagement without looking like an ad.
                </p>
                <ul className="space-y-2.5">
                  {[
                    "Raw, relatable formats that convert at scale",
                    "Hook-first structure for scroll-stopping retention",
                    "Works without you ever appearing on camera",
                    "Scales across products, services, and testimonials",
                  ].map((f, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <Check className="w-4 h-4 text-primary shrink-0" />{f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>

          {/* ===== HOW IT WORKS ===== */}
          <FadeIn className="mb-28">
            <HowItWorksSection steps={[
              {
                step: "01",
                title: "Brand & Mission Audit",
                desc: "We study your existing content, your goals (grow community / drive sales / build presence), and your audience to define your content strategy and set the foundation for the AI system.",
                visual: <BarVisual items={[
                  { label: "Script writing", value: "10h/wk", pct: 83 },
                  { label: "Video editing", value: "8h/wk", pct: 67 },
                  { label: "Scheduling & posting", value: "4h/wk", pct: 33 },
                  { label: "Captions & hashtags", value: "3h/wk", pct: 25 },
                ]} summary="25 hrs/week returned to you" />,
              },
              {
                step: "02",
                title: "System Build & Dashboard Setup",
                desc: "We configure your AI content engine using Higgsfield and the best tools for your niche. Your custom dashboard is set up so you can see what's planned, generated, and live, all in one place.",
                visual: <FlowVisual inputLabel="Your Brand" nodes={["Higgsfield", "AI Engine"]} outputLabel="Dashboard" />,
              },
              {
                step: "03",
                title: "Hook & Style Engineering",
                desc: "We define your video format (founder-led or UGC), engineer your hook templates for the critical first 5 seconds, and build your algorithm-aligned content calendar based on your goals.",
                visual: <TimelineVisual milestones={[
                  { label: "Audit", sub: "Week 1", done: true },
                  { label: "Strategy", sub: "Week 2", done: true },
                  { label: "Build", sub: "Week 3", active: true },
                  { label: "Launch", sub: "Week 4" },
                ]} />,
              },
              {
                step: "04",
                title: "Launch, Publish & Optimise",
                desc: "Go live across your platforms. We track performance, feed that data back into the system, and keep refining your content pipeline over 30 days.",
                visual: <MetricVisual items={[
                  { value: "5-sec", label: "Hook-First" },
                  { value: "Multi", label: "Platform" },
                  { value: "Mission", label: "Aligned" },
                  { value: "30-day", label: "Tuning" },
                ]} />,
              },
            ]} />
          </FadeIn>

          {/* Past Client Work */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Real Client Results</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5 text-center">What we've built for clients like you</h2>
            <p className="text-gray-500 text-center max-w-xl mx-auto mb-12">Real social media automation systems, no fluff, no fake metrics.</p>
            <div className="grid md:grid-cols-2 gap-5 mb-8">
              {[
                { client: "La Truie (@latruie.hq)", title: "3-Agent Social Media System", metric: "Fully autonomous content production across UGC, founder-led, and AI video formats. Creative Director → AI Producer → Analytics Agent loop.", tags: ["Higgs Field", "Seed AI", "UGC", "Instagram"] },
                { client: "E-commerce Brand, Confidential", title: "AI Content Engine for DTC Brand", metric: "7 pieces of content per week produced automatically. Product-led hooks, lifestyle visuals, and trending audio, all on brand.", tags: ["AI Video", "DTC", "Content Calendar"] },
                { client: "Personal Brand & Coach", title: "Founder-Led Video Pipeline", metric: "Talking-head scripts, hooks, and captions generated weekly from a 10-minute voice memo. Posted across Instagram, TikTok, and LinkedIn.", tags: ["Founder Content", "Multi-Platform", "Hooks"] },
                { client: "Agency, Multiple Clients", title: "White-Label Content Automation", metric: "Agency uses our system to produce social content for 8 clients simultaneously, one system, one dashboard, fully separated by brand.", tags: ["Agency", "White-Label", "Dashboard"] },
              ].map(p => (
                <div key={p.title} className="card-elevated p-7 flex flex-col gap-3">
                  <p className="text-xs font-semibold text-primary uppercase tracking-widest">{p.client}</p>
                  <h3 className="text-base font-semibold text-gray-900">{p.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{p.metric}</p>
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-1">
                    {p.tags.map(tag => <span key={tag} className="px-2 py-0.5 text-xs bg-gray-50 text-gray-500 rounded-full border border-gray-100">{tag}</span>)}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center">
              <Link href="/past-projects?category=social-media-automation" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 text-gray-700 font-medium text-sm hover:border-primary hover:text-primary transition-colors">
                View all Social Media Automation projects →
              </Link>
            </div>
          </FadeIn>

          {/* ===== WHY CLIENTS CHOOSE US ===== */}
          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Why Clients Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {stats.map((s) => (
                <div key={s.label} className="card-elevated p-8 text-center">
                  <p className="text-4xl font-bold text-primary mb-3">{s.value}</p>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{s.label}</h3>
                  <p className="text-sm text-gray-500">{s.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* ===== TRUSTPILOT REVIEWS ===== */}
          <FadeIn className="mb-28">
            <GoogleReviewsMarquee />
          </FadeIn>

          {/* ===== FAQ ===== */}
          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-10">Frequently Asked Questions</h2>
            <div className="max-w-2xl">{faqs.map((faq, i) => (<FAQItem key={i} q={faq.q} a={faq.a} />))}</div>
          </FadeIn>

          {/* ===== BOTTOM CTA ===== */}
          <FadeIn>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.06),transparent_60%)]" />
              <div className="relative z-10">
                <p className="text-sm text-primary font-medium tracking-widest uppercase mb-4">Limited Availability</p>
                <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5">Start building content that actually grows your brand.</h2>
                <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Book a call and we'll scope your AI content system, dashboard, tools, strategy, and launch plan. No commitment.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
                  <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20Social%20Media%20Automation%20Systems." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </PageTransition>
  );
}

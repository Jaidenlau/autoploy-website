import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, PhoneMissed, Moon, Users, DollarSign, Clock, EyeOff, Zap, Mic, CalendarCheck, HelpCircle, Filter, ArrowRightLeft, Layers, FileText, X, AlertTriangle } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";

import { SEO } from "@/components/SEO";
const painPoints = [
  { icon: PhoneMissed, title: "Missing Calls While Working", body: "You're with a client or on a job. Phone rings. They don't leave a voicemail, they call your competitor." },
  { icon: Moon, title: "After-Hours = Zero Coverage", body: "Customers call at 8pm, weekends, holidays. 80% hang up when they hear voicemail. Revenue walks out every night." },
  { icon: Users, title: "One Receptionist, One Call", body: "3 calls at once = 2 go to hold or voicemail. You're paying full-time salary for one conversation at a time." },
  { icon: DollarSign, title: "Receptionists Cost $3-5K/Month", body: "Salary, benefits, sick days, training, turnover. Still can't work nights, weekends, or holidays." },
  { icon: Clock, title: "Callers Hate Holding", body: "60% of customers say hold time is the most frustrating part. Long waits = bad reviews and lost clients." },
  { icon: EyeOff, title: "You Don't Know What You're Losing", body: "Most owners don't track missed calls. 5 missed today or 50? You're flying blind on your biggest revenue channel." },
];

const features = [
  { icon: Zap, title: "Answers Every Call Instantly", body: "No rings, no hold music, no voicemail. Every call picked up in under 1 second, 2pm Tuesday or 11pm Christmas." },
  { icon: Mic, title: "Sounds Like a Real Person", body: "Natural conversation, not a robot menu. Greets callers by name, understands what they need, responds naturally." },
  { icon: CalendarCheck, title: "Books Appointments Live", body: "Checks your live availability and books on the spot. Confirmation sent to both of you. No double-booking." },
  { icon: HelpCircle, title: "Answers Your FAQs", body: "Pricing, hours, location, services, your AI handles the 80% of routine calls so you only deal with ones that need you." },
  { icon: Filter, title: "Qualifies Leads", body: "Asks the right questions: What do you need? Budget? Timeline? Leads reach you pre-qualified and ready to close." },
  { icon: ArrowRightLeft, title: "Transfers When Needed", body: "Complex issue or VIP caller? AI transfers to you instantly with full context of what was discussed." },
  { icon: Layers, title: "Handles 100 Calls at Once", body: "5 people call simultaneously? All 5 answered instantly. No hold queues, no busy signals." },
  { icon: FileText, title: "Logs Everything to CRM", body: "Every call recorded, transcribed, summarized. Caller info, resolution, next steps, all logged automatically." },
];

const industries = [
  "Medical & Dental Offices", "Law Firms", "Real Estate", "Home Services (HVAC, Plumbing, Electrical)",
  "Restaurants", "Auto Dealerships & Repair", "Insurance Agencies", "Fitness & Wellness",
  "Property Management", "E-Commerce & Retail",
];

const comparisonRows = [
  { feature: "Available 24/7/365", ai: "Yes", human: "No", vm: "Yes (nobody uses it)" },
  { feature: "Answers instantly", ai: "< 1 second", human: "If not busy", vm: "No" },
  { feature: "Multiple calls at once", ai: "Unlimited", human: "1 at a time", vm: "No" },
  { feature: "Books appointments", ai: "Yes", human: "Yes", vm: "No" },
  { feature: "Qualifies leads", ai: "Yes", human: "Inconsistent", vm: "No" },
  { feature: "Logs to CRM", ai: "Automatic", human: "If they remember", vm: "No" },
  { feature: "Calls in sick", ai: "Never", human: "Regularly", vm: "N/A" },
  { feature: "Needs training", ai: "One-time setup", human: "Ongoing", vm: "N/A" },
];

const faqs = [
  { q: "Will callers know it's AI?", a: "Most won't. Natural language, conversational tone, customized voice and personality. Callers just think you hired a great receptionist." },
  { q: "What if AI can't handle a call?", a: "It transfers to you instantly with full context, what was asked, what was discussed, what they need." },
  { q: "Do I need a new phone number?", a: "No. We connect to your existing business number. Customers call the same number they always have." },
  { q: "I already have a receptionist.", a: "Perfect. AI handles overflow, after-hours, and weekends. Your receptionist handles VIPs and complex issues." },
  { q: "How fast can this be set up?", a: "Most AI phone agents are live within 48-72 hours." },
  { q: "Can it handle Spanish / other languages?", a: "Yes. We set up multilingual support based on your customer base." },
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

export default function AICallCenters() {
  return (
    <PageTransition>
      <SEO title="24/7 AI Receptionist | Never Miss A Call Again, Autoploy" description="AI phone agents that answer calls, book appointments, qualify leads, and follow up, even at 2AM. No hold music, no missed revenue." />
      <div className="min-h-screen">
        <section className="bg-white pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn><Link href="/services" className="inline-flex items-center text-base text-gray-500 hover:text-primary mb-10 transition-colors"><ArrowLeft className="w-5 h-5 mr-2" /> Services</Link></FadeIn>

          <FadeIn className="text-center mb-24">
            <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
              <span className="text-sm text-primary font-medium tracking-wide uppercase">AI Phone Agents</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">Powered by Retell AI</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">24/7/365 Coverage</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">Never Miss Another Customer Call Again</h1>
            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-2xl mx-auto">74% of calls to small businesses go unanswered. Every missed call is a lost customer. We use Retell AI to build voice agents that pick up every single call, 24/7, 365.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%2024%2F7%20AI%20Receptionist." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
            <p className="text-sm text-gray-500">We'll show you how many calls you're missing and what it's costing you.</p>
            <p className="text-sm text-gray-500 mt-3">Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide</p>
            <TrustpilotBadge />
          </FadeIn>
        </div>
        </section>

        <section className="pb-24 md:pb-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <FadeIn className="mb-28">
            <p className="text-sm text-red-400 font-medium tracking-widest uppercase mb-3 text-center">The Problem</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">This Is Costing You More Than You Think</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {painPoints.map((item) => (
                <div key={item.title} className="card-elevated p-7">
                  <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center mb-4">
                    <item.icon className="w-5 h-5 text-red-400" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">The Solution</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4 text-center">A Receptionist That Never Sleeps</h2>
            <p className="text-base text-gray-500 text-center mb-14">Built on Retell AI, handles 100 calls at once. Never calls in sick. Costs a fraction of a hire.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {features.map((item) => (
                <div key={item.title} className="card-elevated p-6 flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                    <item.icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-gray-900 mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Industries That Need This</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 max-w-4xl mx-auto">
              {industries.map((ind) => (
                <div key={ind} className="rounded-xl border border-gray-200 bg-gray-50 py-4 px-5 flex items-center gap-3">
                  <Check className="w-4 h-4 text-primary shrink-0" />
                  <span className="text-sm font-medium text-gray-600">{ind}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4 text-center">The Math That Makes This Obvious</h2>
            <p className="text-base text-gray-500 text-center mb-10 max-w-2xl mx-auto">The average missed call costs $100-$1,200. Missing just 5 calls a day?</p>
            <div className="max-w-2xl mx-auto rounded-xl border border-gray-200 bg-gray-50 p-8">
              <div className="space-y-4 text-center">
                <p className="text-lg text-gray-600">5 missed calls × <span className="text-gray-900 font-semibold">$200 avg value</span> = <span className="text-red-400 font-bold text-2xl">$1,000/day lost</span></p>
                <p className="text-lg text-gray-600">That's <span className="text-red-400 font-bold text-2xl">$30,000/month</span> walking out the door</p>
                <div className="border-t border-gray-200 pt-4 mt-4">
                  <p className="text-base text-primary font-semibold">One recovered call pays for an entire month of service.</p>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-10 text-center">AI vs Human vs Voicemail</h2>
            <div className="overflow-x-auto">
              <table className="w-full max-w-4xl mx-auto text-sm">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-4 px-4 text-gray-500 font-medium"></th>
                    <th className="text-center py-4 px-4 text-primary font-semibold">AI Agent</th>
                    <th className="text-center py-4 px-4 text-gray-400 font-medium">Receptionist</th>
                    <th className="text-center py-4 px-4 text-gray-400 font-medium">Voicemail</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row.feature} className="border-b border-gray-100">
                      <td className="py-3 px-4 text-gray-600 font-medium">{row.feature}</td>
                      <td className="py-3 px-4 text-center text-green-400 font-medium">{row.ai}</td>
                      <td className="py-3 px-4 text-center text-gray-500">{row.human}</td>
                      <td className="py-3 px-4 text-center text-gray-400">{row.vm}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <HowItWorksSection heading="How We Set It Up" steps={[
              {
                step: "01",
                title: "Call Audit (Free)",
                desc: "We analyze your call volume, missed calls, and what it's costing you. You'll see the exact dollar amount.",
                visual: <BarVisual items={[
                  { label: "After-hours calls missed", value: "40%", pct: 100 },
                  { label: "Lunchtime overflow", value: "25%", pct: 63 },
                  { label: "Weekend calls lost", value: "80%", pct: 80 },
                  { label: "Hold-time drop-offs", value: "15%", pct: 38 },
                ]} summary="Revenue lost daily, now captured" />,
              },
              {
                step: "02",
                title: "We Build Your AI Agent",
                desc: "Using Retell AI, we create a voice agent trained on your business, services, pricing, FAQs, booking rules, and tone of voice. Sounds like your receptionist.",
                visual: <FlowVisual inputLabel="Caller" nodes={["FAQ", "Booking", "Escalate"]} outputLabel="Resolved ✓" />,
              },
              {
                step: "03",
                title: "Connect Your Phone Line",
                desc: "Connects to your existing number. No new number needed. Calls route through AI first, then to you when needed.",
                visual: <TimelineVisual milestones={[
                  { label: "Audit", sub: "Free", done: true },
                  { label: "Train", sub: "Week 1", done: true },
                  { label: "Test", sub: "Week 2", active: true },
                  { label: "Live", sub: "Week 3" },
                ]} />,
              },
              {
                step: "04",
                title: "Every Call Answered",
                desc: "From day one, every call gets picked up. Dashboard shows call volume, outcomes, bookings, and leads captured.",
                visual: <MetricVisual items={[
                  { value: "24/7", label: "Coverage" },
                  { value: "0", label: "Missed Calls" },
                  { value: "Auto", label: "Bookings" },
                  { value: "Every", label: "Call Logged" },
                ]} />,
              },
            ]} />
          </FadeIn>

          {/* Past Client Work */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Real Client Results</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5 text-center">What we've built for clients like you</h2>
            <p className="text-gray-500 text-center max-w-xl mx-auto mb-12">Real AI receptionist deployments, no fluff, no fake metrics.</p>
            <div className="grid md:grid-cols-2 gap-5 mb-8">
              {[
                { client: "Chiropractic Clinic", title: "After-Hours Call Handling", metric: "22 after-hours bookings in month one, calls that would have gone to voicemail or a competitor.", tags: ["Retell AI", "Healthcare", "Appointment Booking"] },
                { client: "Veterinary Practice, Sydney", title: "Veterinary Clinic Phone Agent", metric: "45% more appointments booked after hours. Emergency triage built in, forwards urgent calls instantly.", tags: ["Call Center AI", "Healthcare", "Triage"] },
                { client: "Real Estate Agency", title: "24/7 Property Enquiry Agent", metric: "Answers every inbound enquiry, qualifies buyers vs renters, and books property viewings in real time.", tags: ["Real Estate", "Lead Qualification", "Booking"] },
                { client: "Home Services Company", title: "Multi-Trade Booking Agent", metric: "Handles inbound calls for HVAC, plumbing, and electrical across 3 service areas simultaneously, no hold queues.", tags: ["Home Services", "Multi-Location", "CRM Sync"] },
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
              <Link href="/past-projects?category=ai-call-centers" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 text-gray-700 font-medium text-sm hover:border-primary hover:text-primary transition-colors">
                View all AI Receptionist projects →
              </Link>
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <GoogleReviewsMarquee />
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-10">FAQ</h2>
            <div className="max-w-2xl">{faqs.map((faq, i) => (<FAQItem key={i} q={faq.q} a={faq.a} />))}</div>
          </FadeIn>

          <FadeIn>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.06),transparent_60%)]" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-5">Every Missed Call Is a Customer You'll Never Get Back</h2>
                <p className="text-gray-500 text-lg mb-10 max-w-md mx-auto">Stop letting revenue ring out. Let AI pick up.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
                  <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
                  <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%2024%2F7%20AI%20Receptionist." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
                </div>
                <p className="text-sm text-gray-400">15 minutes. No commitment. We'll show you what you're losing.</p>
              </div>
            </div>
          </FadeIn>
        </div>
        </section>
      </div>
    </PageTransition>
  );
}

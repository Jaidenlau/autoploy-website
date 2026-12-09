import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, CalendarCheck, Heart, Users, Clock, Headphones, MessageCircle, Star, Gift, Bell, Repeat, Mail } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";

import { SEO } from "@/components/SEO";
const deliverables = [
  "AI booking & scheduling agent, handles appointments via chat, voice, web, WhatsApp, and Instagram 24/7",
  "Automated review replies, responds to Google reviews in your brand voice",
  "Loyalty & rewards automation, tracks customer engagement, sends rewards, and re-engages lapsed clients",
  "Customer messaging, replies to DMs, emails, and inquiries instantly across all channels",
  "Personalised follow-ups, thank-you messages, birthday offers, and return visit nudges",
  "No-show & cancellation reduction, automated reminders via SMS and WhatsApp before every appointment",
  "Lead capture & qualification, turns inquiries into booked appointments automatically",
  "Customer preference tracking, remembers past interactions, preferences, and history",
  "Multi-channel deployment, website, WhatsApp, Instagram, Facebook, email, and phone",
  "30-day support and optimization included",
];

const useCases = [
  { icon: CalendarCheck, label: "Appointment booking & scheduling 24/7" },
  { icon: MessageCircle, label: "Replying to customer messages & DMs" },
  { icon: Heart, label: "Loyalty & rewards program management" },
  { icon: Star, label: "Review monitoring & auto-replies" },
  { icon: Gift, label: "Personalised offers & promotions" },
  { icon: Bell, label: "Booking reminders & no-show prevention" },
  { icon: Users, label: "Lead capture & qualification" },
  { icon: Clock, label: "Waitlist & availability management" },
  { icon: Repeat, label: "Win-back campaigns for lapsed customers" },
  { icon: Mail, label: "Post-visit follow-ups & feedback collection" },
  { icon: Headphones, label: "Customer complaint handling & escalation" },
  { icon: Users, label: "Customer preference & VIP tracking" },
];

const stats = [
  { value: "24/7", label: "Always Available", desc: "Handles bookings, messages, and customer questions even outside business hours" },
  { value: "3x", label: "More Repeat Customers", desc: "Proactive loyalty engagement and personalised follow-ups drive customers back" },
  { value: "80%", label: "Fewer No-Shows", desc: "Automated reminders and confirmations dramatically reduce missed appointments" },
];

const faqs = [
  { q: "What types of businesses is this for?", a: "Any business that deals with customers, salons, clinics, restaurants, gyms, agencies, professional services, retail, and more. If you book appointments or communicate with customers, this is for you." },
  { q: "Does it integrate with my booking system?", a: "Yes. We integrate with Calendly, Acuity, Google Calendar, and most major booking platforms. The AI checks real-time availability and books directly in your system." },
  { q: "How does the loyalty program work?", a: "The AI tracks customer visits and spending, automatically sends rewards when milestones are hit, and re-engages customers who haven't visited in a while, all without you lifting a finger." },
  { q: "What about review management?", a: "The AI monitors your Google reviews, drafts thoughtful replies in your brand voice, and alerts you to any negative reviews that need personal attention." },
  { q: "Can it work across Instagram, WhatsApp, and our website?", a: "Yes. We deploy the AI across all your customer channels, website chat, Instagram DMs, WhatsApp, Facebook Messenger, email, and phone." },
  { q: "What if a customer has a complaint?", a: "The AI is trained to handle complaints empathetically, offer solutions when possible, and seamlessly escalate to a human team member when needed. You set the escalation rules." },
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

export default function RestaurantAIAgent() {
  return (
    <PageTransition>
      <SEO title="AI Customer Concierge | WhatsApp, Email & Chat Support, Autoploy" description="AI that handles customer inquiries across WhatsApp, email, and chat. Knows your products, resolves issues, routes hot leads to your team." />
      <div className="pt-28 pb-24 md:pt-36 md:pb-32 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn><Link href="/services" className="inline-flex items-center text-base text-gray-500 hover:text-primary mb-10 transition-colors"><ArrowLeft className="w-5 h-5 mr-2" /> Services</Link></FadeIn>

          <FadeIn className="text-center mb-24">
            <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
              <span className="text-sm text-primary font-medium tracking-wide uppercase">AI Customer Concierge</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">Bookings, Loyalty & Customer Communication</span>
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">Your business's AI concierge for everything customer.</h1>
            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-3xl mx-auto">An AI-powered assistant that handles bookings, replies to customers, manages loyalty programs, sends reminders, follows up after visits, and keeps every customer coming back, 24/7, across every channel.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20AI%20Customer%20Concierge." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
            <p className="text-sm text-gray-500 mt-3">Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide</p>
            <TrustpilotBadge />
          </FadeIn>

          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Capabilities</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Everything Your Customer-Facing Team Needs</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {useCases.map((item, i) => (
                <div key={i} className="card-elevated p-7 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-gray-900 shrink-0"><item.icon className="w-5 h-5" /></div>
                  <span className="text-base font-medium text-gray-900">{item.label}</span>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <h3 className="text-2xl font-semibold text-gray-900 text-center mb-10">Here's exactly what you get:</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-3xl mx-auto mb-14">
              {deliverables.map((item, i) => (<div key={i} className="flex items-start gap-3 card-elevated p-5"><Check className="w-5 h-5 text-primary shrink-0 mt-0.5" /><span className="text-base text-gray-600">{item}</span></div>))}
            </div>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20AI%20Customer%20Concierge." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <HowItWorksSection steps={[
              {
                step: "01",
                title: "Tell Us About Your Business",
                desc: "Share your services, booking process, customer channels, and what you need help with. We design the perfect AI concierge.",
                visual: <BarVisual items={[
                  { label: "Booking requests", value: "50/day", pct: 100 },
                  { label: "Menu & FAQ questions", value: "30/day", pct: 60 },
                  { label: "Loyalty enquiries", value: "20/day", pct: 40 },
                  { label: "Follow-up messages", value: "10/day", pct: 20 },
                ]} summary="Every customer interaction automated" />,
              },
              {
                step: "02",
                title: "We Build Your AI Agent",
                desc: "We train it on your services, policies, brand voice, and booking system. It learns how you talk to customers.",
                visual: <FlowVisual inputLabel="Customer" nodes={["Booking", "Support", "Loyalty"]} outputLabel="Happy Guest" />,
              },
              {
                step: "03",
                title: "Connect Your Channels",
                desc: "We deploy across your website, Instagram, WhatsApp, Google, email, phone, everywhere your customers reach you.",
                visual: <TimelineVisual milestones={[
                  { label: "Build", sub: "Week 1", done: true },
                  { label: "Test", sub: "Week 2", done: true },
                  { label: "Connect", sub: "Week 3", active: true },
                  { label: "Live", sub: "24/7" },
                ]} />,
              },
              {
                step: "04",
                title: "Go Live",
                desc: "Your AI concierge starts handling bookings, replying to messages, managing loyalty, and following up with customers, 24/7.",
                visual: <MetricVisual items={[
                  { value: "24/7", label: "Always On" },
                  { value: "Auto", label: "Bookings" },
                  { value: "Loyalty", label: "Tracked" },
                  { value: "0", label: "Missed Messages" },
                ]} />,
              },
            ]} />
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Why Businesses Choose Us</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {stats.map((s) => (<div key={s.label} className="card-elevated p-8 text-center"><p className="text-4xl font-bold text-primary mb-3">{s.value}</p><h3 className="text-base font-semibold text-gray-900 mb-2">{s.label}</h3><p className="text-sm text-gray-500">{s.desc}</p></div>))}
            </div>
          </FadeIn>

          <FadeIn className="mb-28">
            <GoogleReviewsMarquee />
          </FadeIn>

          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-10">Frequently Asked Questions</h2>
            <div className="max-w-2xl">{faqs.map((faq, i) => (<FAQItem key={i} q={faq.q} a={faq.a} />))}</div>
          </FadeIn>

          <FadeIn>
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.06),transparent_60%)]" />
                <div className="relative z-10">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-4">Limited Availability</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5">Let your team focus on what matters.</h2>
            <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Book a call and we'll show you how an AI concierge can handle your bookings, customer messages, and loyalty, so your team can focus on delivering great service.</p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">Book a FREE Strategy Call</a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20the%20AI%20Customer%20Concierge." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">Message Us on WhatsApp</a>
            </div>
          
                </div>
              </div>
          </FadeIn>
        </div>
      </div>
    </PageTransition>
  );
}

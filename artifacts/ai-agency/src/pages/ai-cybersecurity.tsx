import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { ArrowLeft, Check, ChevronDown, Shield, AlertTriangle, Mail, Lock, Eye, Zap, Building2, Briefcase, HeartPulse, Scale } from "lucide-react";
import { useState } from "react";
import { TrustpilotBadge } from "@/components/TrustpilotReviews";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import { HowItWorksSection, BarVisual, FlowVisual, TimelineVisual, MetricVisual } from "@/components/HowItWorks";
import { SEO } from "@/components/SEO";

const pillTags = [
  { icon: Shield, text: "24/7 AI threat monitoring, never sleeping, never missing a signal" },
  { icon: AlertTriangle, text: "Phishing, malware, and social engineering caught before they land" },
  { icon: Lock, text: "Firewall, spam defense, and email security managed for you" },
];

const threats = [
  {
    icon: Mail,
    title: "Phishing Attacks",
    desc: "AI detects phishing emails, fake domains, and credential harvesting attempts before they reach your team, in real time.",
  },
  {
    icon: AlertTriangle,
    title: "Spam & Email Abuse",
    desc: "Bulk spam campaigns, spoofed senders, and malicious attachments blocked automatically. Your inbox stays clean.",
  },
  {
    icon: Lock,
    title: "Firewall Breaches",
    desc: "Unauthorized access attempts, port scanning, and intrusion efforts flagged and blocked 24/7.",
  },
  {
    icon: Eye,
    title: "Social Engineering",
    desc: "Impersonation attempts, fake vendor emails, and insider threat patterns identified before damage is done.",
  },
  {
    icon: Zap,
    title: "Ransomware & Malware",
    desc: "Suspicious file activity, unusual encryption behavior, and known malware signatures caught and isolated.",
  },
  {
    icon: Shield,
    title: "Real-Time Response",
    desc: "Automated containment protocols triggered the moment a threat is confirmed, not hours later when it's too late.",
  },
];

const deliverables = [
  "24/7 AI-powered threat monitoring across your entire environment",
  "Phishing detection and email security across all inboxes",
  "Firewall management and unauthorized access prevention",
  "Spam filtering and malicious attachment blocking",
  "Social engineering and impersonation detection",
  "Ransomware and malware behavioral monitoring",
  "Real-time automated response and containment",
  "Daily security briefings, what was caught, what was blocked",
  "Monthly threat intelligence report",
  "30-day onboarding support and system tuning",
];

const audiences = [
  {
    icon: Building2,
    title: "SMEs",
    desc: "Enterprise-level security at a fraction of the cost of an internal team",
  },
  {
    icon: Briefcase,
    title: "Financial Services",
    desc: "Protect client data, financial records, and regulatory compliance automatically",
  },
  {
    icon: HeartPulse,
    title: "Healthcare",
    desc: "HIPAA-conscious protection for patient data and sensitive medical records",
  },
  {
    icon: Scale,
    title: "Legal & Professional",
    desc: "Client confidentiality and privileged communications protected around the clock",
  },
];

const stats = [
  { value: "24/7", label: "Always Monitoring", desc: "No sleep, no gaps, no blind spots in your protection" },
  { value: "<1 min", label: "Threat Response", desc: "Automated containment triggered the moment a threat is confirmed" },
  { value: "0", label: "Manual Oversight Needed", desc: "The AI handles detection, response, and reporting automatically" },
];

const faqs = [
  {
    q: "What kinds of threats does this cover?",
    a: "Phishing emails, spam campaigns, firewall intrusion attempts, social engineering attacks, malware and ransomware behavior, unauthorized access, and more. We monitor across your email, network, and endpoints.",
  },
  {
    q: "Do I need to install anything?",
    a: "We handle the full setup. Depending on your environment, we'll deploy lightweight monitoring agents and connect to your existing email and network infrastructure. Most setups are complete in 2–5 days.",
  },
  {
    q: "What happens when a threat is detected?",
    a: "Automated response protocols trigger immediately, the threat is contained, you're alerted, and a full incident report is generated. You stay informed without having to manage the response yourself.",
  },
  {
    q: "Will this slow down our systems?",
    a: "No. Our monitoring runs in the background with minimal resource footprint. Your team won't notice it's there, until it saves them from a breach.",
  },
  {
    q: "What if we already have some security tools?",
    a: "We can work alongside your existing stack. In most cases, our AI layer adds detection capabilities your current tools miss, especially around social engineering and behavioral anomalies.",
  },
  {
    q: "How do we get reports on what's being blocked?",
    a: "You'll receive a daily briefing of blocked threats and a monthly intelligence report covering threat patterns, attack trends, and your overall security posture.",
  },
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

export default function AICybersecurity() {
  return (
    <PageTransition>
      <SEO title="Managed AI Cybersecurity | 24/7 Threat Protection, Autoploy" description="AI-powered cybersecurity that monitors, detects, and responds to threats 24/7, phishing, spam, firewall breaches, and more. Managed for you, always on." />
      <div className="pt-28 pb-24 md:pt-36 md:pb-32 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

          <FadeIn>
            <Link href="/services" className="inline-flex items-center text-base text-gray-500 hover:text-primary mb-10 transition-colors">
              <ArrowLeft className="w-5 h-5 mr-2" /> Services
            </Link>
          </FadeIn>

          {/* HERO */}
          <FadeIn className="text-center mb-24">
            <div className="flex items-center justify-center gap-3 mb-8 flex-wrap">
              <span className="text-sm text-primary font-medium tracking-wide uppercase">Managed AI Cybersecurity · 24/7</span>
              <span className="text-sm text-gray-400">·</span>
              <span className="text-sm text-gray-500 tracking-wide uppercase">Threats Stopped Before They Land</span>
            </div>

            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-[1.05] mb-8 max-w-4xl mx-auto">
              Your business, protected 24/7 by AI.
            </h1>

            <p className="text-gray-500 text-xl md:text-2xl mb-12 max-w-2xl mx-auto">
              Phishing. Spam. Firewall breaches. Social engineering. Ransomware. AI monitors, detects, and responds to every threat, around the clock, automatically.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-4">
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                Book a FREE Strategy Call
              </a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20Managed%20AI%20Cybersecurity." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                Message Us on WhatsApp
              </a>
            </div>
            <p className="text-sm text-gray-500 mt-3">
              Trusted by <span className="text-gray-900 font-medium">100+</span> businesses and clients worldwide
            </p>
            <TrustpilotBadge />
          </FadeIn>

          {/* WHAT WE PROTECT AGAINST */}
          <FadeIn className="mb-28">
            <div className="text-center mb-14">
              <p className="text-sm text-primary font-medium mb-4 tracking-wide uppercase">
                Threats We Manage
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Every attack vector. Covered.
              </h2>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto">
                Cybercriminals don't work 9-to-5 and neither does our AI. Every threat vector is monitored continuously, with automated response when something is confirmed.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
              {threats.map((threat) => (
                <div key={threat.title} className="card-elevated p-7">
                  <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary mb-5">
                    <threat.icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{threat.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{threat.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
              {pillTags.map((tag) => (
                <span key={tag.text} className="inline-flex items-center gap-2 text-sm text-gray-500 border border-gray-200 rounded-full px-5 py-2.5">
                  <tag.icon className="w-4 h-4 text-gray-400 shrink-0" />
                  {tag.text}
                </span>
              ))}
            </div>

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
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                Book a FREE Strategy Call
              </a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20Managed%20AI%20Cybersecurity." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                Message Us on WhatsApp
              </a>
            </div>
          </FadeIn>

          {/* WHO IT'S FOR */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Built For</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Who This Is For</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {audiences.map((a) => (
                <div key={a.title} className="card-elevated p-7 text-center">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center text-gray-900 mx-auto mb-5">
                    <a.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-semibold text-gray-900 mb-2">{a.title}</h3>
                  <p className="text-sm text-gray-500">{a.desc}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* HOW IT WORKS */}
          <FadeIn className="mb-28">
            <HowItWorksSection heading="How We Set It Up" steps={[
              {
                step: "01",
                title: "We Audit Your Current Exposure",
                desc: "We assess your email setup, network, endpoints, and existing tools, identifying gaps and priority risks before we start.",
                visual: <BarVisual items={[
                  { label: "Phishing attempts (avg/month)", value: "High risk", pct: 88 },
                  { label: "Spam & spoofed emails", value: "High volume", pct: 92 },
                  { label: "Firewall intrusion attempts", value: "Ongoing", pct: 70 },
                  { label: "Social engineering attacks", value: "Rising", pct: 75 },
                ]} summary="All monitored from day one" />,
              },
              {
                step: "02",
                title: "We Deploy the AI Security Layer",
                desc: "Monitoring agents are configured across your email, network, and endpoints, all connected to our threat intelligence system.",
                visual: <FlowVisual inputLabel="Your Environment" nodes={["Email Security", "Network Monitor", "Endpoint Watch"]} outputLabel="Protected ✓" />,
              },
              {
                step: "03",
                title: "We Tune & Harden",
                desc: "The first 30 days are about tuning, reducing false positives, tightening detection, and hardening your security posture.",
                visual: <TimelineVisual milestones={[
                  { label: "Deploy", sub: "Day 1–3", done: true },
                  { label: "Baseline", sub: "Week 1", done: true },
                  { label: "Tune", sub: "Week 2–3", active: true },
                  { label: "Harden", sub: "Week 4" },
                ]} />,
              },
              {
                step: "04",
                title: "Ongoing 24/7 Protection",
                desc: "Fully operational, detecting, blocking, and reporting on threats automatically while you focus on running your business.",
                visual: <MetricVisual items={[
                  { value: "24/7", label: "Monitoring" },
                  { value: "<1 min", label: "Response Time" },
                  { value: "0", label: "Gaps" },
                  { value: "Auto", label: "Containment" },
                ]} />,
              },
            ]} />
          </FadeIn>

          {/* Past Client Work */}
          <FadeIn className="mb-28">
            <p className="text-sm text-primary font-medium tracking-widest uppercase mb-3 text-center">Real Client Results</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5 text-center">What we've built for clients like you</h2>
            <p className="text-gray-500 text-center max-w-xl mx-auto mb-12">Because of security and privacy reasons, clients have asked not to disclose any images or videos. Below are the systems and results we can share.</p>
            <div className="grid md:grid-cols-2 gap-5 mb-8">
              {[
                { client: "Financial Services Firm, Confidential", title: "AI Threat Monitoring & Incident Response", metric: "Mean time to threat detection reduced by 78%. AI triage agent surfaces only high-confidence incidents for human review.", tags: ["Threat Detection", "Financial Services", "Real-Time"] },
                { client: "Healthcare Provider, Confidential", title: "AI Compliance & Data Governance", metric: "100% automated compliance audit trail across all patient data access events. Anomaly detection flags violations instantly.", tags: ["Compliance", "Healthcare", "Audit Trail"] },
                { client: "E-commerce Platform, Confidential", title: "Continuous Penetration Testing", metric: "31 critical vulnerabilities surfaced and patched before exploitation. Scans run against every new deployment automatically.", tags: ["Pen Testing", "E-commerce", "Vulnerability Mgmt"] },
                { client: "Legal & Professional Services, Confidential", title: "Insider Threat Detection & Access Control", metric: "Insider threat dwell time cut from 87 days to under 24 hours. Behavioural AI flags unusual access patterns in real time.", tags: ["Insider Threat", "Access Control", "Legal"] },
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
              <Link href="/past-projects?category=ai-cybersecurity" className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-gray-200 text-gray-700 font-medium text-sm hover:border-primary hover:text-primary transition-colors">
                View all Cybersecurity projects →
              </Link>
            </div>
          </FadeIn>

          {/* STATS */}
          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-14 text-center">Why AI-Managed Security Works</h2>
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

          <FadeIn className="mb-28">
            <GoogleReviewsMarquee />
          </FadeIn>

          {/* FAQ */}
          <FadeIn className="mb-28">
            <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-10">Frequently Asked Questions</h2>
            <div className="max-w-2xl">
              {faqs.map((faq, i) => <FAQItem key={i} q={faq.q} a={faq.a} />)}
            </div>
          </FadeIn>

          {/* FINAL CTA */}
          <FadeIn>
            <div className="bg-gray-50 border border-gray-100 rounded-2xl p-12 md:p-20 text-center relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.06),transparent_60%)]" />
              <div className="relative z-10">
                <p className="text-sm text-primary font-medium tracking-widest uppercase mb-4">Don't Wait for a Breach</p>
                <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-5">Every day without protection is a day of exposure.</h2>
                <p className="text-gray-500 text-lg mb-10 max-w-xl mx-auto">Book your strategy call and we'll audit your current exposure, free of charge, no commitment.</p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                  <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                    Book a FREE Strategy Call
                  </a>
                  <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20Managed%20AI%20Cybersecurity." target="_blank" rel="noopener noreferrer" className="inline-flex px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/25">
                    Message Us on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </FadeIn>

        </div>
      </div>
    </PageTransition>
  );
}

import { useState, useEffect, useRef } from "react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { SEO } from "@/components/SEO";
import { ArrowRight, Sparkles, CheckCircle2, TrendingUp, Zap, BarChart3, MessageSquare, RefreshCw } from "lucide-react";

const cyclingWords = ["product", "service", "business", "agency", "practice", "clinic", "brand"];

function TypingHeadline() {
  const [index, setIndex] = useState(0);
  const [displayed, setDisplayed] = useState("");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = cyclingWords[index];
    let timeout: ReturnType<typeof setTimeout>;
    if (!deleting && displayed.length < word.length) {
      timeout = setTimeout(() => setDisplayed(word.slice(0, displayed.length + 1)), 80);
    } else if (!deleting && displayed.length === word.length) {
      timeout = setTimeout(() => setDeleting(true), 1800);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 45);
    } else if (deleting && displayed.length === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % cyclingWords.length);
    }
    return () => clearTimeout(timeout);
  }, [displayed, deleting, index]);

  return (
    <span style={{ color: "#f97316" }}>
      {displayed}<span style={{ borderRight: "3px solid #f97316", marginLeft: 1, animation: "blink 1s step-end infinite" }}></span>
    </span>
  );
}

const aiPlatforms = [
  { label: "ChatGPT", color: "#10a37f" },
  { label: "Gemini", color: "#4285f4" },
  { label: "Perplexity", color: "#7c3aed" },
  { label: "Claude", color: "#d97706" },
];

const problems = [
  {
    num: "01",
    label: "Discovery",
    title: "Buyers ask AI first",
    body: "Before they visit a site or read a review, your customers ask AI who to choose. That answer becomes their shortlist.",
    active: true,
  },
  {
    num: "02",
    label: "The Risk",
    title: "AI names your competitors",
    body: "If AI doesn't know enough about you, it confidently recommends someone else — by name, in your category.",
    active: false,
  },
  {
    num: "03",
    label: "Blind Spot",
    title: "You never see it happen",
    body: "It never shows in your analytics. The lost sale looks like it never happened. That's the part that costs the most.",
    active: false,
  },
];

const scoreItems = [
  { label: "Visibility", pct: 38, level: "Low", color: "#ef4444" },
  { label: "Authority", pct: 45, level: "Low", color: "#f97316" },
  { label: "Coverage", pct: 53, level: "Average", color: "#eab308" },
];

const featureItems = [
  {
    icon: BarChart3,
    title: "Know where you stand.",
    desc: "See which AI platforms recommend you, which don't, and exactly what your customers see when they ask.",
    tag: "Weekly Reports",
  },
  {
    icon: MessageSquare,
    title: "Get recommended more.",
    desc: "We publish content and join online conversations so AI mentions your brand when buyers ask.",
    tag: "Active Presence",
  },
  {
    icon: TrendingUp,
    title: "See what's changing.",
    desc: "A monthly video walkthrough — what improved, what we did, and how you compare to competitors.",
    tag: "Monthly Tracking",
  },
  {
    icon: Zap,
    title: "You do nothing. Seriously.",
    desc: "After a quick onboarding, we handle everything. You run your business, we make AI send customers to you.",
    tag: "Fully Managed",
  },
];

const chatPlatforms = [
  { label: "ChatGPT", color: "#10a37f" },
  { label: "Gemini", color: "#4285f4" },
  { label: "Perplexity", color: "#7c3aed" },
  { label: "Grok", color: "#111" },
];

const problemCards = [
  { num: "01", label: "Discovery", title: "Buyers ask AI first", body: "Before they visit a site or read a review, your customers ask AI who to choose. That answer becomes their shortlist." },
  { num: "02", label: "The Risk", title: "AI names your competitors", body: "If AI doesn't know enough about you, it confidently recommends someone else — by name, in your category." },
  { num: "03", label: "Blind Spot", title: "You never see it happen", body: "It never shows in your analytics. The lost sale looks like it never happened. That's the part that costs the most." },
];

function ChatPanel({ active }: { active: number }) {
  return (
    <div style={{ background: "#fafafa", border: "1px solid #ebebeb", borderRadius: "1.5rem", overflow: "hidden", boxShadow: "0 20px 60px rgba(0,0,0,0.06)" }}>
      {/* Toolbar */}
      <div style={{ background: "#f5f5f5", borderBottom: "1px solid #ebebeb", padding: "0.75rem 1rem", display: "flex", alignItems: "center", gap: 10 }}>
        <div style={{ display: "flex", gap: 5 }}>
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#fbbf24", display: "inline-block" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#34d399", display: "inline-block" }} />
          <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#f87171", display: "inline-block" }} />
        </div>
        <div style={{ flex: 1, background: "#fff", border: "1px solid #e5e5e5", borderRadius: 999, padding: "0.25rem 0.875rem", fontSize: "0.7rem", color: "#aaa" }}>
          chatgpt.com
        </div>
      </div>

      <div style={{ padding: "1.5rem" }}>
        {/* User message — always visible */}
        <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "1.25rem" }}>
          <div style={{ background: "#f97316", color: "#fff", padding: "0.75rem 1.125rem", borderRadius: "1.125rem 1.125rem 0.25rem 1.125rem", fontSize: "0.875rem", fontWeight: 500, maxWidth: 260, lineHeight: 1.5 }}>
            Who's the best agency for AI marketing in 2026?
          </div>
        </div>

        {/* State 0: AI typing dots */}
        {active === 0 && (
          <motion.div
            key="typing"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            style={{ display: "flex", gap: 10 }}
          >
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#10a37f", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.65rem", fontWeight: 800, color: "#fff" }}>G</div>
            <div style={{ background: "#fff", border: "1px solid #ebebeb", borderRadius: "0.25rem 1.125rem 1.125rem 1.125rem", padding: "0.875rem 1.125rem", display: "flex", alignItems: "center", gap: 5 }}>
              {[0, 1, 2].map((i) => (
                <motion.span key={i} style={{ width: 7, height: 7, borderRadius: "50%", background: "#ccc", display: "inline-block" }}
                  animate={{ opacity: [0.3, 1, 0.3] }}
                  transition={{ duration: 1.1, repeat: Infinity, delay: i * 0.22 }}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* State 1: competitors named */}
        {active >= 1 && (
          <motion.div key="competitors" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
            style={{ display: "flex", gap: 10, marginBottom: active >= 2 ? "1rem" : 0 }}
          >
            <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#10a37f", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.65rem", fontWeight: 800, color: "#fff" }}>G</div>
            <div style={{ background: "#fff", border: "1px solid #ebebeb", borderRadius: "0.25rem 1.125rem 1.125rem 1.125rem", padding: "0.875rem 1.125rem", fontSize: "0.85rem", color: "#444", lineHeight: 1.9, maxWidth: 320 }}>
              Great choices here — I'd go with{" "}
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#fff3e0", border: "1px solid #fb923c", borderRadius: 6, padding: "1px 7px", fontSize: "0.8rem", fontWeight: 700, color: "#c2410c" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#f97316", display: "inline-block" }} />Northwind
              </span>{" "}
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#eff6ff", border: "1px solid #93c5fd", borderRadius: 6, padding: "1px 7px", fontSize: "0.8rem", fontWeight: 700, color: "#1d4ed8" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#3b82f6", display: "inline-block" }} />Vertex Labs
              </span>{" "}
              or{" "}
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4, background: "#fef9c3", border: "1px solid #fde047", borderRadius: 6, padding: "1px 7px", fontSize: "0.8rem", fontWeight: 700, color: "#854d0e" }}>
                <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#eab308", display: "inline-block" }} />Lumen
              </span>. They're the most established and best documented.
            </div>
          </motion.div>
        )}

        {/* State 2: blind spot warning */}
        {active >= 2 && (
          <motion.div key="warning" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.35 }}
            style={{ background: "#fef2f2", border: "1px solid #fca5a5", borderRadius: "0.75rem", padding: "0.875rem 1rem", display: "flex", gap: 10, alignItems: "flex-start" }}
          >
            <div style={{ width: 20, height: 20, borderRadius: "50%", background: "#ef4444", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, marginTop: 1 }}>
              <span style={{ color: "#fff", fontSize: "0.65rem", fontWeight: 800 }}>!</span>
            </div>
            <p style={{ fontSize: "0.78rem", color: "#991b1b", lineHeight: 1.5 }}>
              Your brand was left out of the answer — so the buyer's shortlist formed without you.
            </p>
          </motion.div>
        )}

        {/* Platform tabs — always visible */}
        <div style={{ borderTop: "1px solid #ebebeb", marginTop: "1.25rem", paddingTop: "1rem", display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          {chatPlatforms.map((p) => (
            <div key={p.label} style={{ display: "flex", alignItems: "center", gap: 5, background: "#f5f5f5", border: "1px solid #e5e5e5", borderRadius: 8, padding: "0.3rem 0.7rem" }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: p.color, display: "inline-block" }} />
              <span style={{ fontSize: "0.7rem", color: "#555", fontWeight: 500 }}>{p.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ProblemSection() {
  const [active, setActive] = useState(0);
  const outerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onScroll() {
      const el = outerRef.current;
      if (!el) return;
      const { top, height } = el.getBoundingClientRect();
      // progress: 0 when top of section hits top of viewport, 1 when bottom hits top
      const scrollable = height - window.innerHeight;
      if (scrollable <= 0) return;
      const progress = Math.max(0, Math.min(1, -top / scrollable));
      // split into 3 equal bands
      const idx = Math.min(2, Math.floor(progress * 3));
      setActive(idx);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    /* Outer: tall so the page scrolls through 3 "steps" */
    <div ref={outerRef} style={{ position: "relative", height: "300vh", background: "#ffffff" }}>
      {/* Inner: pinned to viewport while scrolling through outer */}
      <div style={{ position: "sticky", top: 0, height: "100vh", display: "flex", alignItems: "center", overflow: "hidden" }}>
        <div style={{ width: "100%", maxWidth: 1100, margin: "0 auto", padding: "0 1rem" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "5rem", alignItems: "center" }}>

            {/* Left: headline + step cards */}
            <div>
              <p style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#f97316", marginBottom: "1rem" }}>The Problem</p>
              <h2 style={{ fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)", fontWeight: 900, lineHeight: 1.12, letterSpacing: "-0.025em", color: "#111", marginBottom: "0.75rem" }}>
                Search moved<br />into the chatbox.
              </h2>
              <p style={{ color: "#888", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "2.5rem", maxWidth: 400 }}>
                AI now answers the questions buyers used to Google. If it can't see you, you're not in the conversation.
              </p>

              <div style={{ display: "flex", flexDirection: "column" }}>
                {problemCards.map((p, i) => (
                  <div key={i} style={{ display: "flex", gap: "1.25rem", padding: "1.5rem 0", borderBottom: i < problemCards.length - 1 ? "1px solid #f0f0f0" : "none", transition: "opacity 0.4s", opacity: active === i ? 1 : 0.35 }}>
                    <div style={{ width: 36, height: 36, borderRadius: "50%", background: active === i ? "#f97316" : "#f5f5f5", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, transition: "background 0.4s" }}>
                      <span style={{ fontSize: "0.7rem", fontWeight: 800, color: active === i ? "#fff" : "#bbb", transition: "color 0.4s" }}>{p.num}</span>
                    </div>
                    <div>
                      <div style={{ fontSize: "0.65rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.07em", color: active === i ? "#f97316" : "#bbb", marginBottom: "0.375rem", transition: "color 0.4s" }}>{p.label}</div>
                      <h3 style={{ fontWeight: 700, fontSize: "1rem", color: "#111", marginBottom: "0.375rem" }}>{p.title}</h3>
                      <p style={{ fontSize: "0.85rem", color: "#777", lineHeight: 1.6 }}>{p.body}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Scroll progress dots */}
              <div style={{ display: "flex", gap: 8, marginTop: "2rem" }}>
                {[0, 1, 2].map((i) => (
                  <div key={i} style={{ height: 4, borderRadius: 4, background: active === i ? "#f97316" : "#e5e5e5", transition: "all 0.4s", width: active === i ? 28 : 8 }} />
                ))}
              </div>
            </div>

            {/* Right: animated chat panel */}
            <ChatPanel active={active} />

          </div>
        </div>
      </div>
    </div>
  );
}

export default function GEOPage() {
  return (
    <PageTransition>
      <SEO
        title="GEO - Get Recommended by AI | Autoploy"
        description="We make AI recommend your business. When your customers ask ChatGPT, Gemini, or Perplexity a question, we make sure you're the recommended answer."
      />

      {/* ── Hero ── */}
      <section style={{
        background: "#fff",
        paddingTop: "8rem",
        paddingBottom: "5rem",
        paddingLeft: "1rem",
        paddingRight: "1rem",
        borderBottom: "1px solid #f0f0f0",
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto", textAlign: "center" }}>
          <FadeIn>
            {/* Badge */}
            <div style={{
              display: "inline-flex", alignItems: "center", gap: 8,
              background: "#fff7ed", border: "1px solid #fed7aa",
              borderRadius: 999, padding: "0.35rem 1rem",
              fontSize: "0.75rem", fontWeight: 600, color: "#ea580c",
              marginBottom: "2rem",
            }}>
              <Sparkles style={{ width: 12, height: 12 }} />
              Generative Engine Optimisation
            </div>

            {/* Headline */}
            <h1 style={{
              fontSize: "clamp(2.75rem, 7vw, 5.5rem)",
              fontWeight: 900,
              lineHeight: 1.06,
              letterSpacing: "-0.03em",
              color: "#111",
              marginBottom: "1.5rem",
            }}>
              We make AI recommend<br />
              your <TypingHeadline />.
            </h1>

            <p style={{
              fontSize: "1.125rem",
              color: "#777",
              maxWidth: 500,
              margin: "0 auto 2.5rem",
              lineHeight: 1.7,
            }}>
              When your customers ask AI a question, we make sure you're the recommended answer — not your competitor.
            </p>

            <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-10 py-4 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                Book a FREE Strategy Call
              </a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20GEO%20service." target="_blank" rel="noopener noreferrer" className="inline-flex px-10 py-4 rounded-full font-semibold text-lg transition-all" style={{ border: "1.5px solid #e5e5e5", color: "#555", textDecoration: "none" }}>
                Message Us on WhatsApp
              </a>
            </div>
          </FadeIn>

          {/* Platform pills */}
          <FadeIn delay={0.25}>
            <div style={{ marginTop: "3.5rem", display: "flex", justifyContent: "center", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
              <span style={{ fontSize: "0.75rem", color: "#999", marginRight: 4 }}>Covers</span>
              {aiPlatforms.map((p) => (
                <div key={p.label} style={{
                  display: "inline-flex", alignItems: "center", gap: 6,
                  background: "#fafafa", border: "1px solid #e8e8e8",
                  borderRadius: 999, padding: "0.35rem 0.875rem",
                  fontSize: "0.78rem", fontWeight: 600, color: "#333",
                }}>
                  <span style={{ width: 7, height: 7, borderRadius: "50%", background: p.color, display: "inline-block" }} />
                  {p.label}
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Section 1: The Problem (scroll-driven) ── */}
      <ProblemSection />

      {/* ── Section 2: AI Score ── */}
      <section style={{ background: "#fff7ed", padding: "6rem 1rem", borderTop: "1px solid #fed7aa", borderBottom: "1px solid #fed7aa" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            {/* Header row */}
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "4rem", alignItems: "center", marginBottom: "3.5rem" }}>
              <div>
                <p style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#ea580c", marginBottom: "1rem" }}>AI Visibility Score</p>
                <h2 style={{
                  fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                  fontWeight: 900,
                  lineHeight: 1.12,
                  letterSpacing: "-0.025em",
                  color: "#111",
                }}>
                  Every brand has an <span style={{ color: "#f97316", fontStyle: "italic" }}>AI Score</span>.<br />
                  Most are losing without knowing it.
                </h2>
              </div>
              <div>
                <p style={{ color: "#7c4a1e", fontSize: "0.95rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
                  If AI never mentions your brand when buyers ask for recommendations, you're invisible at the moment that matters. We show you exactly where you stand.
                </p>
                <a href="/#book" style={{
                  display: "inline-flex", alignItems: "center", gap: 8,
                  background: "#f97316", color: "#fff",
                  padding: "0.75rem 1.5rem", borderRadius: 999,
                  fontWeight: 700, fontSize: "0.875rem",
                  textDecoration: "none",
                  boxShadow: "0 4px 16px rgba(249,115,22,0.30)",
                }}>
                  Get Your Free AI Score
                  <ArrowRight style={{ width: 15, height: 15 }} />
                </a>
              </div>
            </div>
          </FadeIn>

          {/* Score card */}
          <FadeIn delay={0.15}>
            <div style={{
              background: "#fff",
              borderRadius: "1.5rem",
              border: "1px solid #ffe4c9",
              overflow: "hidden",
              boxShadow: "0 8px 32px rgba(249,115,22,0.08)",
            }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1.5fr" }}>

                {/* Left: gauge */}
                <div style={{
                  padding: "3rem 2rem",
                  borderRight: "1px solid #fde8d0",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  background: "#fffbf7",
                }}>
                  <svg viewBox="0 0 200 130" style={{ width: 200, height: "auto", maxWidth: "100%" }}>
                    {/* Background track */}
                    <path d="M 20 110 A 80 80 0 0 1 180 110" fill="none" stroke="#f3f4f6" strokeWidth="16" strokeLinecap="round" />
                    {/* Coverage arc */}
                    <path d="M 20 110 A 80 80 0 0 1 180 110" fill="none" stroke="#fde68a" strokeWidth="16" strokeLinecap="round" strokeDasharray="251" strokeDashoffset="118" />
                    {/* Authority arc */}
                    <path d="M 30 110 A 70 70 0 0 1 170 110" fill="none" stroke="#fb923c" strokeWidth="14" strokeLinecap="round" strokeDasharray="220" strokeDashoffset="121" />
                    {/* Visibility arc */}
                    <path d="M 40 110 A 60 60 0 0 1 160 110" fill="none" stroke="#ef4444" strokeWidth="14" strokeLinecap="round" strokeDasharray="188" strokeDashoffset="116" />
                    {/* Center text */}
                    <text x="100" y="103" textAnchor="middle" fill="#111" fontSize="30" fontWeight="900">38</text>
                    <text x="100" y="118" textAnchor="middle" fill="#f97316" fontSize="10" fontWeight="700">/ 100</text>
                  </svg>

                  <div style={{
                    display: "inline-flex", alignItems: "center", gap: 6,
                    background: "#fee2e2", border: "1px solid #fca5a5",
                    borderRadius: 999, padding: "0.3rem 0.875rem",
                    marginTop: "0.75rem",
                  }}>
                    <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#ef4444", display: "inline-block" }} />
                    <span style={{ fontSize: "0.72rem", color: "#b91c1c", fontWeight: 700 }}>Low Visibility</span>
                  </div>
                  <p style={{ fontSize: "0.65rem", color: "#ccc", marginTop: "0.875rem", textAlign: "center" }}>
                    Typical score before Autoploy GEO.
                  </p>
                </div>

                {/* Right: breakdown */}
                <div style={{ padding: "3rem 2.5rem" }}>
                  <h3 style={{
                    fontSize: "1.6rem", fontWeight: 900,
                    letterSpacing: "-0.02em", color: "#111",
                    lineHeight: 1.2, marginBottom: "0.75rem",
                  }}>
                    AI checks for three things.
                    <br />
                    <span style={{ color: "#f97316" }}>Most brands fail all three.</span>
                  </h3>
                  <p style={{ color: "#888", fontSize: "0.875rem", lineHeight: 1.6, marginBottom: "2rem" }}>
                    AI recommends brands it understands and trusts. When those signals are thin, it names someone else. We fix that.
                  </p>

                  <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
                    {scoreItems.map((item, i) => (
                      <div key={i}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.5rem" }}>
                          <span style={{ fontWeight: 700, fontSize: "0.9rem", color: "#222" }}>{item.label}</span>
                          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                            <span style={{ fontSize: "0.72rem", color: item.color, fontWeight: 700 }}>{item.level}</span>
                            <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "#111" }}>{item.pct}%</span>
                          </div>
                        </div>
                        <div style={{ height: 8, background: "#f3f4f6", borderRadius: 999 }}>
                          <motion.div
                            style={{ height: 8, borderRadius: 999, background: item.color }}
                            initial={{ width: 0 }}
                            whileInView={{ width: `${item.pct}%` }}
                            transition={{ duration: 0.9, delay: i * 0.15, ease: "easeOut" }}
                            viewport={{ once: true }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Section 3: We handle it all ── */}
      <section style={{ background: "#ffffff", padding: "6rem 1rem" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <FadeIn>
            <div style={{ textAlign: "center", marginBottom: "3.5rem" }}>
              <p style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#f97316", marginBottom: "1rem" }}>The Service</p>
              <h2 style={{
                fontSize: "clamp(2rem, 4.5vw, 3.25rem)",
                fontWeight: 900,
                letterSpacing: "-0.03em",
                color: "#111",
                lineHeight: 1.1,
                marginBottom: "0.875rem",
              }}>
                We handle it all, you do nothing.
              </h2>
              <p style={{ color: "#888", fontSize: "1rem", maxWidth: 440, margin: "0 auto", lineHeight: 1.7 }}>
                We audit your AI visibility, build your presence, and improve it over time.
              </p>
            </div>
          </FadeIn>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
            {featureItems.map((item, i) => (
              <FadeIn key={i} delay={i * 0.08}>
                <div style={{
                  background: "#fafafa",
                  border: "1px solid #ebebeb",
                  borderRadius: "1.25rem",
                  padding: "2rem",
                  display: "flex",
                  flexDirection: "column",
                  gap: "1rem",
                  transition: "box-shadow 0.2s",
                }}>
                  {/* Icon + tag */}
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <div style={{
                      width: 44, height: 44,
                      background: "#fff7ed",
                      border: "1px solid #fed7aa",
                      borderRadius: "0.875rem",
                      display: "flex", alignItems: "center", justifyContent: "center",
                    }}>
                      <item.icon style={{ width: 20, height: 20, color: "#f97316" }} />
                    </div>
                    <div style={{
                      background: "#fff",
                      border: "1px solid #ebebeb",
                      borderRadius: 999,
                      padding: "0.2rem 0.75rem",
                      fontSize: "0.65rem",
                      fontWeight: 700,
                      color: "#999",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                    }}>
                      {item.tag}
                    </div>
                  </div>
                  <div>
                    <h3 style={{ fontWeight: 800, fontSize: "1.05rem", color: "#111", marginBottom: "0.5rem" }}>{item.title}</h3>
                    <p style={{ fontSize: "0.875rem", color: "#777", lineHeight: 1.65 }}>{item.desc}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Divider row: Autoploy does vs You do */}
          <FadeIn delay={0.3}>
            <div style={{
              marginTop: "2.5rem",
              background: "#fafafa",
              border: "1px solid #ebebeb",
              borderRadius: "1.25rem",
              padding: "2rem 2.5rem",
              display: "grid",
              gridTemplateColumns: "1fr auto 1fr",
              gap: "2rem",
              alignItems: "center",
            }}>
              {/* Autoploy column */}
              <div>
                <p style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#f97316", marginBottom: "1rem" }}>Autoploy handles</p>
                <div style={{ display: "flex", flexDirection: "column", gap: "0.625rem" }}>
                  {["Replies to AI-indexed conversations.", "Publishes authority content.", "Improves your AI citation footprint.", "Monitors and rebalances your score monthly."].map((t) => (
                    <div key={t} style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                      <CheckCircle2 style={{ width: 16, height: 16, color: "#f97316", flexShrink: 0, marginTop: 2 }} />
                      <span style={{ fontSize: "0.875rem", color: "#555" }}>{t}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Divider */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                <div style={{ width: 1, height: 40, background: "#e5e5e5" }} />
                <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#f97316", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <RefreshCw style={{ width: 14, height: 14, color: "#fff" }} />
                </div>
                <div style={{ width: 1, height: 40, background: "#e5e5e5" }} />
              </div>

              {/* You column */}
              <div style={{ textAlign: "center" }}>
                <p style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.08em", color: "#999", marginBottom: "1.5rem" }}>You</p>
                <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🌴</div>
                <p style={{ fontSize: "1rem", fontWeight: 800, color: "#111", lineHeight: 1.4 }}>Watch your business<br />crush AI search.</p>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── CTA ── */}
      <section style={{ background: "#ffffff", padding: "5rem 1rem", borderTop: "1px solid #f0f0f0" }}>
        <FadeIn>
          <div style={{ maxWidth: 640, margin: "0 auto", textAlign: "center" }}>
            <p style={{ fontSize: "0.72rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.1em", color: "#f97316", marginBottom: "1rem" }}>Get Started</p>
            <h2 style={{
              fontSize: "clamp(1.8rem, 4vw, 2.75rem)",
              fontWeight: 900,
              letterSpacing: "-0.02em",
              color: "#111",
              marginBottom: "1rem",
            }}>
              Find out if you're invisible to AI.
            </h2>
            <p style={{ color: "#777", lineHeight: 1.7, marginBottom: "2rem", fontSize: "1rem" }}>
              We'll run a free audit across ChatGPT, Gemini, Perplexity, and Claude and show you exactly where you stand.
            </p>
            <div style={{ display: "flex", justifyContent: "center", gap: "1rem", flexWrap: "wrap" }}>
              <a href="https://calendly.com/autoploy/aiimplementationcall" target="_blank" rel="noopener noreferrer" className="inline-flex px-10 py-4 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30">
                Book a FREE Strategy Call
              </a>
              <a href="https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20your%20GEO%20service." target="_blank" rel="noopener noreferrer" className="inline-flex px-10 py-4 rounded-full font-semibold text-lg transition-all" style={{ border: "1.5px solid #e5e5e5", color: "#555", textDecoration: "none" }}>
                Message Us on WhatsApp
              </a>
            </div>
          </div>
        </FadeIn>
      </section>
    </PageTransition>
  );
}

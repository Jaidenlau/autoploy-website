import { 
  Bot, 
  Code, 
  Database, 
  Workflow, 
  Phone, 
  Zap,
  LineChart,
  BrainCircuit,
  MessageSquare,
  Video,
  PenTool,
  Users,
  Shield,
  Utensils,
  Sparkles
} from "lucide-react";

export const services = [
  {
    id: "geo",
    title: "GEO — Get Recommended by AI",
    description: "We make AI recommend your business. When your customers ask ChatGPT, Gemini, or Perplexity a question, we make sure you're the answer they get.",
    icon: Sparkles,
    features: ["AI Visibility Audit", "LLM Optimisation & Prompt Training", "Competitive AI Positioning", "Ongoing Recommendation Monitoring"],
    useCases: ["Local Businesses", "Agencies & Consultants", "Clinics & Practices"]
  },
  {
    id: "ai-personal-assistants",
    title: "AI Agents & Assistants (OpenClaw + Hermes)",
    description: "Done for you setup of OpenClaw and Hermes Agent, two powerful AI frameworks that handle your inbox, outreach, scheduling, and ops 24/7.",
    icon: Bot,
    features: ["Personal AI Assistant (OpenClaw)", "Autonomous Outreach Agent (Hermes)", "CRM & Tool Integrations", "24/7 Operation, No Code"],
    useCases: ["Founders & Executives", "Sales Teams", "Small Teams"]
  },
  {
    id: "lead-gen-outreach",
    title: "Lead Gen & Outreach Systems",
    description: "We find leads matching your exact target audience, populate a live Google Sheet, and automatically send outreach via email, LinkedIn, and SMS.",
    icon: Database,
    features: ["ICP-Based Lead Discovery", "Live Google Sheet Feed", "Email & LinkedIn Automation", "SMS Outreach via Twilio"],
    useCases: ["B2B Sales Teams", "SaaS Companies", "Marketing Agencies"]
  },
  {
    id: "ai-call-centers",
    title: "24/7 AI Receptionist, Never Miss a Call Again",
    description: "24/7 AI phone agents for bookings, customer support, and lead qualification. Powered by Retell AI, never miss a call again.",
    icon: Phone,
    features: ["Human-like Voices", "Live Appointment Booking", "CRM Syncing", "Call Transcripts & Summaries"],
    useCases: ["Real Estate", "Home Services", "Medical Clinics"]
  },
  {
    id: "social-media-automation",
    title: "Social Media Automation Systems",
    description: "AI content generation systems built for your brand, custom dashboard, algorithm-aligned calendar, hook engineering, and every piece routed back to your mission.",
    icon: Video,
    features: ["AI Video Generation (Higgsfield + top tools)", "Content Dashboard & Calendar", "Hook & Retention Engineering", "Founder-Led or UGC Style Pipeline"],
    useCases: ["Founders & Personal Brands", "E-commerce & DTC Brands", "Agencies & Content Teams"]
  },
  {
    id: "ai-copywriting",
    title: "AI Copywriting Systems",
    description: "Websites, landing pages, sales emails, and case studies, AI trained on your brand voice, your existing materials, and refined until it converts.",
    icon: PenTool,
    features: ["Brand Voice Training", "Landing Page & Website Copy", "Sales Email Sequences", "Case Studies & Funnel Copy"],
    useCases: ["Founders & Startups", "Marketing Teams", "E-commerce Brands"]
  },
  {
    id: "ai-agent-team",
    title: "Custom AI Agent Team",
    description: "A complete AI operating system, a dedicated team of specialized agents, each one focused on helping your business achieve its mission.",
    icon: Users,
    features: ["Dedicated Agent Roles", "Mission-Aligned Output", "Full Team Coordination", "Complete AI Operating System"],
    useCases: ["Growing Businesses", "Agencies", "Enterprise Teams"]
  },
  {
    id: "custom-ai-solutions",
    title: "Custom AI Solutions",
    description: "Already have an AI system or solution in place? We extend, enhance, and integrate your existing setup, zero disruption, maximum impact.",
    icon: BrainCircuit,
    features: ["Existing AI System Integration", "Enhancement & Extension", "Custom Workflow Bridging", "Architecture Audit & Upgrade"],
    useCases: ["Enterprise Teams", "Established Tech Companies", "Businesses with Existing AI"]
  },
];

export const TRUSTPILOT_URL = "https://www.trustpilot.com/review/needhelpwithopenclaw.com";

export const trustpilotReviews = [
  {
    initials: "KY",
    name: "Kibeak Yen",
    location: "US",
    date: "Mar 12, 2026",
    stars: 5,
    title: "Literally just automated my real estate business",
    body: "Literally just automated pretty much all the tedious errands I had to do for my business with their help. Made me an entire AI agent system around my real estate business.",
    color: "bg-green-200 text-green-800",
    image: "https://ui-avatars.com/api/?name=Kibeak+Yen&background=c6f6d5&color=276749&bold=true&size=80",
  },
  {
    initials: "AW",
    name: "Andy Watkins, JD",
    location: "US",
    date: "Mar 8, 2026",
    stars: 5,
    title: "Easy to book and get the work done",
    body: "Easy to book and get the work done. Will use them again!",
    color: "bg-amber-200 text-amber-800",
    image: "https://ui-avatars.com/api/?name=Andy+Watkins&background=fde68a&color=92400e&bold=true&size=80",
  },
  {
    initials: "MY",
    name: "Marcus Yeung",
    location: "US",
    date: "Mar 5, 2026",
    stars: 5,
    title: "Did everything I needed to automate my business",
    body: "Did everything I needed to automate my business, super helpful and so fast.",
    color: "bg-green-200 text-green-800",
    image: "https://ui-avatars.com/api/?name=Marcus+Yeung&background=c6f6d5&color=276749&bold=true&size=80",
  },
  {
    initials: "MC",
    name: "Mei Yee Chen",
    location: "HK",
    date: "Mar 27, 2026",
    stars: 5,
    title: "Super awesome setup for my AI team",
    body: "Super awesome in my setup for my AI team. Definitely will hire again!",
    color: "bg-yellow-200 text-yellow-800",
    image: "https://ui-avatars.com/api/?name=Mei+Yee+Chen&background=fef08a&color=854d0e&bold=true&size=80",
  },
  {
    initials: "CM",
    name: "Chris Mateo",
    location: "US",
    date: "Feb 28, 2026",
    stars: 5,
    title: "Great service and support",
    body: "Great service and support they got me set up and running in 2 days!",
    color: "bg-amber-300 text-amber-900",
    image: "https://ui-avatars.com/api/?name=Chris+Mateo&background=fcd34d&color=78350f&bold=true&size=80",
  },
  {
    initials: "DG",
    name: "Darach Gannon",
    location: "IE",
    date: "Feb 26, 2026",
    stars: 5,
    title: "Great service",
    body: "I had tried setting things up myself but hit some problems with memory and the system forgetting from day to day. The team talked me through a total reset and reinstall. Working great now. They also helped with connecting to email and setting up scheduled tasks.",
    color: "bg-orange-200 text-orange-800",
    image: "https://ui-avatars.com/api/?name=Darach+Gannon&background=fed7aa&color=9a3412&bold=true&size=80",
  },
  {
    initials: "JE",
    name: "Jewelryroom",
    location: "HK",
    date: "Feb 24, 2026",
    stars: 5,
    title: "Skeptical at first, but these guys are legit",
    body: "Was really skeptical at first, there are a lot of scammy \"setup services\" out there. But these guys were the real deal. Got on a call, shared screens, and they walked me through the entire setup in about 45 minutes. Everything just works now.",
    color: "bg-pink-200 text-pink-800",
    image: "",
  },
  {
    initials: "JG",
    name: "James Gikas",
    location: "HK",
    date: "Feb 24, 2026",
    stars: 5,
    title: "No technical background needed",
    body: "Didn't have much technical background and they just helped me setup everything and made it secure. Highly recommend for them helping you out for business or personal assistants.",
    color: "bg-purple-200 text-purple-800",
    image: "https://ui-avatars.com/api/?name=James+Gikas&background=e9d5ff&color=6b21a8&bold=true&size=80",
  },
  {
    initials: "DS",
    name: "Dan Shepard",
    location: "US",
    date: "Jul 24, 2026",
    stars: 5,
    title: "Ty and his team at Autoploy are wizards...",
    body: "Ty and his team at Autoploy are wizards when it comes to setting up AI for legitimate systems, use cases, and business needs. I've been impressed to say the least and have seen firsthand their ability to work and communicate well & quickly, traits you would want to find in any partner. Their domain expertise in leveraging AI and deploying effective systems across B2B and B2C environments is second to none.",
    color: "bg-red-200 text-red-800",
    image: "https://ui-avatars.com/api/?name=Dan+Shepard&background=fecaca&color=991b1b&bold=true&size=80",
  },
];

export const processSteps = [
  {
    num: "01",
    title: "Strategy Call",
    description: "We learn about your business, challenges, and goals in a free 15-minute call.",
    icon: Zap
  },
  {
    num: "02",
    title: "Custom Build",
    description: "Our team designs and builds a tailored AI solution for your specific needs.",
    icon: Code
  },
  {
    num: "03",
    title: "Launch & Support",
    description: "We deploy, train your team, and provide ongoing support to ensure success.",
    icon: LineChart
  }
];

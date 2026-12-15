import { useState, useEffect, type ReactNode } from "react";
import { Link, useSearch } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { FolderOpen, Lock, X, MessageSquareQuote, ChevronLeft, ChevronRight, ChevronDown, Play, Globe, Instagram, Linkedin, Building2, Image as ImageIcon } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { SEO } from "@/components/SEO";
export const projectCategories = [
  { slug: "ai-personal-assistants", label: "AI Agents & Assistants (OpenClaw + Hermes)" },
  { slug: "lead-gen-outreach", label: "Lead Gen & Outreach Systems" },
  { slug: "ai-call-centers", label: "24/7 AI Receptionist" },
  { slug: "social-media-automation", label: "Social Media Automation Systems" },
  { slug: "ai-copywriting", label: "AI Copywriting Systems" },
  { slug: "ai-agent-team", label: "Custom AI Agent Team" },
  { slug: "geo", label: "GEO — AI Recommendations" },
  { slug: "custom-ai-solutions", label: "Custom AI Solutions" },
];

interface Project {
  category: string | string[];
  title: string;
  client: string;
  company?: string;
  enterprise?: boolean;
  metric: string;
  timeAgo: string;
  challenge: string;
  solution: string;
  tags: string[];
  imagesAllowed: boolean;
  priority?: boolean;
  hideImageButton?: boolean;
  images?: string[];
  videoUrl?: string;
  websiteUrl?: string;
  instagramUrl?: string;
  instagramLabel?: string;
  linkedinUrl?: string;
  testimonial?: {
    name: string;
    quote: string;
    metricLabel: string;
  };
}

export const projects: Project[] = [
  {
    category: ["ai-agent-team", "custom-ai-solutions"],
    title: "Two AI Agent Platforms",
    client: "SALUDSA, Ecuador",
    company: "SALUDSA",
    enterprise: true,
    metric: "Built side by side in a 16-week engagement",
    timeAgo: "2026",
    challenge: "",
    solution: "Two AI agent platforms built in parallel for SALUDSA in Ecuador over a 16-week engagement.",
    tags: ["Custom AI Agent Team", "Custom AI Solutions", "Enterprise"],
    imagesAllowed: false,
  },
  {
    category: "custom-ai-solutions",
    title: "ERP & Workflow System",
    client: "Shahjalal Islami Bank PLC, Bangladesh",
    company: "Shahjalal Islami Bank",
    enterprise: true,
    metric: "Around 25 modules for the bank's Common Services Division",
    timeAgo: "In progress",
    challenge: "",
    solution: "An ERP with built-in workflows for the bank's Common Services Division, covering procurement and e-tendering, e-auction, a vendor portal, requisitions, inventory, warehouse, assets, contracts, invoicing and budget, plus facilities, transport, visitor and canteen management.",
    tags: ["Custom AI Solutions", "ERP", "Banking", "Enterprise"],
    imagesAllowed: false,
  },
  {
    category: ["ai-agent-team", "custom-ai-solutions"],
    title: "Verified Knowledge Base",
    client: "Bastien Le Coz",
    metric: "Evidence-led product intelligence with a source-grounded AI assistant",
    timeAgo: "Recent",
    challenge: "Create a trusted pregnancy and postpartum research platform that could compare guidance across markets, explain ingredient safety, and answer sensitive questions without relying on unverified model knowledge.",
    solution: "Built a custom knowledge platform with a verified ingredient library, market-by-market guidance, product recommendations, safety ratings, and an AI assistant restricted to source-grounded answers. The system brings research, comparison, and guided discovery into one interface.",
    tags: ["Custom AI Agent Team", "Custom AI Solutions", "RAG", "Knowledge Base", "AI Assistant"],
    imagesAllowed: true,
    priority: true,
    images: [
      "/bastien-verified-knowledge-home.png",
      "/bastien-verified-knowledge-products.png",
      "/bastien-verified-knowledge-library.png",
      "/bastien-verified-knowledge-chat.png",
    ],
    linkedinUrl: "https://www.linkedin.com/in/bastienlecoz/",
  },
  {
    category: ["ai-personal-assistants", "custom-ai-solutions"],
    title: "Custom OpenClaw Booking & Reservation Bot",
    client: "Bastien Le Coz",
    metric: "Bookings, reservations, and approved purchases completed autonomously",
    timeAgo: "Recent",
    challenge: "Booking and purchasing required repeated searching, form completion, payment preparation, and manual confirmation across different websites.",
    solution: "Built a custom OpenClaw assistant that finds and reserves bookings, completes checkout details, pauses for explicit approval before a real charge, and then uses an authorized credit card to finalize the purchase. It confirms the result and logs the transaction through WhatsApp.",
    tags: ["AI Agents & Assistants", "Custom AI Solutions", "OpenClaw", "Booking Automation", "Human Approval"],
    imagesAllowed: true,
    priority: true,
    images: ["/bastien-openclaw-booking-payment-bot.png"],
    linkedinUrl: "https://www.linkedin.com/in/bastienlecoz/",
  },
  {
    category: "social-media-automation",
    title: "AI Social Media Content System: Reels Production & Growth",
    client: "Karan (@totsyscan)",
    metric: "85K+ Instagram followers. Fully automated short-form content pipeline from brief to published Reels.",
    timeAgo: "Active",
    challenge: "Karan needed a consistent, high-volume stream of short-form video content for Instagram Reels without the time cost of manual ideation, scripting, and production. Keeping up with trending formats while maintaining a distinctive brand voice was proving impossible to do sustainably by hand.",
    solution: "Built an end-to-end AI social media content system. A Content Scout agent continuously monitors trending audio, hooks, and formats relevant to the niche, surfacing the highest-potential content opportunities each week. An AI Production agent takes those briefs and generates polished short-form video content — scripted, captioned, and formatted for Instagram Reels — using AI video and motion tools. The output is reviewed and queued for publishing on a consistent schedule, giving the account a steady feed of on-brand content without manual production overhead. The account has grown to over 85,000 followers on Instagram. Visit @totsyscan on Instagram to see the content output directly.",
    tags: ["Social Media Automation", "AI Video", "Instagram Reels", "Content Production", "Short-Form", "85K+ Followers"],
    imagesAllowed: false,
    priority: true,
    hideImageButton: true,
    instagramUrl: "https://www.instagram.com/totsyscan/reels/",
    instagramLabel: "See the Content Generated",
  },
  {
    category: "ai-personal-assistants",
    title: "Sales Pipeline Autopilot",
    client: "Consulting Firm, California",
    metric: "24/7 autonomous prospecting",
    timeAgo: "3 weeks ago",
    challenge: "Needed a scalable way to find clients and apply for opportunities without dedicating headcount to manual outreach. The founder was spending 3+ hours a day just on prospecting tasks that rarely converted.",
    solution: "Custom AI dashboard with 2 agents and 5 modules running on a Mac Mini: Client Hunter scans job boards, LinkedIn, and industry directories to discover and score leads by fit. Job Scout tracks active roles and auto-applies with tailored proposals. The Proposals module generates custom pitch decks per client, Outreach handles first-contact emails and multi-touch follow-up sequences, and the pipeline manager keeps everything synced to CRM. The founder wakes up to a prioritised list of warm leads every morning, zero manual prospecting.",
    tags: ["OpenClaw", "AI Assistants", "Sales", "Prospecting"],
    imagesAllowed: true,
    images: [
      "/projects/dashboard-overview.png",
      "/projects/client-hunter.png",
      "/projects/job-scout.png",
      "/projects/proposals.png",
      "/projects/outreach.png",
    ],
  },
  {
    category: "ai-personal-assistants",
    title: "AI Chief of Staff + Sales Engine",
    client: "Video Production Company, Los Angeles",
    metric: "2-agent AI system deployed",
    timeAgo: "1 month ago",
    challenge: "Founder buried in admin, calendar chaos, email overload, and manual enterprise outreach left almost no time for the actual creative work. Revenue was stalling because biz dev was suffering.",
    solution: "2-agent system running 24/7: Chief of Staff monitors the inbox and flags what needs a human response, handles calendar invites and scheduling conflicts, and sends a daily briefing at 8am with the founder's top 3 priorities. Sales Engine scrapes industry news and LinkedIn, identifies enterprise decision-makers at production houses and brands, and writes personalized outreach in the founder's exact voice, then queues them for one-click approval before sending. Setup time: 4 days.",
    tags: ["OpenClaw", "AI Assistants", "Sales", "Executive Assistant"],
    imagesAllowed: false,
  },
  {
    category: "ai-agent-team",
    title: "Full AI Marketing Team",
    client: "Digital Marketing Agency",
    metric: "6-agent AI team running autonomously",
    timeAgo: "2 months ago",
    challenge: "Agency owner had become the bottleneck for everything, manually handling research, ads, analytics, content, and project management across 8 active clients. Scaling was impossible without burning out.",
    solution: "6-agent dashboard built on OpenClaw: Researcher pulls market data and competitor intel per client brief. Ads Specialist builds and monitors campaign briefs for Google and Meta. Content Creator drafts copy and social posts. Data Analyst pulls weekly performance from Google Analytics and Ads and surfaces key takeaways. Marketing Manager coordinates between agents and flags blockers. Project Manager tracks client deliverables against deadlines. Every output hits an approval queue, the owner reviews and approves in under 10 minutes per day.",
    tags: ["OpenClaw", "AI Assistants", "Marketing", "Agency"],
    imagesAllowed: true,
    images: [
      "/projects/agency-dashboard.png",
      "/projects/agency-bot-operations.png",
      "/projects/agency-approval-queue.png",
      "/projects/agency-bot-logs.png",
    ],
  },
  {
    category: "ai-personal-assistants",
    title: "BizDev Setter Agent",
    client: "AI Integration Agency, Montreal",
    metric: "Lead response time: hours → 60 seconds",
    timeAgo: "3 weeks ago",
    challenge: "Inbound leads from Facebook Ads were going cold fast. The team's manual SMS and email follow-up was too slow, by the time someone responded, the lead had moved on.",
    solution: "AI agent picks up every new lead within 60 seconds of form submission. Runs a natural SMS qualification conversation (budget, timeline, decision-maker status), scores the lead, and books discovery calls directly into Google Calendar. CRM is updated automatically with full conversation context. Integrated with Twilio for SMS, Facebook Ads lead forms, and HubSpot. The team now only speaks to pre-qualified prospects who chose a time themselves.",
    tags: ["OpenClaw", "AI Assistants", "Lead Generation", "CRM"],
    imagesAllowed: false,
  },
  {
    category: "ai-agent-team",
    title: "Discord AI Content Team",
    client: "Content Agency",
    metric: "Publication-ready content in 20 minutes",
    timeAgo: "5 weeks ago",
    challenge: "Needed to produce consistent, high-quality content daily across multiple niches without adding headcount or compromising on depth and voice.",
    solution: "3-agent Discord system: Otto does deep research on any given topic, pulling from news, Reddit, niche forums, and competitor content to find angles worth covering. Alberto takes Otto's brief and drafts long-form content in the agency's house voice. Quill runs a final editing pass, tightening copy, checking tone consistency, and formatting for the target platform. Drop a topic in the Discord channel, receive publication-ready content in under 20 minutes. The full workflow is recorded, watch it in the video below.",
    tags: ["OpenClaw", "AI Assistants", "Discord", "Content"],
    imagesAllowed: false,
    videoUrl: "https://www.loom.com/share/ee704aef0ac24b609fbc054b04cbc77e",
  },
  {
    category: "custom-ai-solutions",
    title: "Lead-to-Close Automation",
    client: "Real Estate Agent, Vancouver",
    metric: "Zero manual touch from ad click to booked call",
    timeAgo: "2 weeks ago",
    challenge: "Facebook Ads were generating solid inbound leads, but the follow-up pipeline was leaky. Slow SMS, delayed emails, and no automatic appointment booking meant warm leads going cold, or calling a competitor first.",
    solution: "End-to-end n8n automation: ad click → lead capture form → AI qualification sequence (SMS + email within 2 minutes) → appointment booked into Google Calendar → confirmation and reminder sent → lead logged to CRM with full conversation context. If no response, the agent follows up 3 times over 48 hours, then flags the lead for manual review. The agent now shows up to calls with pre-qualified leads who booked themselves.",
    tags: ["Workflow Automation", "n8n", "Real Estate", "Lead Generation"],
    imagesAllowed: false,
  },
  {
    category: "custom-ai-solutions",
    title: "Client Onboarding Autopilot",
    client: "Accounting Firm, Singapore",
    metric: "4-hour onboarding process → 15 minutes",
    timeAgo: "6 weeks ago",
    challenge: "Every new client required 4+ hours of manual setup, branded welcome emails, document collection portals, Google Drive folder structure, Xero billing configuration, and scheduling a kickoff call. Partners were doing admin instead of billable work.",
    solution: "Single trigger when a client signs: sends branded welcome pack, opens a secure document collection portal with a unique link, creates a structured Google Drive folder with the correct permissions for the client's tier, sets up the Xero invoice and billing schedule, and books the kickoff call via Calendly. The entire process completes in 15 minutes with zero staff involvement. The firm onboarded 3x more clients in Q1 with the same team.",
    tags: ["Workflow Automation", "n8n", "Accounting", "Onboarding"],
    imagesAllowed: false,
  },
  {
    category: "custom-ai-solutions",
    title: "Multi-Platform Content Pipeline",
    client: "Small Business Owner, Hong Kong",
    metric: "A full week of content produced in 20 minutes",
    timeAgo: "1 month ago",
    challenge: "Owner was manually recreating content for Instagram, LinkedIn, a weekly newsletter, and a blog, same ideas rewritten four times, taking up an entire day every week.",
    solution: "One weekly input (voice memo or bullet points) → AI generates platform-specific posts for Instagram and LinkedIn, a formatted newsletter for Mailchimp, and an SEO-structured blog post. Each piece is adapted for tone, length, and format by platform. Posts are scheduled automatically. Performance reports land every Monday morning. The owner now spends 20 minutes producing a full week of content.",
    tags: ["Workflow Automation", "n8n", "Content", "Social Media"],
    imagesAllowed: false,
  },
  {
    category: "ai-call-centers",
    title: "After-Hours Call Handling",
    client: "Chiropractic Clinic",
    metric: "22 after-hours bookings in month one",
    timeAgo: "3 weeks ago",
    challenge: "Calls going to voicemail after 6pm and on weekends. New patients who couldn't reach anyone were calling the clinic down the street instead. The clinic was losing patients it never knew it was losing.",
    solution: "AI receptionist built on Retell AI answers every call in a warm, professional voice. Books appointments based on real-time availability from the clinic's scheduling system, sends SMS confirmations and 24-hour reminders, and handles rescheduling requests without any staff involvement. The clinic tracked 22 after-hours bookings in the first month that previously would have gone to voicemail. The screenshot below shows the n8n workflow powering the job creation → sheet logging → AI agent → SMS confirmation pipeline.",
    tags: ["Call Center AI", "Healthcare", "Appointment Booking", "n8n"],
    imagesAllowed: true,
    images: ["/projects/ai-receptionist-n8n.png"],
  },
  {
    category: "ai-call-centers",
    title: "Veterinary Clinic Phone Agent",
    client: "Veterinary Practice, Sydney",
    metric: "45% more appointments booked",
    timeAgo: "7 weeks ago",
    challenge: "A small 3-vet clinic couldn't answer phones during procedures. Pet owners called competitors when no one picked up, especially on evenings and weekends when most pet emergencies happen.",
    solution: "AI phone agent answers 24/7, asks smart triage questions to distinguish emergencies from routine check-ups, and books appointments based on each vet's live availability pulled from the practice management system. Sends SMS confirmations with pre-visit instructions. Emergency calls are immediately flagged and forwarded to the on-call vet. Weekend bookings increased 45% in the first 30 days. The front desk reported handling 60% fewer routine booking calls.",
    tags: ["Call Center AI", "Healthcare", "Appointment Booking"],
    imagesAllowed: false,
  },
  {
    category: "custom-ai-solutions",
    title: "Internal Policy Bot",
    client: "Customer Service Department, Taiwan",
    metric: "60% drop in internal support tickets",
    timeAgo: "5 weeks ago",
    challenge: "A 200+ person customer service team was constantly submitting internal tickets to HR and compliance for answers already documented in company policies, SOPs, and training materials, slowing everyone down.",
    solution: "RAG system trained on 200+ internal documents including HR policies, compliance guides, product SOPs, escalation procedures, and training materials. Employees ask questions in plain English via Slack or a web chat interface and receive cited, accurate answers in seconds, with the source document and section shown for every response. Internal tickets dropped 60% in the first month. Compliance queries that previously took 2 business days now resolve in under a minute.",
    tags: ["RAG Knowledge", "Customer Service", "Document AI"],
    imagesAllowed: false,
  },
  {
    category: "custom-ai-solutions",
    title: "Internal Strategy Advisor",
    client: "Private Equity Firm, New York",
    metric: "Deal analysis time cut by 70%",
    timeAgo: "2 months ago",
    challenge: "Junior analysts were spending 3–5 days per deal reviewing pitch decks, financial models, and market reports before producing a recommendation memo, creating a bottleneck on how many deals the firm could evaluate.",
    solution: "Custom LLM fine-tuned on the firm's past deal memos, investment thesis documents, and sector coverage notes. Analysts upload a pitch deck and receive a structured assessment in under 10 minutes, covering market size, team quality, financial health, competitive moat, risks, and a preliminary recommendation with supporting rationale pulled from comparable past deals. Partners now spend their time on judgment calls, not data gathering. Deal assessment capacity doubled without adding headcount.",
    tags: ["Business LLM", "Finance", "Private Equity"],
    imagesAllowed: false,
  },
  {
    category: "custom-ai-solutions",
    title: "Sales Playbook AI",
    client: "SaaS Company, Berlin",
    metric: "Ramp time cut from 90 days to 30",
    timeAgo: "6 weeks ago",
    challenge: "New sales reps took 90+ days to become effective. Product knowledge, pricing nuances, and objection handling all lived in senior reps' heads and scattered Notion docs that no one kept up to date.",
    solution: "Custom LLM trained on 200+ sales call transcripts, product documentation, pricing sheets, competitive battle cards, and win/loss analysis notes. New reps ask questions in plain language and get instant, accurate answers with real examples from past deals. The model also generates first-draft email responses and proposal language in the company's sales voice. Average ramp time dropped from 90 days to 30. The VP of Sales now uses it to prep for every enterprise call.",
    tags: ["Business LLM", "SaaS", "Sales Enablement"],
    imagesAllowed: false,
  },
  {
    category: "custom-ai-solutions",
    title: "Claude Projects for Legal Team",
    client: "Boutique Law Firm, Toronto",
    metric: "12 hrs/week saved per attorney",
    timeAgo: "4 weeks ago",
    challenge: "Attorneys were re-uploading the same precedents, style guides, and matter context into fresh Claude chats every single day, losing hours on setup and producing inconsistent draft quality across the team.",
    solution: "Rolled out Claude Projects for each practice area with curated knowledge bases: precedents, templates, drafting style guides, and jurisdiction-specific research notes. Custom instructions per matter type so every attorney gets consistent, on-brand output from the first message. Built a shared prompt playbook the whole team uses for recurring tasks (contract review, memo drafts, due diligence summaries), plus a review loop where a senior attorney spot-checks AI drafts. Full team training and documentation included. 12 hours per attorney per week reclaimed from repetitive drafting work.",
    tags: ["Claude Setups", "Claude Projects", "Legal", "Knowledge Management"],
    imagesAllowed: false,
  },
  {
    category: "custom-ai-solutions",
    title: "Claude + MCP Internal Tools Hub",
    client: "B2B SaaS Company, Austin",
    metric: "Engineering interruptions down 80%",
    timeAgo: "2 weeks ago",
    challenge: "The non-technical operations team was constantly pinging engineering for database lookups, Linear ticket status checks, and Notion document pulls, creating a daily bottleneck that frustrated both teams.",
    solution: "Built a Claude setup connected via MCP servers to Postgres (read-only with row-level permissions scoped by role), Linear for ticket and project management, and Notion for internal documentation. Operations team members now type plain English questions into Claude and get live database answers, Linear ticket summaries, and Notion document pull-ups in seconds, with zero SQL knowledge required. Every query is logged with a full audit trail for compliance. Engineering interruptions dropped 80% in the first two weeks.",
    tags: ["Claude Setups", "MCP", "SaaS", "Internal Tools"],
    imagesAllowed: false,
  },
  {
    category: "lead-gen-outreach",
    title: "Orthodontic Patient Lead System",
    client: "Dr. Bill, Orthodontist Practice",
    metric: "High-intent patient leads scraped daily across Reddit, Facebook & Nextdoor",
    timeAgo: "Active",
    challenge: "Dr. Bill's practice relied entirely on word-of-mouth and paid ads for new patients. There was no proactive system to find people actively searching for orthodontic consultations nearby, meaning warm, high-intent leads were being captured by competitors first.",
    solution: "Built a fully automated lead intelligence system (BRO Clinics AI) that scrapes Reddit, Facebook, and Nextdoor daily for posts showing orthodontist recommendation intent near Dr. Bill's locations (Laguna Niguel, San Clemente, Mission Viejo). Each lead is tagged by intent type (recommendation request, consultation interest, adult Invisalign), matched to the nearest BRO office, and delivered to a live Google Sheet dashboard for the team to act on immediately. The system also monitors competitor pages for comparison shoppers. Note: the lead identification and outreach runs fully in the background, we can't show that layer publicly, but every client gets a live spreadsheet or custom dashboard so they can see exactly how the automation is performing.",
    tags: ["Lead Gen", "Orthodontics", "Healthcare", "Scraping"],
    imagesAllowed: true,
    images: [
      "/projects/dr-bill-leads-1.png",
    ],
  },
  {
    category: "lead-gen-outreach",
    title: "Injury Law & IEEPA Tariff Prospect Engine",
    client: "Dr. Steve, Injury Services & SFG Capital",
    metric: "24,539 IEEPA prospects tracked across 2,712 industries",
    timeAgo: "Active",
    challenge: "Two distinct outreach challenges: (1) Finding injury victims actively seeking legal or medical help who weren't already locked into representation, and (2) identifying US businesses exposed to IEEPA/tariff risk, importers and carriers sitting on a $166B+ refund opportunity, before competitors reached them.",
    solution: "Deployed two parallel lead systems. For injury services: an AI scraper monitors local news, court filings, and community forums for fresh incident signals and matches them to Dr. Steve's service area. For SFG Capital's IEEPA practice: built a prospect intelligence platform tracking 24,539 businesses across 2,712 industries and 52 US states, 23,047 Tier 1 direct importers and 1,492 Tier 2 carrier-imported, with 22,656 verified email contacts. AI enrichment runs continuously to update contact details, verify deliverability, and flag top-priority targets by refund exposure size. Note: the outreach runs fully automated in the background, we can't show that layer publicly, but every client receives a live spreadsheet or custom dashboard to monitor the automation in real time.",
    tags: ["Lead Gen", "Injury Law", "IEEPA", "Tariff", "B2B Prospecting"],
    imagesAllowed: true,
    images: [
      "/projects/dr-steve-ieepa-1.png",
      "/projects/dr-steve-ieepa-2.png",
    ],
  },
  {
    category: "lead-gen-outreach",
    title: "Insurance Prospect Scraper",
    client: "Insurance Brokerage, Multiple Carriers",
    metric: "Thousands of pre-qualified policy shoppers identified weekly",
    timeAgo: "Active",
    challenge: "Insurance agents were cold-calling purchased lists with single-digit contact rates. There was no way to identify people who were actively comparing policies or unhappy with their current provider, the highest-intent window for a switch.",
    solution: "AI-powered scraper monitors Reddit communities, Facebook Groups, Nextdoor, and public forums for insurance shopping signals, policy comparison questions, complaints about renewals, rate shock posts, and open enrollment discussions. Each lead is tagged by insurance line (auto, health, home, life), scored by switch intent, and delivered daily with the original post, platform, and contact context. Agents focus only on people who are already looking. The identification and outreach runs automatically in the background, every client gets a live spreadsheet or custom dashboard to see the automation in action.",
    tags: ["Lead Gen", "Insurance", "Intent Scraping"],
    imagesAllowed: false,
  },
  {
    category: "lead-gen-outreach",
    title: "Tax Refund Lead Intelligence",
    client: "Tax Refund & ERC Firms",
    metric: "High-intent business owners flagged daily for tax recovery outreach",
    timeAgo: "Active",
    challenge: "Tax recovery firms (ERC, IEEPA, R&D credits) struggled to identify business owners who had paid excess taxes, missed credits, or qualified for refunds, but hadn't yet engaged a firm to pursue them. Cold outreach to generic lists was expensive and low-converting.",
    solution: "Built a lead intelligence system that cross-references public business filings, industry codes, payroll size signals, and social media discussions to identify business owners actively asking about tax refunds, ERC eligibility, or tariff relief. Each prospect is enriched with company size, industry, estimated exposure, and verified contact information. The firm receives a daily prioritised prospect list with outreach context pre-written by AI. The identification and outreach automation runs fully in the background, clients always receive a live spreadsheet or custom dashboard to monitor performance.",
    tags: ["Lead Gen", "Tax Refund", "ERC", "B2B"],
    imagesAllowed: false,
  },
  {
    category: "custom-ai-solutions",
    title: "AI Company Knowledge Base",
    client: "Operations Teams, Multiple Industries",
    metric: "Instant answers from any company document, SOP, or policy",
    timeAgo: "Active",
    challenge: "Employees wasted hours every week hunting through Notion, Google Drive, Slack, and email for answers that were buried in SOPs, policy docs, or past meeting notes. Onboarding new hires took weeks because institutional knowledge lived in people's heads.",
    solution: "Built a custom internal knowledge base powered by RAG (retrieval-augmented generation) that ingests and indexes all company documentation, SOPs, HR policies, training manuals, meeting notes, product specs, compliance guides, and email threads. Employees ask questions in plain English via a Slack bot or web interface and receive accurate, cited answers in seconds, with the source document and section shown. The system continuously re-indexes as new content is added, so it stays current without manual maintenance. New hire ramp time cut by 60%.",
    tags: ["Internal Knowledge Base", "RAG", "Document AI", "Onboarding"],
    imagesAllowed: false,
  },
  {
    category: "ai-copywriting",
    title: "AI Copywriting + Customer Service System",
    client: "E-commerce & Service Businesses",
    metric: "80% of customer queries resolved without human involvement",
    timeAgo: "Active",
    challenge: "Two bottlenecks hit simultaneously: marketing teams couldn't produce enough on-brand copy fast enough across ads, emails, landing pages, and social, and customer service teams were drowning in repetitive queries that required no judgment, just fast accurate responses.",
    solution: "Deployed a dual-system solution. Copywriting Engine: trained on the client's brand voice, past campaigns, and top-performing content to generate ads, email sequences, product descriptions, landing page copy, and social posts on demand, each reviewed and published in one click. Website Build: for SFG Capital we designed and built a full animated website using AI, featuring Higgs field particle animations, smooth scroll transitions, and a polished professional layout. Customer Service AI: an 'Ask the Concierge' intelligent assistant embedded on-site, trained on the company's services, FAQs, and qualification criteria, handling visitor queries 24/7 and routing warm leads to specialists automatically.",
    tags: ["Copywriting", "Customer Service AI", "Website Build", "Animations"],
    imagesAllowed: true,
    images: ["/projects/sfg-capital-website.png"],
  },
  {
    category: "lead-gen-outreach",
    title: "Creator & Brand Outreach Intelligence Engine",
    client: "Mick / Tommy, Sales & Creator Relations",
    metric: "Ranked, colour-coded priority leads delivered daily with full company context",
    timeAgo: "Active",
    challenge: "Mick's team was manually researching brands and creators to reach out to, a slow, scattered process with no consistent prioritisation system. High-value DTC and luxury hospitality targets were getting lost in the noise, and there was no way to tell at a glance which leads to act on first.",
    solution: "Built a fully automated Sales Tracking Engine (TONGAL AI) that pulls in prospective brands and creator relationships daily, ranks them by opportunity tier, and delivers them to a colour-coded Google Sheet dashboard. Each row includes the company description, industry/vertical, trend tag, priority vertical tier, and a personalised reminder or note for Tommy. Status columns flag leads as usable/verified, needing review, blocked, or high-priority Buckeye relationship signals, so the team can scan in seconds and focus on what matters. The outreach runs automatically in the background; what clients see is a clean, live dashboard showing exactly how the pipeline is building.",
    tags: ["Lead Gen", "Creator Economy", "Brand Outreach", "Sales Intelligence"],
    imagesAllowed: true,
    images: ["/projects/mick-leads-dashboard.png"],
  },
  {
    category: "lead-gen-outreach",
    title: "SFG ERC & IEEPA Lead Intelligence Tracker",
    client: "Dean, SFG Capital",
    metric: "46 ERC outreach-ready prospects + 147 PPP strictly assessed, tracked in a live dashboard",
    timeAgo: "Active",
    challenge: "SFG Capital needed a systematic way to identify and track businesses eligible for ERC and IEEPA/PPP relief, separating evidence-confirmed opportunities from outreach-ready prospects and those requiring further validation. Manual research was inconsistent, slow, and created no audit trail.",
    solution: "Built a multi-tab Lead Intelligence & Outreach Tracker that ingests, validates, and categorises leads across five pipeline stages: Master Leads, IEPA Leads, ERC Leads, ERC PPP Enriched Leads, and a Review Queue. Each lead is strictly assessed for ERC evidence and PPP eligibility before being promoted to outreach-ready status. A live dashboard surfaces real-time counts, 46 ERC outreach-ready prospects, 101 held for review, 1 ERC evidence-confirmed, and 147 PPP strictly assessed, so the team knows exactly where each opportunity stands. A Sync Log tracks every data refresh with timestamps for full auditability.",
    tags: ["Lead Gen", "ERC", "IEEPA", "PPP", "B2B Prospecting", "Google Sheets"],
    imagesAllowed: true,
    images: ["/projects/dean-sfg-lead-tracker.png"],
  },
  {
    category: "lead-gen-outreach",
    title: "Dreas Healthcare Patient Lead Tracker",
    client: "Dr. Steve, Dreas Healthcare",
    metric: "42 clean patient leads tracked and routed across 2 clinic locations (North Olmsted + Cleveland Heights)",
    timeAgo: "Active",
    challenge: "Dr. Steve's Dreas Healthcare clinics needed a reliable system to identify, clean, and route inbound patient leads to the correct clinic location, North Olmsted or Cleveland Heights. Leads from InjuryTrak were arriving with inconsistent data quality, missing contact details, and no clear routing logic, making follow-up slow and error-prone.",
    solution: "Built a Patient Lead Tracker that imports raw InjuryTrak prospects, runs a deduplication and exclusion filter, and surfaces a clean lead list with clear status tiers: High Priority (call first), Qualified, Review Queue, and Excluded/DNC. Leads are automatically routed by geography, 28 to North Olmsted, 14 to Cleveland Heights, with a recommended workflow built into the dashboard: call high priority first, update pipeline status after each call, use notes for outcome details, and skip any DNC-flagged records. The system syncs daily and timestamps every refresh for accountability.",
    tags: ["Lead Gen", "Healthcare", "Patient Acquisition", "InjuryTrak", "Multi-Location"],
    imagesAllowed: true,
    images: ["/projects/dr-steve-dreas-healthcare.png"],
  },
  {
    category: "social-media-automation",
    title: "3-Agent Social Media System, Community, Content & Growth",
    client: "La Truie (@latruie.hq)",
    metric: "Fully autonomous content production across UGC, founder-led & AI video formats",
    timeAgo: "Active",
    challenge: "La Truie needed to build an engaged community and drive consistent product sales through social media, but producing high-quality, varied content at the volume required to grow on Instagram was unsustainable to do manually. The brand needed a system that could operate continuously, adapt its output based on performance data, and maintain a distinctive creative voice without constant human input.",
    solution: "Built a 3-agent automation system. Agent 1, Creative Director: sets the weekly content strategy, defines hooks, formats, and briefs per content type, and ensures all output aligns with the brand's aesthetic and community-building goals. Agent 2, AI Content Producer: executes the brief using Higgs Field for particle and motion effects, Seed AI for generative visuals, and additional AI tools to produce UGC-style clips, founder-led talking-head formats, and fully AI-generated video content, all formatted for Instagram Reels and Stories. Agent 3, Analytics & Optimisation Agent: tracks engagement, reach, saves, and conversion signals across posts, identifies what formats and hooks are performing best, and feeds structured improvement notes back into the Creative Director's next brief. Over time the system learns from its own data and improves output quality autonomously. Because of client privacy, we are not disclosing specific images or videos, visit @latruie.hq on Instagram to see the output directly.",
    tags: ["Social Media Automation", "AI Video", "Higgs Field", "Seed AI", "UGC", "Instagram"],
    imagesAllowed: true,
    images: ["/projects/taryn-la-truie-dashboard.png", "/projects/taryn-la-truie-brand-guide.png"],
    websiteUrl: "https://www.latruie.com/",
    instagramUrl: "https://www.instagram.com/latruie.hq/",
  },
  {
    category: "ai-cybersecurity",
    title: "AI Threat Monitoring & Incident Response",
    client: "Financial Services Firm, Confidential",
    metric: "Mean time to threat detection reduced by 78%",
    timeAgo: "Active",
    challenge: "The firm's security team was manually reviewing thousands of daily log events, struggling to separate genuine threats from noise. Alert fatigue was causing critical incidents to be delayed or missed entirely, and manual incident response was too slow for the pace of modern attacks.",
    solution: "Deployed an AI-powered security monitoring layer that continuously ingests network logs, endpoint telemetry, and application events. A threat classification agent scores and triages alerts in real time, surfacing only high-confidence incidents for human review. An automated incident response agent isolates affected endpoints, revokes compromised credentials, and notifies the security team with a full incident brief, all within seconds of detection. Because of security and privacy reasons, clients have asked not to disclose any images or videos of what we provide for them.",
    tags: ["AI Cybersecurity", "Threat Detection", "Incident Response", "Financial Services"],
    imagesAllowed: false,
  },
  {
    category: "ai-cybersecurity",
    title: "AI-Powered Compliance & Data Governance",
    client: "Healthcare Provider, Confidential",
    metric: "100% automated compliance audit trail across all patient data access",
    timeAgo: "Active",
    challenge: "A healthcare provider needed to demonstrate continuous compliance with data protection regulations across thousands of daily patient data access events. Manual audits were quarterly and retrospective, providing no real-time visibility into policy violations or potential breaches.",
    solution: "Built an AI governance layer that monitors every data access event in real time, classifies it against compliance policy, and flags violations instantly. Automated audit reports are generated weekly and on-demand. An anomaly detection agent identifies unusual access patterns (e.g. bulk exports, off-hours access) and triggers an immediate review workflow. All data remains within the client's own infrastructure. Because of security and privacy reasons, clients have asked not to disclose any images or videos of what we provide for them.",
    tags: ["AI Cybersecurity", "Compliance", "Data Governance", "Healthcare"],
    imagesAllowed: false,
  },
  {
    category: "ai-cybersecurity",
    title: "AI Penetration Testing & Vulnerability Intelligence",
    client: "E-commerce Platform, Confidential",
    metric: "31 critical vulnerabilities surfaced and patched before exploitation",
    timeAgo: "Active",
    challenge: "A high-traffic e-commerce platform with millions of users needed continuous security testing beyond what a quarterly pen test could provide. Manual testing was point-in-time and couldn't keep pace with the platform's weekly deployment cycle.",
    solution: "Deployed an AI-augmented continuous security testing pipeline that runs automated vulnerability scans against every new deployment, classifies findings by severity and exploitability, and generates a prioritised remediation report for the engineering team. A threat intelligence agent monitors public CVE databases, dark web forums, and breach disclosure feeds to flag risks specific to the platform's tech stack before they are weaponised. Because of security and privacy reasons, clients have asked not to disclose any images or videos of what we provide for them.",
    tags: ["AI Cybersecurity", "Penetration Testing", "Vulnerability Management", "E-commerce"],
    imagesAllowed: false,
  },
  {
    category: "ai-cybersecurity",
    title: "AI Insider Threat Detection & Access Control",
    client: "Legal & Professional Services Firm, Confidential",
    metric: "Insider threat dwell time cut from 87 days to under 24 hours",
    timeAgo: "Active",
    challenge: "A professional services firm handling highly sensitive client matters needed a way to detect insider threats and policy violations that existing perimeter security tools couldn't catch. The risk was employees, intentionally or accidentally, mishandling confidential data.",
    solution: "Built a behavioural AI monitoring system that establishes a baseline of normal access and activity for every user role. Deviations, such as accessing files outside normal scope, large downloads, unusual login times, or forwarding sensitive documents externally, trigger an automated risk score escalation and alert workflow. Role-based access policies are enforced dynamically, with the AI system recommending access right-sizing based on observed usage patterns. Full audit trail with immutable logging. Because of security and privacy reasons, clients have asked not to disclose any images or videos of what we provide for them.",
    tags: ["AI Cybersecurity", "Insider Threat", "Access Control", "Legal Services"],
    imagesAllowed: false,
  },
  {
    category: "ai-personal-assistants",
    title: "Albert, AI Morning Brief & Daily Assistant",
    client: "Busy Entrepreneur / Operator",
    metric: "Day planned and ready before 9am, zero manual effort",
    timeAgo: "Active",
    challenge: "The client was starting every morning reactive, no clear view of what mattered, scattered tasks across apps, and no system to quickly delegate repeatable work like drafting outreach or summarising content. Time was wasted before the first real meeting.",
    solution: "Built Albert, a personal AI assistant running in Discord via OpenClaw. Every morning Albert sends a structured daily brief: an MCE (mindset/context/energy) check-in, a timestamped TASKS list pulled from their calendar and project notes (e.g. 8:30 AM, 2917 W. 82nd, connect to DB), and a TASKS ALBERT CAN DO TODAY section listing delegatable work for that day, drafting outreach copy, summarising YouTube videos, turning current priorities into a short action plan. Additional automations include email triage and response drafting, meeting prep summaries, follow-up reminders, and content scheduling. The client wakes up to a full situational brief and a capable AI ready to act on it.",
    tags: ["OpenClaw", "AI Assistants", "Morning Brief", "Email Automation", "Productivity"],
    imagesAllowed: true,
    images: ["/projects/albert-morning-brief.png"],
  },
  {
    category: "ai-personal-assistants",
    title: "Real Estate Founder AI Assistant",
    client: "Property Investment Firm, Singapore",
    metric: "4 hours of admin work eliminated per day",
    timeAgo: "3 weeks ago",
    challenge: "The founder was spending 4+ hours daily managing email, chasing document sign-offs, scheduling site visits, and summarising market reports, time that should have gone to sourcing deals and meeting investors.",
    solution: "Deployed a personal AI assistant via OpenClaw handling inbox triage and response drafting, meeting scheduling across time zones, property research summarisation, and investor update generation. The agent connects to Google Calendar, Gmail, and Notion. Each morning the founder receives a structured priorities brief. Tasks that previously consumed most of the afternoon are now handled autonomously, the founder reviews and approves in under 30 minutes.",
    tags: ["OpenClaw", "Real Estate", "Inbox Management", "Research Summarisation"],
    imagesAllowed: false,
  },
  {
    category: "lead-gen-outreach",
    title: "B2B SaaS Prospect Intelligence Engine",
    client: "SaaS Company, San Francisco",
    metric: "8,200 qualified ICP accounts identified and enriched in week one",
    timeAgo: "Active",
    challenge: "The sales team was manually researching accounts one by one, spending 45 minutes per prospect just to determine fit before outreach. Quota targets were impossible to hit at that pace.",
    solution: "Built an AI prospect intelligence platform that scrapes company data from LinkedIn, G2, Crunchbase, and web signals to identify accounts matching the ICP. Each account is enriched with company size, tech stack, growth signals, hiring trends, and decision-maker contacts, scored and ranked by likelihood to convert. Delivered to a live dashboard with one-click export for sequences. The team went from 20 researched accounts per day to 200+, with no drop in research quality. The identification and outreach runs fully in the background, clients receive a live dashboard to monitor the pipeline.",
    tags: ["Lead Gen", "SaaS", "B2B Prospecting", "Intent Signals"],
    imagesAllowed: false,
  },
  {
    category: "ai-call-centers",
    title: "Law Firm Intake & Appointment Agent",
    client: "Personal Injury Law Firm, Texas",
    metric: "Zero missed intakes, every call answered, every lead captured",
    timeAgo: "Active",
    challenge: "Paralegal staff were fielding intake calls while managing casework, meaning calls at peak hours or after 5pm went to voicemail. High-intent injury leads who couldn't get through were calling competitor firms instead.",
    solution: "AI phone agent answers every call instantly, collects intake details (nature of injury, date, location, insurance status), qualifies the lead based on the firm's case criteria, and books a consultation with the right attorney. Urgent cases are flagged and escalated immediately. All intake data is logged directly to the firm's case management system. Zero calls go to voicemail. The firm tracked a 35% increase in qualified consultations booked in the first 30 days.",
    tags: ["Call Center AI", "Legal", "Intake", "Lead Qualification"],
    imagesAllowed: false,
  },
  {
    category: "social-media-automation",
    title: "2-Agent Social Media Growth System — Content Discovery & AI Video Production",
    client: "Prime1Sports (@prime1sports)",
    metric: "Fully automated content pipeline from trend discovery to AI-generated video output",
    timeAgo: "Active",
    challenge: "Prime1Sports needed to scale their social media presence rapidly across Instagram without requiring a full in-house production team. Identifying trending topics, writing compelling hooks, and consistently producing polished video content across a high-volume posting schedule was too resource-intensive to manage manually.",
    solution: "Built a 2-agent automation pipeline. Agent 1, Content Scout: continuously scans trending sports content, competitor activity, and audience interest signals to surface the highest-potential topics for the brand. It extracts winning hooks, formats them into punchy description copy tailored to the Prime1Sports voice, and queues them as production briefs. Agent 2, AI Video Producer: takes each brief and generates fully produced short-form video content using Higgs Field for particle and motion effects and Claude for script generation and caption writing, outputting content formatted for Instagram Reels and Stories. The system runs continuously in the background, giving the brand a steady stream of on-brand, performance-optimised content without a production bottleneck, driving consistent growth in reach, engagement, and brand presence.",
    tags: ["Social Media Automation", "AI Video", "Higgs Field", "Claude", "Content Discovery", "Instagram", "Sports"],
    imagesAllowed: true,
    images: [
      "/projects/prime1sports-review.png",
      "/projects/prime1sports-media-library.png",
      "/projects/prime1sports-content.png",
    ],
    websiteUrl: "https://prime1sports.com/",
    instagramUrl: "https://www.instagram.com/prime1sports/",
  },
  {
    category: "social-media-automation",
    title: "B2B LinkedIn Content Engine",
    client: "Consulting Firm, London",
    metric: "3 weeks of LinkedIn content produced in 45 minutes per month",
    timeAgo: "Active",
    challenge: "The firm's partners knew LinkedIn was a powerful business development tool, but consistently producing insightful, on-brand posts was impossible to fit into a billable-hours culture. Content went weeks without being posted.",
    solution: "Built a monthly content workflow: partners submit a 30-minute voice note recap of what they've been working on and thinking about. The AI system extracts themes, drafts posts in each partner's voice, creates a content calendar aligned to strategic topics, and queues everything for review. Partners spend 15 minutes approving posts for the entire month. LinkedIn engagement increased 4x in the first 60 days, with 3 inbound client enquiries directly attributable to content in month two.",
    tags: ["LinkedIn", "B2B", "Thought Leadership", "Content Calendar"],
    imagesAllowed: false,
  },
  {
    category: "ai-copywriting",
    title: "Zest Cleaning — Website Redesign, AI Imagery & Booking Automation",
    client: "Zest Cleaning (cleanwithzest.com)",
    metric: "Full website redesign + booking automation live for owners and cleaners",
    timeAgo: "Active",
    challenge: "Zest needed a complete brand overhaul — their existing website didn't reflect the quality of their service. Beyond aesthetics, they had no automated system to notify owners of new bookings or give cleaners a way to opt in or out of jobs, everything was managed manually via calls and texts.",
    solution: "Redesigned the entire Zest website from the ground up, including layout, copy, and visual identity. AI image generation was used to produce professional-grade imagery across the site. A customer service AI assistant was embedded on the site to handle visitor queries 24/7. On the operations side, built a booking automation that triggers the moment a new booking comes in: owners receive an instant notification with full booking details, and cleaners are simultaneously alerted with a job card that lets them accept or decline the clean. The system routes confirmed jobs to available cleaners and handles all follow-up communication, no manual coordination required.",
    tags: ["Website Redesign", "AI Imagery", "Customer Service AI", "Booking Automation", "Cleaning Industry"],
    imagesAllowed: true,
    images: ["/projects/zest-website.png"],
    websiteUrl: "https://cleanwithzest.com/",
  },
  {
    category: "ai-copywriting",
    title: "E-commerce Product & Ad Copy System",
    client: "Beauty Brand, Australia",
    metric: "300+ product descriptions and 60 ad variants produced in one week",
    timeAgo: "Active",
    challenge: "Relaunching with an expanded product line of 300+ SKUs required unique, on-brand product descriptions, plus ad creative across Meta and Google, a 3-month copywriting project that needed to launch in two weeks.",
    solution: "Trained an AI copywriting system on the brand's voice, product positioning, target audience segments, and top-performing past copy. The system generated product descriptions for all 300 SKUs, 60 Meta ad variants across 3 audience segments, and Google Shopping copy, all reviewed and refined in one week. The brand's in-house team spent 2 days on final approvals rather than months writing. The AI system remains in place, generating new seasonal campaign copy on demand.",
    tags: ["E-commerce", "Product Copy", "Ad Copy", "Meta Ads"],
    imagesAllowed: false,
  },
  {
    category: "ai-agent-team",
    title: "Recruitment Agency AI Operations Team",
    client: "Specialist Recruitment Agency, Hong Kong",
    metric: "Time-to-shortlist cut from 5 days to 6 hours",
    timeAgo: "Active",
    challenge: "A fast-growing recruitment agency was losing placements to larger competitors who could move faster on shortlisting and outreach. Consultants were spending 80% of their time on research and admin, not client relationships.",
    solution: "Built a 4-agent AI operations team: a Sourcing Agent that scans LinkedIn and job boards to identify and rank candidates against job specs; a Research Agent that enriches profiles and surfaces relevant experience highlights; an Outreach Agent that sends personalised messages and tracks responses; and an Admin Agent that manages scheduling, follow-ups, and CRM updates. Consultants now focus exclusively on interviews and client relationships. Time-to-shortlist dropped from 5 days to 6 hours. Placement volume increased 40% without adding headcount.",
    tags: ["Multi-Agent", "Recruitment", "Sourcing", "Outreach", "CRM"],
    imagesAllowed: false,
  },
  {
    category: "ai-cybersecurity",
    title: "AI Email Security & Phishing Defence",
    client: "Financial Advisory Group, Confidential",
    metric: "99.3% phishing detection rate, zero credential compromises in 6 months",
    timeAgo: "Active",
    challenge: "The firm was receiving targeted spear-phishing attacks crafted to mimic client and regulator communications. Standard email filters were missing sophisticated attacks, and one near-miss had already resulted in a wire transfer request that was caught only by chance.",
    solution: "Deployed an AI email security layer that analyses every inbound email for phishing indicators: domain impersonation, linguistic manipulation patterns, urgency engineering, and sender behaviour anomalies. High-risk emails are quarantined and flagged for review with a plain-English threat summary. A secondary agent monitors for executive impersonation attempts across email and messaging platforms. Staff receive micro-training nudges when they interact with borderline emails. Zero credential compromises in 6 months of operation. Because of security and privacy reasons, clients have asked not to disclose any images or videos of what we provide for them.",
    tags: ["AI Cybersecurity", "Phishing Defence", "Email Security", "Financial Services"],
    imagesAllowed: false,
  },
  {
    category: "custom-ai-solutions",
    title: "Multi-Location Operations Dashboard & AI Reporting",
    client: "Franchise Group, 12 Locations",
    metric: "Weekly ops report produced in 3 minutes instead of 3 hours",
    timeAgo: "Active",
    challenge: "The operations director of a 12-location franchise was manually compiling performance data from 12 separate spreadsheets and POS systems every week, a 3-hour process prone to errors and always delivered late. Leadership had no real-time visibility into which locations were underperforming.",
    solution: "Built a custom AI operations intelligence layer that pulls live data from all 12 locations' POS systems, inventory tools, and scheduling software into a unified dashboard. An AI reporting agent generates a structured weekly performance brief every Monday morning: top/bottom performers, anomalies, staffing efficiency, and recommended actions per location. Alerts fire in real time when any location hits a defined threshold (sales drop, inventory flag, staffing shortfall). The director now receives a complete, accurate ops report automatically, and spends the time acting on it instead of building it.",
    tags: ["Custom AI", "Operations", "Franchise", "Reporting", "Dashboard"],
    imagesAllowed: false,
  },
];

const BASE_URL = import.meta.env.BASE_URL.replace(/\/$/, "");
const imgName = (path: string) => path.split("/").pop()!.replace(/\.\w+$/, "");
const thumbSrc = (path: string) => `${BASE_URL}/work/thumb/${imgName(path)}.webp`;
const fullSrc = (path: string) => `${BASE_URL}/work/full/${imgName(path)}.webp`;
const hasPhotos = (p: Project) => p.imagesAllowed && !!p.images && p.images.length > 0;

function Lightbox({ project, start, onClose }: { project: Project; start: number; onClose: () => void }) {
  const images = project.images ?? [];
  const count = images.length;
  const [index, setIndex] = useState(start);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") setIndex((v) => (v + 1) % count);
      if (e.key === "ArrowLeft") setIndex((v) => (v - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count, onClose]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <button onClick={onClose} aria-label="Close" className="absolute top-4 right-4 p-2 text-white/70 hover:text-white transition-colors">
        <X className="w-6 h-6" />
      </button>
      <div className="w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
        <div className="relative">
          <img
            src={fullSrc(images[index])}
            alt={`${project.title} screenshot ${index + 1}`}
            className="w-full max-h-[80vh] object-contain rounded-xl bg-white"
          />
          {count > 1 && (
            <>
              <button
                onClick={() => setIndex((v) => (v - 1 + count) % count)}
                aria-label="Previous image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:bg-white transition-colors"
              >
                <ChevronLeft className="w-5 h-5 text-gray-700" />
              </button>
              <button
                onClick={() => setIndex((v) => (v + 1) % count)}
                aria-label="Next image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 shadow-lg flex items-center justify-center hover:bg-white transition-colors"
              >
                <ChevronRight className="w-5 h-5 text-gray-700" />
              </button>
            </>
          )}
        </div>
        <div className="mt-3 flex items-center justify-between gap-4 text-sm text-white/80">
          <span className="font-medium truncate">{project.title}</span>
          {count > 1 && <span className="shrink-0">{index + 1} / {count}</span>}
        </div>
      </div>
    </motion.div>
  );
}

function ProjectItem({
  project,
  eager,
  onOpenImage,
}: {
  project: Project;
  eager: boolean;
  onOpenImage: (project: Project, index: number) => void;
}) {
  const [open, setOpen] = useState(false);
  const { t } = useTranslation();
  const photos = hasPhotos(project);
  const images = photos ? project.images! : [];
  const tileWidth =
    images.length === 1 ? "sm:w-[560px]" : images.length === 2 ? "sm:w-[calc(50%-6px)]" : "sm:w-[calc(33.333%-8px)]";
  const featured = photos || !!project.enterprise;
  const pad = featured ? "px-5 sm:px-6" : "px-1 sm:px-2";
  const hasDetails = !!(project.challenge || project.solution);

  return (
    <article className={featured ? "card-elevated overflow-hidden" : ""}>
      <button
        type="button"
        onClick={() => hasDetails && setOpen((o) => !o)}
        aria-expanded={hasDetails ? open : undefined}
        className={`group w-full text-left flex items-center gap-3 py-4 ${pad} ${hasDetails ? "" : "cursor-default"}`}
      >
        <span className="min-w-0 flex-1 flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-2">
          {(project.company || photos) && (
            <span className="flex items-center gap-2 shrink-0">
              {project.company && <span className="font-extrabold text-gray-900">{project.company}</span>}
              {project.enterprise && (
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wide">
                  <Building2 className="w-3 h-3" />
                  {t("nav.enterprise")}
                </span>
              )}
              {photos && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gray-400" title={`${images.length} photo${images.length > 1 ? "s" : ""}`}>
                  <ImageIcon className="w-3.5 h-3.5" />
                  {images.length}
                </span>
              )}
              {project.company && <span className="hidden sm:inline text-gray-300">·</span>}
            </span>
          )}
          <span className={`${project.company ? "font-semibold text-gray-700" : "font-bold text-gray-900"} group-hover:text-primary transition-colors sm:shrink-0 sm:max-w-[55%] sm:truncate`}>
            {project.title}
          </span>
          <span className="hidden sm:inline text-gray-300">·</span>
          <span className="min-w-0 text-sm text-gray-500 truncate">{project.metric}</span>
        </span>
        {hasDetails && (
          <span className="shrink-0 inline-flex items-center gap-1 text-xs font-semibold text-primary">
            {t("projects.details")}
            <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${open ? "rotate-180" : ""}`} />
          </span>
        )}
      </button>

      {photos && (
        <div className={`flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-px-5 sm:scroll-px-6 pb-5 ${pad}`}>
          {images.map((img, i) => (
            <button
              key={img}
              type="button"
              onClick={() => onOpenImage(project, i)}
              aria-label={`Open ${project.title} screenshot ${i + 1}`}
              className={`group/img relative shrink-0 snap-start w-[80%] ${tileWidth} aspect-[16/10] rounded-xl overflow-hidden border border-gray-100 bg-gray-50`}
            >
              <img
                src={thumbSrc(img)}
                alt={`${project.title} screenshot ${i + 1}`}
                loading={eager ? "eager" : "lazy"}
                decoding="async"
                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover/img:scale-[1.03]"
              />
            </button>
          ))}
        </div>
      )}

      <div hidden={!open} className={`${pad} pb-6 ${featured ? "pt-5 border-t border-gray-100" : ""}`}>
        <div className={`grid gap-6 ${project.challenge && project.solution ? "md:grid-cols-2" : ""}`}>
          {project.challenge && (
            <div>
              <div className="text-sm font-semibold text-gray-900 mb-1.5">{t("projects.challenge")}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{project.challenge}</p>
            </div>
          )}
          {project.solution && (
            <div>
              <div className="text-sm font-semibold text-gray-900 mb-1.5">{t("projects.solution")}</div>
              <p className="text-sm text-gray-500 leading-relaxed">{project.solution}</p>
            </div>
          )}
        </div>
        {project.testimonial && (
          <div className="mt-5 flex gap-3">
            <MessageSquareQuote className="w-5 h-5 text-gray-300 shrink-0 mt-0.5" />
            <div>
              <p className="text-sm text-gray-600 italic leading-relaxed">"{project.testimonial.quote}"</p>
              <p className="text-xs font-semibold text-gray-900 mt-2">{project.testimonial.name}</p>
            </div>
          </div>
        )}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs text-gray-400 mr-1">
            {project.client} · {project.timeAgo}
          </span>
          {project.videoUrl && (
            <a
              href={project.videoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
            >
              <Play className="w-3.5 h-3.5" />
              {t("projects.showVideo")}
            </a>
          )}
          {project.websiteUrl && (
            <a
              href={project.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-200 transition-all"
            >
              <Globe className="w-3.5 h-3.5" />
              Visit Website
            </a>
          )}
          {project.instagramUrl && (
            <a
              href={project.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white hover:opacity-90 transition-all"
            >
              <Instagram className="w-3.5 h-3.5" />
              {project.instagramLabel ?? `@${project.instagramUrl.replace(/\/$/, "").split("/").pop()}`}
            </a>
          )}
          {project.linkedinUrl && (
            <a
              href={project.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-full bg-[#0A66C2] text-white hover:opacity-90 transition-all"
            >
              <Linkedin className="w-3.5 h-3.5" />
              {project.client}
            </a>
          )}
          {!photos && !project.imagesAllowed && !project.enterprise && (
            <span className="inline-flex items-center gap-1 text-xs text-gray-400">
              <Lock className="w-3 h-3" />
              {t("projects.imagesNotAuthLabel")}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}

const INDUSTRIES: { slug: string; labelKey: string; titles: string[] }[] = [
  { slug: "finance", labelKey: "projects.finance", titles: ["ERP & Workflow System", "Internal Strategy Advisor", "AI Threat Monitoring & Incident Response", "AI Email Security & Phishing Defence", "SFG ERC & IEEPA Lead Intelligence Tracker", "Insurance Prospect Scraper", "Client Onboarding Autopilot", "Tax Refund Lead Intelligence"] },
  { slug: "healthcare", labelKey: "projects.healthcare", titles: ["Orthodontic Patient Lead System", "Dreas Healthcare Patient Lead Tracker", "After-Hours Call Handling", "Veterinary Clinic Phone Agent", "AI-Powered Compliance & Data Governance", "Verified Knowledge Base"] },
  { slug: "legal", labelKey: "projects.legal", titles: ["Claude Projects for Legal Team", "Law Firm Intake & Appointment Agent", "AI Insider Threat Detection & Access Control", "Injury Law & IEEPA Tariff Prospect Engine"] },
  { slug: "real-estate", labelKey: "projects.realEstate", titles: ["Lead-to-Close Automation", "Real Estate Founder AI Assistant"] },
];

const SERVICE_FILTERS = [...projectCategories, { slug: "ai-cybersecurity", label: "AI Cybersecurity" }];

function matchesFilter(p: Project, filter: string): boolean {
  if (filter === "all") return true;
  if (filter === "enterprise") return !!p.enterprise;
  if (filter === "photos") return hasPhotos(p);
  const industry = INDUSTRIES.find((i) => i.slug === filter);
  if (industry) return industry.titles.includes(p.title);
  return (Array.isArray(p.category) ? p.category.includes(filter) : p.category === filter) || p.tags.some((tag) => tag.toLowerCase().replace(/\s+/g, "-") === filter);
}

function FilterLink({ slug, label, count, active, icon }: { slug: string; label: string; count: number; active: boolean; icon?: ReactNode }) {
  return (
    <Link
      href={slug === "all" ? "/past-projects" : `/past-projects?category=${slug}`}
      className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors ${
        active ? "bg-primary/10 text-primary font-semibold" : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
      }`}
    >
      {icon}
      <span className="flex-1 leading-snug">{label}</span>
      <span className={`text-xs tabular-nums ${active ? "text-primary" : "text-gray-400"}`}>{count}</span>
    </Link>
  );
}

function FilterChip({ slug, label, count, active }: { slug: string; label: string; count: number; active: boolean }) {
  return (
    <Link
      href={slug === "all" ? "/past-projects" : `/past-projects?category=${slug}`}
      className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-all ${
        active ? "gradient-cta text-white shadow-md shadow-primary/20" : "bg-white text-gray-600 border border-gray-200"
      }`}
    >
      {label} <span className={active ? "text-white/80" : "text-gray-400"}>{count}</span>
    </Link>
  );
}

export default function PastProjects() {
  const searchString = useSearch();
  const params = new URLSearchParams(searchString);
  const activeCategory = params.get("category") || "all";
  const [lightbox, setLightbox] = useState<{ project: Project; index: number } | null>(null);
  const { t } = useTranslation();

  const filtered = projects.filter((p) => matchesFilter(p, activeCategory)).sort((a, b) => {
    const aPriority = a.priority ? 1 : 0;
    const bPriority = b.priority ? 1 : 0;
    if (bPriority !== aPriority) return bPriority - aPriority;
    const aHasMedia = (a.imagesAllowed && a.images && a.images.length > 0) || a.videoUrl ? 1 : 0;
    const bHasMedia = (b.imagesAllowed && b.images && b.images.length > 0) || b.videoUrl ? 1 : 0;
    return bHasMedia - aHasMedia;
  });
  const count = (slug: string) => projects.filter((p) => matchesFilter(p, slug)).length;
  const showGroups = [
    { slug: "all", label: t("projects.allWork"), icon: <FolderOpen className="w-4 h-4 shrink-0" /> },
    { slug: "enterprise", label: t("projects.enterpriseClients"), icon: <Building2 className="w-4 h-4 shrink-0" /> },
    { slug: "photos", label: t("projects.withPhotos"), icon: <ImageIcon className="w-4 h-4 shrink-0" /> },
  ];
  const serviceGroups = SERVICE_FILTERS.map((c) => ({ slug: c.slug, label: c.label })).filter((c) => count(c.slug) > 0);
  const industryGroups = INDUSTRIES.map((i) => ({ slug: i.slug, label: t(i.labelKey as any) as string })).filter((i) => count(i.slug) > 0);
  const enterpriseWork = filtered.filter((p) => p.enterprise);
  const withPhotos = [...enterpriseWork, ...filtered.filter((p) => !p.enterprise && hasPhotos(p))];
  const textOnly = filtered.filter((p) => !p.enterprise && !hasPhotos(p));
  const openImage = (project: Project, index: number) => setLightbox({ project, index });

  return (
    <PageTransition>
      <SEO title="AI Automation Case Studies | Real Results, Autoploy" description="See how we've helped businesses automate sales, customer support, lead gen, and operations with custom AI agents and workflows." />
      <div className="min-h-screen">
        <section className="pt-32 md:pt-36 pb-24 md:pb-32 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-8 md:mb-10">{t("nav.seeOurWork")}</h1>
            </FadeIn>

            <div className="lg:hidden -mx-4 px-4 mb-6 flex gap-2 overflow-x-auto pb-2">
              {[...showGroups, ...serviceGroups, ...industryGroups].map((f) => (
                <FilterChip key={f.slug} slug={f.slug} label={f.label} count={count(f.slug)} active={activeCategory === f.slug} />
              ))}
            </div>

            <div className="lg:grid lg:grid-cols-[230px_minmax(0,1fr)] lg:gap-10">
              <aside className="hidden lg:block">
                <nav aria-label="Filter projects" className="sticky top-28 space-y-6">
                  <div className="space-y-0.5">
                    {showGroups.map((f) => (
                      <FilterLink key={f.slug} slug={f.slug} label={f.label} count={count(f.slug)} active={activeCategory === f.slug} icon={f.icon} />
                    ))}
                  </div>
                  <div>
                    <div className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400">{t("projects.servicesHeading")}</div>
                    <div className="space-y-0.5">
                      {serviceGroups.map((f) => (
                        <FilterLink key={f.slug} slug={f.slug} label={f.label} count={count(f.slug)} active={activeCategory === f.slug} />
                      ))}
                    </div>
                  </div>
                  {industryGroups.length > 0 && (
                    <div>
                      <div className="px-3 mb-1.5 text-[11px] font-semibold uppercase tracking-widest text-gray-400">{t("projects.industriesHeading")}</div>
                      <div className="space-y-0.5">
                        {industryGroups.map((f) => (
                          <FilterLink key={f.slug} slug={f.slug} label={f.label} count={count(f.slug)} active={activeCategory === f.slug} />
                        ))}
                      </div>
                    </div>
                  )}
                </nav>
              </aside>

              <div className="min-w-0">
            {filtered.length === 0 ? (
              <FadeIn className="text-center py-20">
                <FolderOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">{t("projects.subtitle")}</p>
              </FadeIn>
            ) : (
              <>
                {withPhotos.length > 0 && (
                  <div className="space-y-4">
                    {withPhotos.map((project, index) => (
                      <FadeIn key={project.title} delay={Math.min(index * 0.04, 0.2)}>
                        <ProjectItem project={project} eager={index < 2} onOpenImage={openImage} />
                      </FadeIn>
                    ))}
                  </div>
                )}

                {textOnly.length > 0 && (
                  <div className={withPhotos.length > 0 ? "mt-14" : ""}>
                    {withPhotos.length > 0 && (
                      <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-400 mb-2">{t("projects.moreProjects")}</h2>
                    )}
                    <div className="divide-y divide-gray-100 border-y border-gray-100">
                      {textOnly.map((project) => (
                        <ProjectItem key={project.title} project={project} eager={false} onOpenImage={openImage} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}

              </div>
            </div>

            <FadeIn delay={0.1} className="mt-16">
              <div className="bg-gray-50 border border-gray-100 rounded-2xl p-10 md:p-14 text-center relative overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(249,115,22,0.06),transparent_60%)]" />
                <div className="relative z-10">
                  <p className="text-gray-500 mb-3">{t("projects.ctaLabel")}</p>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">{t("projects.ctaTitle")}</h3>
                  <a
                    href="https://calendly.com/autoploy/aiimplementationcall"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-12 py-5 rounded-full gradient-cta text-white font-semibold text-lg hover:opacity-90 transition-all shadow-lg shadow-primary/30"
                  >
                    {t("projects.ctaButton")}
                  </a>
                </div>
              </div>
            </FadeIn>
          </div>
        </section>
      </div>

      <AnimatePresence>
        {lightbox && (
          <Lightbox project={lightbox.project} start={lightbox.index} onClose={() => setLightbox(null)} />
        )}
      </AnimatePresence>
    </PageTransition>
  );
}

import { Switch, Route, Router as WouterRouter, useLocation } from "wouter";
import { useEffect, lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

function ScrollToTop() {
  const [location] = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);
  return null;
}

import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/layout/WhatsAppButton";

import Home from "@/pages/home";

const Services = lazy(() => import("@/pages/services"));
const ServiceDetail = lazy(() => import("@/pages/service-detail"));
const AIAssistants = lazy(() => import("@/pages/ai-assistants"));
const LeadGenOutreach = lazy(() => import("@/pages/lead-gen-outreach"));
const AICallCenters = lazy(() => import("@/pages/ai-call-centers"));
const SocialMediaAutomation = lazy(() => import("@/pages/social-media-automation"));
const AICopywriting = lazy(() => import("@/pages/ai-copywriting"));
const AIAgentTeam = lazy(() => import("@/pages/ai-agent-team"));
const GEO = lazy(() => import("@/pages/geo"));
const HowItWorks = lazy(() => import("@/pages/how-it-works"));
const Pricing = lazy(() => import("@/pages/pricing"));
const About = lazy(() => import("@/pages/about"));
const PastProjects = lazy(() => import("@/pages/past-projects"));
const SuccessStories = lazy(() => import("@/pages/success-stories"));
const Contact = lazy(() => import("@/pages/contact"));
const PrivacyPolicy = lazy(() => import("@/pages/privacy-policy"));
const Enterprise = lazy(() => import("@/pages/enterprise"));
const Onboarding = lazy(() => import("@/pages/onboarding"));
const NotFound = lazy(() => import("@/pages/not-found"));

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
    },
  },
});

function PageLoader() {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-8 h-8 border-3 border-primary border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

function Router() {
  return (
    <div className="flex flex-col min-h-screen relative">
      <ScrollToTop />
      <Navbar />
      <main className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <Switch>
            <Route path="/" component={Home} />
            <Route path="/services" component={Services} />
            <Route path="/services/ai-personal-assistants" component={AIAssistants} />
            <Route path="/services/lead-gen-outreach" component={LeadGenOutreach} />
            <Route path="/services/ai-call-centers" component={AICallCenters} />
            <Route path="/services/social-media-automation" component={SocialMediaAutomation} />
            <Route path="/services/ai-copywriting" component={AICopywriting} />
            <Route path="/services/ai-agent-team" component={AIAgentTeam} />
            <Route path="/services/geo" component={GEO} />

            <Route path="/services/:slug" component={ServiceDetail} />
            <Route path="/enterprise" component={Enterprise} />
            <Route path="/how-it-works" component={HowItWorks} />
            <Route path="/pricing" component={Pricing} />
            <Route path="/about" component={About} />
            <Route path="/past-projects" component={PastProjects} />
            <Route path="/success-stories" component={SuccessStories} />
            <Route path="/contact" component={Contact} />
            <Route path="/privacy-policy" component={PrivacyPolicy} />
            <Route path="/onboarding" component={Onboarding} />
            <Route component={NotFound} />
          </Switch>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;

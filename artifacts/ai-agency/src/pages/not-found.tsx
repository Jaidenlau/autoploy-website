import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { AlertCircle } from "lucide-react";

export default function NotFound() {
  return (
    <PageTransition>
      <div className="min-h-screen flex items-center justify-center pt-20 pb-10">
        <div className="max-w-md w-full px-4 text-center">
          <FadeIn>
            <div className="w-20 h-20 rounded-full bg-red-500/10 flex items-center justify-center mx-auto mb-8 border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
              <AlertCircle className="w-10 h-10 text-red-500" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">404 - Not Found</h1>
            <p className="text-gray-400 mb-8">
              The page you are looking for doesn't exist or has been moved.
            </p>
            <Link 
              href="/" 
              className="inline-flex items-center justify-center px-8 py-3 rounded-full bg-primary text-white font-medium hover:bg-primary/90 transition-colors"
            >
              Return Home
            </Link>
          </FadeIn>
        </div>
      </div>
    </PageTransition>
  );
}

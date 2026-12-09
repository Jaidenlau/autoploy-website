import { Star } from "lucide-react";
import { FadeIn } from "@/components/ui/PageTransition";
import { trustpilotReviews, TRUSTPILOT_URL } from "@/lib/data";

function TrustpilotLogo() {
  return (
    <a href={TRUSTPILOT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:opacity-80 transition-opacity">
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none">
        <path d="M12 2l2.09 6.26h6.58l-5.33 3.87 2.04 6.27L12 14.53 6.62 18.4l2.04-6.27L3.33 8.26h6.58L12 2z" fill="#00b67a" />
      </svg>
      <span className="text-2xl font-bold text-gray-900 tracking-tight">Trustpilot</span>
    </a>
  );
}

function TrustpilotStars({ rating }: { rating: number }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;
  return (
    <div className="inline-flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <div key={i} className={`w-7 h-7 flex items-center justify-center rounded-sm ${i < fullStars ? 'bg-[#00b67a]' : i === fullStars && hasHalf ? 'bg-[#73cf11]' : 'bg-gray-200'}`}>
          <Star className="w-4 h-4 fill-white text-white" />
        </div>
      ))}
    </div>
  );
}

function ReviewStars({ count }: { count: number }) {
  return (
    <div className="inline-flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <div key={i} className={`w-5 h-5 flex items-center justify-center rounded-[2px] ${i < count ? 'bg-[#00b67a]' : 'bg-gray-200'}`}>
          <Star className="w-3 h-3 fill-white text-white" />
        </div>
      ))}
    </div>
  );
}

function ReviewCard({ r }: { r: typeof trustpilotReviews[0] }) {
  return (
    <div className="bg-white border border-gray-100 rounded-2xl p-6 flex flex-col shadow-sm">
      <div className="flex items-center gap-3 mb-4">
        {r.image ? (
          <img src={r.image} alt={r.name} className="w-10 h-10 rounded-full object-cover shrink-0" />
        ) : (
          <div className={`w-10 h-10 rounded-full ${r.color} flex items-center justify-center text-xs font-bold shrink-0`}>{r.initials}</div>
        )}
        <div className="min-w-0">
          <div className="text-sm font-semibold truncate text-gray-900">{r.name}</div>
          <div className="text-xs text-gray-400">{r.location}</div>
        </div>
      </div>
      <ReviewStars count={r.stars} />
      <p className="text-sm font-semibold mt-3 mb-2 text-gray-900">{r.title}</p>
      <p className="text-sm leading-relaxed flex-grow text-gray-500">{r.body}</p>
      <p className="text-xs text-gray-400 mt-4">{r.date}</p>
    </div>
  );
}

function ReviewHeader() {
  return (
    <div className="mb-10 text-center">
      <div className="mb-5">
        <TrustpilotLogo />
      </div>
      <div className="flex items-center justify-center gap-3 mb-3">
        <TrustpilotStars rating={4.5} />
        <span className="text-lg font-bold text-gray-900">4.5</span>
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">Rated 4.5 on Trustpilot</h2>
      <p className="text-sm text-gray-400">See what our verified clients have to say</p>
    </div>
  );
}

function ReviewFooter() {
  return (
    <div className="text-center mt-8">
      <a
        href={TRUSTPILOT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 text-sm font-medium text-[#00b67a] hover:underline"
      >
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
          <path d="M12 2l2.09 6.26h6.58l-5.33 3.87 2.04 6.27L12 14.53 6.62 18.4l2.04-6.27L3.33 8.26h6.58L12 2z" fill="#00b67a" />
        </svg>
        View all reviews on Trustpilot
      </a>
    </div>
  );
}

export function TrustpilotReviews({ count = 3 }: { count?: number }) {
  return (
    <FadeIn>
      <ReviewHeader />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {trustpilotReviews.slice(0, count).map((r, i) => (
          <ReviewCard key={i} r={r} />
        ))}
      </div>
      <ReviewFooter />
    </FadeIn>
  );
}

export function TrustpilotReviewsFull() {
  return (
    <FadeIn>
      <ReviewHeader />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {trustpilotReviews.slice(0, 6).map((r, i) => (
          <ReviewCard key={i} r={r} />
        ))}
      </div>
      <ReviewFooter />
    </FadeIn>
  );
}

export function TrustpilotReviewsRow() {
  return (
    <FadeIn>
      <ReviewHeader />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {trustpilotReviews.slice(0, 4).map((r, i) => (
          <ReviewCard key={i} r={r} />
        ))}
      </div>
      <ReviewFooter />
    </FadeIn>
  );
}

export function TrustpilotBadge() {
  return (
    <div className="flex items-center justify-center gap-2 mt-4">
      <div className="inline-flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <div key={i} className={`w-5 h-5 flex items-center justify-center rounded-sm ${i < 4 ? "bg-[#00b67a]" : "bg-[#73cf11]"}`}>
            <Star className="w-3 h-3 fill-white text-white" />
          </div>
        ))}
      </div>
      <span className="text-sm text-gray-500">4.5 on</span>
      <a href={TRUSTPILOT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:opacity-80 transition-opacity">
        <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none">
          <path d="M12 2l2.09 6.26h6.58l-5.33 3.87 2.04 6.27L12 14.53 6.62 18.4l2.04-6.27L3.33 8.26h6.58L12 2z" fill="#00b67a" />
        </svg>
        <span className="text-sm font-bold text-gray-900">Trustpilot</span>
      </a>
    </div>
  );
}

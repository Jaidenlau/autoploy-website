import avatarTommy from "@assets/Screenshot_2026-07-21_at_9.42.02_PM_1784641328202.png";
import avatarChris from "@assets/Screenshot_2026-07-21_at_9.46.42_PM_1784641719740.png";
import avatarAndy from "@assets/Screenshot_2026-07-21_at_9.46.36_PM_1784641728991.png";
import avatarMarcella from "@assets/Screenshot_2026-07-21_at_9.49.27_PM_1784641770103.png";
import avatarBenjamin from "@assets/Screenshot_2026-07-21_at_9.53.00_PM_1784641984307.png";

const reviews = [
  {
    name: "Tommy Reid",
    initials: "TR",
    avatarColor: "bg-blue-600",
    avatar: avatarTommy,
    date: "Jun 2026",
    platform: "google" as const,
    text: "Autoploy exceeded my expectations from start to finish. Their team truly understands how to build high-end AI infrastructure and autonomous systems tailored specifically to your business goals. Professional, innovative, and incredibly easy to work with.",
  },
  {
    name: "Tommy Reid",
    initials: "TR",
    avatarColor: "bg-blue-600",
    avatar: avatarBenjamin,
    date: "Jul 2026",
    platform: "google" as const,
    label: "Second Review",
    text: "AutoPloy helps those in need of AI lead BOTS for whatever task they like, lead gen for marketing efforts and more.",
  },
  {
    name: "Marcella Yip",
    initials: "MY",
    avatarColor: "bg-pink-500",
    avatar: avatarMarcella,
    date: "Jul 2026",
    platform: "google" as const,
    text: "Good service for AI infrastructure!",
  },
  {
    name: "Beng Rui Han",
    initials: "BH",
    avatarColor: "bg-indigo-600",
    date: "Jul 2026",
    platform: "google" as const,
    text: "Autoploy helped us a lot with our systems. We are a small banking firm in Shenzhen and before everything was quite messy, but now most workflows are automated and we have a big knowledge base. The AI setup they built in around 1 months is very useful and will help us for long time. I would recommend them if you want to improve your operations.",
  },
  {
    name: "Dave Homes",
    initials: "DH",
    avatarColor: "bg-emerald-500",
    date: "Jun 4, 2026",
    platform: "trustpilot" as const,
    text: "The business owner was very helpful throughout the process, and was very honest and provided me with helpful insights into other aspects on top of his services.",
  },
  {
    name: "Andy Watkins, JD",
    initials: "AW",
    avatarColor: "bg-slate-600",
    avatar: avatarAndy,
    date: "Mar 8, 2026",
    platform: "trustpilot" as const,
    text: "Easy to book and get the work done. Will use them again!",
  },
  {
    name: "Chris Mateo",
    initials: "CM",
    avatarColor: "bg-violet-600",
    avatar: avatarChris,
    date: "Feb 28, 2026",
    platform: "trustpilot" as const,
    text: "Great service and support — they got me set up and running in 2 days!",
  },
  {
    name: "Darach Gannon",
    initials: "DG",
    avatarColor: "bg-amber-500",
    date: "Feb 26, 2026",
    platform: "trustpilot" as const,
    text: "I had set up Openclaw myself but hit some problems with memory. The lads talked me through a total reset and reinstall. Working great now. They also helped with connecting to email and setting up scheduled tasks.",
  },
  {
    name: "Dan Shepard",
    initials: "DS",
    avatarColor: "bg-red-500",
    date: "Jul 24, 2026",
    platform: "trustpilot" as const,
    text: "Ty and his team at Autoploy are wizards when it comes to setting up AI for legitimate systems, use cases, and business needs. I've been impressed to say the least and have seen firsthand their ability to work and communicate well & quickly, traits you would want to find in any partner. Their domain expertise in leveraging AI and deploying effective systems across B2B and B2C environments is second to none.",
  },
];

function StarRow({ size = "sm" }: { size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-6 h-6" : "w-4 h-4";
  return (
    <div className="flex gap-0.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} viewBox="0 0 24 24" className={`${cls} fill-[#FBBC04]`}>
          <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
        </svg>
      ))}
    </div>
  );
}

function GoogleG({ size = "sm" }: { size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-5 h-5" : "w-4 h-4";
  return (
    <svg viewBox="0 0 24 24" className={cls} xmlns="http://www.w3.org/2000/svg">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC04"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  );
}

function TrustpilotStar({ size = "sm" }: { size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-5 h-5" : "w-4 h-4";
  return (
    <svg viewBox="0 0 24 24" className={`${cls} fill-[#00b67a]`}>
      <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
    </svg>
  );
}

function ReviewCard({ review }: { review: typeof reviews[0] }) {
  return (
    <div className="w-72 shrink-0 bg-white rounded-2xl border border-gray-200 shadow-sm p-5 mx-3">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2.5">
          {"avatar" in review && review.avatar ? (
            <img src={review.avatar} alt={review.name} className="w-9 h-9 rounded-full object-cover shrink-0" />
          ) : (
            <div className={`w-9 h-9 rounded-full ${review.avatarColor} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
              {review.initials}
            </div>
          )}
          <div>
            <p className="text-sm font-semibold text-gray-900 leading-tight">{review.name}</p>
            <p className="text-[11px] text-gray-400">{review.date}</p>
          </div>
        </div>
        {review.platform === "google" ? <GoogleG /> : <TrustpilotStar />}
      </div>
      <div className="flex items-center gap-3 mt-0">
        <StarRow />
        {"label" in review && review.label && (
          <span className="text-[10px] font-semibold uppercase tracking-wide text-orange-500 bg-orange-50 border border-orange-200 rounded-full px-2.5 py-0.5 whitespace-nowrap">
            {review.label}
          </span>
        )}
      </div>
      <p className="text-xs text-gray-500 leading-relaxed mt-2.5 line-clamp-4">{review.text}</p>
    </div>
  );
}

export function GoogleReviewsInline() {
  const doubled = [...reviews, ...reviews];
  return (
    <div className="relative mt-10 overflow-hidden">
      <div className="flex animate-marquee" style={{ width: "max-content" }}>
        {doubled.map((r, i) => (
          <ReviewCard key={i} review={r} />
        ))}
      </div>
      <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent z-10" />
    </div>
  );
}

export function GoogleRatingsHeader() {
  return (
    <div className="flex items-center justify-center gap-8 flex-wrap">
          {/* Google */}
          <a
            href="https://www.google.com/search?q=Autoploy&stick=H4sIAAAAAAAA_-NgU1I1qDAzTUo2T0tKSjNOtTBITkmyMqhItUg1Tk2ytExNTjK3TDVJW8TK4Vhakl-Qk18JAGW0qC80AAAA&hl=en&mat=Cd5qIMPjP--5ElcBa0lj_7f6xThoX64mMdVCyTsWw2c4dfetC2KvqFNROUNE_kMT6rwiCaw-8f2KRIVRjw-GTDlcGASTfGpak2Ypk5WeZsMWei_ymHQzVUoQhS4aNJ3HeIk&authuser=0#lrd=0x65bc7fbbf3e80cdb:0xe8e3eb99ecb79e4f,1,,,,"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 hover:opacity-80 transition-opacity"
          >
            <div className="flex items-center gap-2">
              <GoogleG size="md" />
              <span className="text-sm font-semibold text-gray-700">Google Reviews</span>
            </div>
            <div className="flex gap-0.5">
              {[1,2,3,4,5].map(i => (
                <svg key={i} viewBox="0 0 24 24" className="w-5 h-5 fill-[#FBBC04]">
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                </svg>
              ))}
            </div>
            <span className="text-lg font-extrabold text-gray-900">5.0</span>
          </a>

          <div className="w-px h-16 bg-gray-200 hidden sm:block" />

          {/* Trustpilot */}
          <a
            href="https://www.trustpilot.com/review/needhelpwithopenclaw.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center gap-1.5 hover:opacity-80 transition-opacity"
          >
            <div className="flex items-center gap-2">
              <TrustpilotStar size="md" />
              <span className="text-sm font-semibold text-gray-700">Trustpilot</span>
            </div>
            <div className="flex gap-0.5">
              {[1,2,3,4].map(i => (
                <div key={i} className="w-5 h-5 bg-[#00b67a] flex items-center justify-center">
                  <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white">
                    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                  </svg>
                </div>
              ))}
              <div className="w-5 h-5 relative overflow-hidden">
                <div className="absolute inset-0 bg-[#dcdce6]" />
                <div className="absolute inset-0 bg-[#00b67a]" style={{ clipPath: "inset(0 50% 0 0)" }} />
                <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-white absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
                </svg>
              </div>
            </div>
            <span className="text-lg font-extrabold text-gray-900">4.5</span>
          </a>
        </div>
  );
}

export function GoogleReviewsMarquee() {
  const doubled = [...reviews, ...reviews];

  return (
    <section className="py-14 md:py-20 bg-white border-t border-gray-100 overflow-hidden">
      {/* Header — both platforms with individual ratings */}
      <div className="max-w-3xl mx-auto px-4 text-center mb-10">
        <GoogleRatingsHeader />
        <p className="text-sm text-gray-400 mt-4">Verified reviews across Google and Trustpilot</p>
      </div>

      {/* Marquee */}
      <div className="relative">
        <div className="flex animate-marquee" style={{ width: "max-content" }}>
          {doubled.map((r, i) => (
            <ReviewCard key={i} review={r} />
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-white to-transparent z-10" />
      </div>
    </section>
  );
}

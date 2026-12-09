import { FadeIn } from "@/components/ui/PageTransition";
import { SEO } from "@/components/SEO";
import { GoogleReviewsMarquee } from "@/components/GoogleReviews";
import calendarImg from "@assets/Screenshot_2026-06-28_at_9.46.52_PM_1782654486997.png";

const WHATSAPP_URL =
  "https://wa.me/85228105510?text=I%20will%20be%20there%20for%20my%20consultation";

const WaIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
  </svg>
);

export default function Onboarding() {
  return (
    <>
      <SEO
        title="You're Booked | Autoploy"
        description="Your AI strategy call is confirmed. Complete these steps before we meet."
      />

      <div className="min-h-screen bg-white">
        {/* Hero */}
        <section className="pt-32 pb-14 px-4 text-center bg-white">
          <div className="max-w-2xl mx-auto">
            <FadeIn>
              <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-4 leading-tight">
                You are almost there..
              </h1>
              <p className="text-gray-500 text-xl">
                Ahead of our call, please complete these 2 steps immediately:
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Steps */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-2xl mx-auto space-y-8">

            {/* Step 1 */}
            <FadeIn delay={0.1}>
              <div className="bg-white border-2 border-gray-100 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-7 border-b border-gray-100">
                  <div className="flex items-center gap-4 mb-2">
                    <span className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-base shrink-0">
                      1
                    </span>
                    <h2 className="text-2xl font-bold text-gray-900">
                      Accept the Google Calendar Invite
                    </h2>
                  </div>
                  <p className="text-gray-500 text-base ml-14">
                    Check your email and click "Yes" to accept the Google Calendar invite that was sent to you for our upcoming call.
                  </p>
                </div>
                <div className="p-7">
                  <img
                    src={calendarImg}
                    alt="Google Calendar invite example"
                    className="w-full rounded-xl border border-gray-100"
                  />
                </div>
              </div>
            </FadeIn>

            {/* Step 2 */}
            <FadeIn delay={0.2}>
              <div className="bg-white border-2 border-gray-100 rounded-2xl p-7 shadow-sm">
                <div className="flex items-center gap-4 mb-2">
                  <span className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white font-bold text-base shrink-0">
                    2
                  </span>
                  <h2 className="text-2xl font-bold text-gray-900">
                    Send Us a Message on WhatsApp
                  </h2>
                </div>
                <p className="text-gray-500 text-base ml-14 mb-7">
                  Shoot us a quick message so we know you're confirmed and ready for the call.
                </p>
                <div className="ml-14">
                  <div className="bg-gray-50 border border-gray-200 rounded-xl p-5 mb-5 flex items-center gap-3">
                    <WaIcon className="w-6 h-6 text-[#25D366] shrink-0" />
                    <p className="text-gray-800 text-base font-semibold">
                      "I will be there for my consultation"
                    </p>
                  </div>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20bc5a] text-white font-bold px-7 py-4 rounded-xl transition-colors text-base shadow-lg shadow-green-200"
                  >
                    <WaIcon className="w-5 h-5" />
                    Message Us on WhatsApp
                  </a>
                </div>
              </div>
            </FadeIn>

          </div>
        </section>

        {/* Testimonials */}
        <section className="pt-10 pb-4 px-4 text-center bg-white">
          <FadeIn delay={0.3}>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-2">
              Check Out Our Actual Results
            </h2>
            <p className="text-gray-500 text-lg">Real reviews from real clients</p>
          </FadeIn>
        </section>
        <GoogleReviewsMarquee />

      </div>
    </>
  );
}

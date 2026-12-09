import { Link } from "wouter";
import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { SEO } from "@/components/SEO";

const heading = "text-xl font-semibold text-gray-900 mb-3";
const paragraph = "text-gray-600 leading-relaxed";

export default function PrivacyPolicy() {
  return (
    <PageTransition>
      <SEO
        title="Privacy Policy | Autoploy"
        description="Learn how Autoploy handles information you share with us, website usage data, cookies, and third-party booking and chat services."
      />
      <div className="min-h-screen bg-white pt-32 pb-24 md:pt-40 md:pb-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <p className="text-sm font-semibold uppercase tracking-widest text-primary mb-3">Legal</p>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
            <p className="text-sm text-gray-500 mb-10">Last updated: September 27, 2026</p>
            <p className={`${paragraph} mb-12`}>
              This policy explains how Autoploy handles personal information when you visit our website,
              contact us, book a call, or use the third-party features available on the site.
            </p>
          </FadeIn>

          <div className="space-y-10">
            <FadeIn>
              <section aria-labelledby="information">
                <h2 id="information" className={heading}>Information we receive</h2>
                <p className={paragraph}>
                  If you email, call, message us on WhatsApp, or book a meeting, we may receive the contact
                  details and information you choose to provide, such as your name, email address, phone number,
                  company, scheduling details, and project requirements. Our website and service providers may
                  also process technical information such as your IP address, browser, device, pages visited,
                  and interactions with the site.
                </p>
                <p className={`${paragraph} mt-3`}>
                  The contact form on this site currently validates entries in your browser but does not send
                  them to Autoploy. To make sure your inquiry reaches us, please email{" "}
                  <a className="text-primary hover:underline" href="mailto:tychen@autoploy.us">
                    tychen@autoploy.us
                  </a>{" "}
                  or book a call.
                </p>
              </section>
            </FadeIn>

            <FadeIn>
              <section aria-labelledby="use">
                <h2 id="use" className={heading}>How we use information</h2>
                <p className={paragraph}>
                  We use information to respond to inquiries, arrange meetings, discuss and deliver our
                  services, operate and protect the website, and understand how people use it. We may also
                  use website interaction data to assess the performance of our advertising. You can change
                  your browser settings to control cookies or contact us about communications you no longer
                  want to receive.
                </p>
              </section>
            </FadeIn>

            <FadeIn>
              <section aria-labelledby="cookies">
                <h2 id="cookies" className={heading}>Cookies and similar technologies</h2>
                <p className={paragraph}>
                  The site uses Google Ads tagging, which may use cookies or similar technologies to measure
                  visits and advertising performance. The Calendly booking embed on the homepage
                  may set its own cookies or collect information when it loads. We store your language
                  preference in your browser&apos;s local storage so the site can remember your choice.
                  You can manage or block cookies in your browser, though some features may not work as expected.
                </p>
              </section>
            </FadeIn>

            <FadeIn>
              <section aria-labelledby="sharing">
                <h2 id="sharing" className={heading}>Third parties and sharing</h2>
                <p className={paragraph}>
                  We use website hosting and services including Google Ads and Calendly
                  for scheduling. If you choose to contact us through WhatsApp or follow an external link,
                  that provider handles information under its own privacy policy. These providers may process
                  data in countries outside your own. We may also disclose information when required by law
                  or to protect the security of our services. Review the relevant provider&apos;s privacy policy
                  for details about its practices and available controls.
                </p>
              </section>
            </FadeIn>

            <FadeIn>
              <section aria-labelledby="retention">
                <h2 id="retention" className={heading}>Retention and security</h2>
                <p className={paragraph}>
                  We keep information received through our business communications for as long as reasonably
                  needed to respond, provide services, maintain records, or meet legal obligations. Third-party
                  providers set their own retention periods. We take reasonable steps to protect information,
                  but no online transmission or storage method can be guaranteed completely secure.
                </p>
              </section>
            </FadeIn>

            <FadeIn>
              <section aria-labelledby="choices">
                <h2 id="choices" className={heading}>Your choices and rights</h2>
                <p className={paragraph}>
                  Depending on where you live, you may have rights to request access to or correction or
                  deletion of your personal information, or to object to certain uses. You can also clear
                  your stored language preference through your browser and control cookies through your
                  browser settings. To make a privacy request about information held by Autoploy, email us
                  at the address below. For data held by a third-party service, you may also need to contact
                  that provider directly.
                </p>
              </section>
            </FadeIn>

            <FadeIn>
              <section aria-labelledby="children">
                <h2 id="children" className={heading}>Children</h2>
                <p className={paragraph}>
                  Our services are intended for business inquiries and are not designed for children. If you
                  believe a child has provided us with personal information, please contact us so we can
                  review the request.
                </p>
              </section>
            </FadeIn>

            <FadeIn>
              <section aria-labelledby="changes">
                <h2 id="changes" className={heading}>Changes to this policy</h2>
                <p className={paragraph}>
                  We may update this policy when our website or data practices change. The latest version
                  will appear here with an updated date.
                </p>
              </section>
            </FadeIn>

            <FadeIn>
              <section aria-labelledby="contact-privacy">
                <h2 id="contact-privacy" className={heading}>Contact us</h2>
                <p className={paragraph}>
                  For privacy questions or requests, contact Autoploy at{" "}
                  <a className="text-primary hover:underline" href="mailto:tychen@autoploy.us">
                    tychen@autoploy.us
                  </a>
                  . Our postal address is 801–802 Stag Building, 148–150 Queens Road Central, Hong Kong.
                </p>
              </section>
            </FadeIn>
          </div>

          <Link href="/" className="inline-block mt-14 text-sm font-semibold text-primary hover:underline">
            ← Back to home
          </Link>
        </div>
      </div>
    </PageTransition>
  );
}
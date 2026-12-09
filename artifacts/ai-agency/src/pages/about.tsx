import { PageTransition, FadeIn } from "@/components/ui/PageTransition";
import { Instagram, Linkedin, Youtube } from "lucide-react";
import { SEO } from "@/components/SEO";
import { useTranslation } from "react-i18next";

const BASE = import.meta.env.BASE_URL;

type TeamMember = { name: string; role: string; image: string; bio: string; links: { icon: string; href: string; label: string }[] };

function TeamCard({ person, delay }: { person: TeamMember; delay: number }) {
  return (
    <FadeIn delay={delay}>
      <div className="rounded-2xl border border-gray-200 bg-white shadow-sm flex flex-col items-center text-center px-6 pt-8 pb-6 h-full">
        <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-orange-100 mb-4 shrink-0">
          <img src={person.image} alt={person.name} className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500" />
        </div>
        <div className="text-base font-bold text-gray-900 mb-0.5">{person.name}</div>
        <div className="text-xs text-primary font-semibold mb-3 leading-tight">{person.role}</div>
        <p className="text-xs text-gray-400 leading-relaxed mb-4 flex-1">{person.bio}</p>
        <div className="flex items-center justify-center gap-1.5 flex-wrap">
          {person.links.map((link) => (
            <a key={link.icon} href={link.href} target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-gray-200 text-[11px] font-medium text-gray-500 hover:border-primary hover:text-primary transition-colors">
              {link.icon === "linkedin" && <Linkedin className="w-3 h-3" />}
              {link.icon === "youtube" && <Youtube className="w-3 h-3" />}
              {link.icon === "instagram" && <Instagram className="w-3 h-3" />}
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </FadeIn>
  );
}

const cofounders = [
  {
    name: "Ty Chen",
    role: "Co-Founder & CEO",
    image: `${BASE}ty-chen.png`,
    bio: "17-year-old entrepreneur obsessed with AI who has built hundreds of AI automation workflows.",
    links: [
      { icon: "linkedin", href: "https://www.linkedin.com/in/ty-chen-826183346/", label: "LinkedIn" },
      { icon: "youtube", href: "https://www.youtube.com/@tychenautoploy", label: "YouTube" },
      { icon: "instagram", href: "https://www.instagram.com/tychenautoploy/", label: "Instagram" },
    ],
  },
  {
    name: "Jaiden Lau",
    role: "Co-Founder",
    image: `${BASE}team-jaiden-v3.jpg`,
    bio: "Entrepreneur who has built multiple AI apps and SaaS products in the last four years.",
    links: [
      { icon: "linkedin", href: "https://www.linkedin.com/in/jaiden-lau-372546227/", label: "LinkedIn" },
    ],
  },
];

const team = [
  {
    name: "Karan Patel",
    role: "Senior Developer — Software Engineer at JP Morgan",
    image: "/team/karan-patel.jpeg",
    bio: "Senior developer at Autoploy and Software Engineer at JP Morgan, bringing enterprise-grade engineering rigour to every AI system we ship.",
    links: [
      { icon: "linkedin", href: "https://www.linkedin.com/in/karan7301/", label: "LinkedIn" },
    ],
  },
  {
    name: "Amiri Mouhab",
    role: "Senior Developer",
    image: "/team/amiri-mouhab.jpeg",
    bio: "Senior developer at Autoploy, designing and shipping robust AI systems and automation pipelines for clients across industries.",
    links: [
      { icon: "linkedin", href: "https://www.linkedin.com/in/amiri-mouhab-085641141/", label: "LinkedIn" },
    ],
  },
  {
    name: "Jakub Němec",
    role: "Project Manager / Lead of Client Relations",
    image: "/jakub-nemec.jpg",
    bio: "Leads client relations and project management at Autoploy, ensuring every engagement runs smoothly from kickoff to delivery.",
    links: [
      { icon: "linkedin", href: "https://www.linkedin.com/in/jakub-n%C4%9Bmec-201288217/", label: "LinkedIn" },
    ],
  },
  {
    name: "Nouman Ejaz",
    role: "Senior Developer",
    image: "/nouman-ejaz.png",
    bio: "Senior developer at Autoploy, building and shipping production-ready AI systems.",
    links: [
      { icon: "linkedin", href: "https://www.linkedin.com/in/nouman-ejaz-09172218b/", label: "LinkedIn" },
    ],
  },
  {
    name: "Idan Lau",
    role: "Senior Developer",
    image: "/idan-lau.jpg",
    bio: "Senior developer on Autoploy's engineering team, building and delivering production-ready AI systems.",
    links: [
      { icon: "linkedin", href: "https://www.linkedin.com/in/idan-lau-19bb671ba/", label: "LinkedIn" },
    ],
  },
];

const socials = [
  {
    icon: Linkedin,
    name: "LinkedIn",
    handle: "Autoploy",
    href: "https://linkedin.com/company/autoploy",
  },
];

export default function About() {
  const { t } = useTranslation();

  return (
    <PageTransition>
      <SEO title="About Autoploy | AI Automation Agency" description="We build AI teams that handle your calls, leads, emails, and operations 24/7. Learn about our team and approach." />
      <div className="min-h-screen">
        <section className="bg-white pt-32 pb-16 md:pt-40 md:pb-24">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <FadeIn>
              <p className="text-primary font-medium text-sm mb-3 uppercase tracking-wider">{t("about.label")}</p>
              <h1 className="text-3xl md:text-5xl font-bold text-gray-900 mb-6">
                {t("about.title")}
              </h1>
              <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
                {t("about.subtitle")}
              </p>
            </FadeIn>
          </div>
        </section>

        {/* Meet the Team, dark section */}
        <section className="bg-white py-20 md:py-28 border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 text-center mb-4 tracking-tight">
                {t("about.leadership")}
              </h2>
              <p className="text-gray-500 text-center mb-2 text-lg">{t("about.leadershipSub")}</p>
              <p className="text-primary text-center text-sm font-semibold uppercase tracking-widest mb-14">Founded in late 2025</p>
            </FadeIn>

            {/* Co-founders — 2 cols on all screens */}
            <div className="grid grid-cols-2 gap-5 max-w-xl mx-auto mb-5">
              {cofounders.map((person, i) => (
                <FadeIn key={person.name} delay={i * 0.07}>
                  <div className="rounded-2xl border border-gray-200 bg-white shadow-sm flex flex-col items-center text-center px-6 pt-8 pb-6 h-full">
                    <div className="w-24 h-24 rounded-full overflow-hidden ring-4 ring-orange-100 mb-4 shrink-0">
                      <img
                        src={person.image}
                        alt={person.name}
                        className="w-full h-full object-cover object-top grayscale hover:grayscale-0 transition-all duration-500"
                      />
                    </div>
                    <div className="text-base font-bold text-gray-900 mb-0.5">{person.name}</div>
                    <div className="text-xs text-primary font-semibold mb-3 leading-tight">{person.role}</div>
                    <p className="text-xs text-gray-400 leading-relaxed mb-4 flex-1">{person.bio}</p>
                    <div className="flex items-center justify-center gap-1.5 flex-wrap">
                      {person.links.map((link) => (
                        <a
                          key={link.icon}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full border border-gray-200 text-[11px] font-medium text-gray-500 hover:border-primary hover:text-primary transition-colors"
                        >
                          {link.icon === "linkedin" && <Linkedin className="w-3 h-3" />}
                          {link.icon === "youtube" && <Youtube className="w-3 h-3" />}
                          {link.icon === "instagram" && <Instagram className="w-3 h-3" />}
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>

            {/* Team — top 3 */}
            <div className="grid grid-cols-2 md:grid-cols-3 gap-5 max-w-3xl mx-auto">
              {team.slice(0, 3).map((person, i) => (
                <TeamCard key={person.name} person={person} delay={i * 0.07} />
              ))}
            </div>
            {/* Bottom 2 — centered */}
            {team.length > 3 && (
              <div className="flex justify-center gap-5 flex-wrap mt-5">
                {team.slice(3).map((person, i) => (
                  <div key={person.name} className="w-full max-w-[220px]">
                    <TeamCard person={person} delay={(i + 3) * 0.07} />
                  </div>
                ))}
              </div>
            )}
          </div>
        </section>

        <section className="pb-24 md:pb-32">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="pt-16" />

            <FadeIn>
              <div className="card-elevated p-8 md:p-12 mb-16">
                <div className="space-y-6 text-base text-gray-500 leading-relaxed">
                  <p>{t("about.storyP1")}</p>
                  <p>{t("about.storyP2")}</p>
                  <p className="text-gray-900 font-medium text-lg">{t("about.storyP3")}</p>
                </div>
              </div>
            </FadeIn>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
              <FadeIn delay={0.05}>
                <div className="card-elevated p-8 h-full">
                  <p className="text-gray-900 font-semibold text-xs uppercase tracking-wider mb-4">{t("about.missionLabel")}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{t("about.missionText")}</p>
                </div>
              </FadeIn>
              <FadeIn delay={0.1}>
                <div className="card-elevated p-8 h-full">
                  <p className="text-gray-900 font-semibold text-xs uppercase tracking-wider mb-4">{t("about.visionLabel")}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{t("about.visionText")}</p>
                </div>
              </FadeIn>
              <FadeIn delay={0.15}>
                <div className="card-elevated p-8 h-full">
                  <p className="text-gray-900 font-semibold text-xs uppercase tracking-wider mb-4">{t("about.approachLabel")}</p>
                  <p className="text-gray-600 text-sm leading-relaxed">{t("about.approachText")}</p>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.1}>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Follow us on LinkedIn</h2>
              <p className="text-gray-500 mb-8">Stay updated with our latest projects and announcements.</p>
              <div className="grid grid-cols-1 md:grid-cols-1 gap-5 mb-16 max-w-xs">
                {socials.map((s, i) => {
                  const Icon = s.icon;
                  return (
                    <a
                      key={i}
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="card-elevated p-7 flex items-center gap-4 hover:border-primary/40 transition-colors group"
                    >
                      <div className="w-11 h-11 rounded-xl bg-gray-100 flex items-center justify-center text-gray-700 group-hover:bg-primary/10 group-hover:text-primary transition-colors shrink-0">
                        {Icon ? (
                          <Icon className="w-5 h-5" />
                        ) : (
                          <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-gray-900">{s.name}</div>
                        <div className="text-sm text-gray-500">{s.handle}</div>
                      </div>
                    </a>
                  );
                })}
              </div>
            </FadeIn>

          </div>
        </section>
      </div>
    </PageTransition>
  );
}

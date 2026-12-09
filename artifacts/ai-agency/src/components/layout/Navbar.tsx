import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, CalendarDays, GraduationCap } from "lucide-react";
import { services } from "@/lib/data";
import { useTranslation } from "react-i18next";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";

export function Navbar() {
  const [location] = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const half = Math.ceil(services.length / 2);
  const leftCol = services.slice(0, half);
  const rightCol = services.slice(half);

  return (
    <>
      <header
        className={`fixed inset-x-0 z-50 transition-all duration-300 top-0 ${isScrolled ? "py-2" : "py-3"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className={`flex items-center justify-between px-4 md:px-5 py-2.5 rounded-full transition-all duration-300 ${
            isScrolled
              ? "bg-white/90 backdrop-blur-xl border border-gray-200 shadow-lg shadow-black/5"
              : "bg-white/70 backdrop-blur-md border border-gray-100"
          }`}>
            <Link href="/" className="flex items-center gap-1 group shrink-0">
              <img src={`${import.meta.env.BASE_URL}logo.png`} alt="Autoploy" className="h-14 w-auto" />
              <span className="text-xl font-bold text-gray-900 tracking-tight">Autoploy</span>
            </Link>

            <nav className="hidden md:flex items-center gap-4 relative">

              <div
                className="static py-2"
                onMouseEnter={() => setServicesDropdownOpen(true)}
                onMouseLeave={() => setServicesDropdownOpen(false)}
                onFocus={() => setServicesDropdownOpen(true)}
                onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setServicesDropdownOpen(false); }}
              >
                <Link href="/services" aria-expanded={servicesDropdownOpen} aria-haspopup="true" className={`flex items-center gap-1 text-[13px] font-medium transition-colors hover:text-primary ${location === '/services' || location.startsWith('/services/') ? 'text-primary' : 'text-gray-500'}`}>
                  {t("nav.services")} <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${servicesDropdownOpen ? 'rotate-180' : ''}`} />
                </Link>

                <AnimatePresence>
                  {servicesDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 8 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 pt-3"
                    >
                      <div className="bg-white border border-gray-200 rounded-2xl shadow-xl shadow-black/8 w-[720px] max-w-[calc(100vw-2rem)]">
                        <div className="grid grid-cols-2 gap-0 p-3">
                          <div className="space-y-0.5">
                            {leftCol.map((svc) => {
                              const Icon = svc.icon;
                              return (
                                <Link key={svc.id} href={`/services/${svc.id}`} className="flex items-start gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors group">
                                  <div className="w-7 h-7 rounded-lg bg-primary/8 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary/12 transition-colors">
                                    <Icon className="w-3.5 h-3.5 text-primary" />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-gray-800 group-hover:text-primary transition-colors leading-tight">{t(`services.${svc.id}.title` as any)}</p>
                                    <p className="text-xs text-gray-400 mt-0.5 leading-snug line-clamp-1">{t(`services.${svc.id}.description` as any)}</p>
                                  </div>
                                </Link>
                              );
                            })}
                          </div>
                          <div className="space-y-0.5 border-l border-gray-100 pl-1">
                            {rightCol.map((svc) => {
                              const Icon = svc.icon;
                              return (
                                <Link key={svc.id} href={`/services/${svc.id}`} className="flex items-start gap-3 px-3 py-2 rounded-xl hover:bg-gray-50 transition-colors group">
                                  <div className="w-7 h-7 rounded-lg bg-primary/8 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-primary/12 transition-colors">
                                    <Icon className="w-3.5 h-3.5 text-primary" />
                                  </div>
                                  <div>
                                    <p className="text-sm font-medium text-gray-800 group-hover:text-primary transition-colors leading-tight">{t(`services.${svc.id}.title` as any)}</p>
                                    <p className="text-xs text-gray-400 mt-0.5 leading-snug line-clamp-1">{t(`services.${svc.id}.description` as any)}</p>
                                  </div>
                                </Link>
                              );
                            })}
                            {/* Skool Community — sits below Custom AI Solutions */}
                            <a
                              href="https://www.skool.com/the-ai-free-tools-community-5548/about"
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-start gap-3 px-3 py-2 rounded-xl hover:bg-green-50 transition-colors group"
                            >
                              <div className="w-7 h-7 rounded-lg bg-green-100 flex items-center justify-center shrink-0 mt-0.5 group-hover:bg-green-200 transition-colors">
                                <GraduationCap className="w-3.5 h-3.5 text-green-600" />
                              </div>
                              <div>
                                <p className="text-sm font-medium text-gray-800 group-hover:text-green-700 transition-colors leading-tight">Join our FREE Skool Community</p>
                                <p className="text-xs text-gray-400 mt-0.5 leading-snug line-clamp-1">Free resources, guides & playbooks, beginner to intermediate AI</p>
                              </div>
                            </a>
                          </div>
                        </div>
                        <div className="border-t border-gray-100 px-5 py-3 flex items-center justify-between bg-gray-50/50 rounded-b-2xl">
                          <Link href="/services" className="text-sm text-primary hover:text-primary/80 font-medium transition-colors">
                            {t("nav.viewAllServices")}
                          </Link>
                          <Link href="/enterprise" className="flex items-center gap-1.5 text-sm font-semibold text-gray-900 hover:text-primary transition-colors">
                            <span className="px-1.5 py-0.5 text-[10px] font-bold bg-primary text-white rounded uppercase tracking-wide">New</span>
                            {t("nav.enterprise")}
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <Link
                href="/services/geo"
                className={`inline-flex items-center gap-1 text-[13px] font-medium transition-colors whitespace-nowrap ${location === '/services/geo' ? 'text-gray-900' : 'text-gray-500 hover:text-primary'}`}
              >
                GEO
              </Link>

              <Link href="/pricing" className={`text-[13px] font-medium transition-colors hover:text-primary ${location === '/pricing' ? 'text-gray-900' : 'text-gray-500'}`}>
                {t("nav.pricing")}
              </Link>

              <Link href="/past-projects" className={`text-[13px] font-medium transition-colors hover:text-primary whitespace-nowrap ${location === '/past-projects' ? 'text-primary' : 'text-gray-500'}`}>
                {t("nav.seeOurWork")}
              </Link>

              <Link href="/about" className={`text-[13px] font-medium transition-colors hover:text-primary whitespace-nowrap ${location === '/about' ? 'text-gray-900' : 'text-gray-500'}`}>
                {t("nav.about")}
              </Link>

              <Link
                href="/enterprise"
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[13px] font-semibold transition-all border ${
                  location === '/enterprise'
                    ? 'bg-primary text-white border-primary shadow-md shadow-primary/30'
                    : 'bg-primary/8 text-primary border-primary/20 hover:bg-primary hover:text-white hover:border-primary hover:shadow-md hover:shadow-primary/30'
                }`}
              >
                {t("nav.enterprise")}
              </Link>

              <LanguageSwitcher />
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="/#book"
                className="hidden md:inline-flex h-11 items-center justify-center gap-2 rounded-full nav-cta px-6 text-sm font-medium text-white hover:opacity-90 transition-all shadow-lg shadow-gray-900/25"
              >
                <CalendarDays className="w-4 h-4" />
                {t("nav.messageWhatsApp")}
              </a>

              <button
                className="md:hidden p-1.5 text-gray-500 hover:text-gray-900"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden mx-4 mt-2 bg-white/95 backdrop-blur-xl border border-gray-100 rounded-2xl shadow-xl overflow-hidden"
            >
              <div className="px-5 py-5 flex flex-col gap-4 overflow-y-auto max-h-[80vh]">

                <div className="space-y-3 pl-3 border-l-2 border-primary/20">
                  <Link href="/services" className="text-sm font-medium text-gray-900 block">{t("nav.services")}</Link>
                  {services.map(svc => (
                    <Link key={svc.id} href={`/services/${svc.id}`} className="text-sm text-gray-400 block hover:text-primary transition-colors">
                      {t(`services.${svc.id}.title` as any)}
                    </Link>
                  ))}
                  <a
                    href="https://www.skool.com/the-ai-free-tools-community-5548/about"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm text-green-600 font-medium hover:text-green-700 transition-colors"
                  >
                    <GraduationCap className="w-3.5 h-3.5 shrink-0" />
                    Join our FREE Skool Community
                  </a>
                  <Link href="/enterprise" className="flex items-center gap-2 text-sm font-semibold text-gray-900 hover:text-primary transition-colors">
                    <span className="px-1.5 py-0.5 text-[10px] font-bold bg-primary text-white rounded uppercase tracking-wide">New</span>
                    {t("nav.enterprise")}
                  </Link>
                </div>

                <Link href="/services/geo" className="flex items-center gap-2 text-sm font-semibold text-primary">
                  <span className="px-1.5 py-0.5 text-[9px] font-bold bg-primary text-white rounded uppercase tracking-wide">New</span>
                  GEO — Get Recommended by AI
                </Link>

                <Link href="/pricing" className="text-sm font-medium text-gray-900">{t("nav.pricing")}</Link>

                <Link href="/past-projects" className="text-sm font-medium text-gray-900">{t("nav.seeOurWork")}</Link>

                <Link href="/about" className="text-sm font-medium text-gray-900">{t("nav.about")}</Link>

                <LanguageSwitcher className="text-sm" />

                <a
                  href="/#book"
                  className="mt-2 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full nav-cta text-base font-medium text-white hover:opacity-90 transition-all shadow-lg shadow-gray-900/25"
                >
                  <CalendarDays className="w-4 h-4" />
                  {t("nav.messageWhatsApp")}
                </a>

              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}

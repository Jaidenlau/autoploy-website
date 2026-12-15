import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { i18n } = useTranslation();
  const current = i18n.language?.startsWith("zh") ? "zh" : "en";
  const label = current === "en" ? "切换到中文" : "Switch to English";

  const toggle = () => {
    const next = current === "en" ? "zh" : "en";
    i18n.changeLanguage(next);
    localStorage.setItem("autoploy_lang", next);
  };

  return (
    <button
      onClick={toggle}
      aria-label={label}
      title={label}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white/80 text-gray-500 hover:text-primary hover:border-primary/40 transition-colors ${className}`}
    >
      <Globe className="w-[18px] h-[18px]" />
    </button>
  );
}

import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

export function LanguageSwitcher({ className = "" }: { className?: string }) {
  const { i18n } = useTranslation();
  const current = i18n.language?.startsWith("zh") ? "zh" : "en";

  const toggle = () => {
    const next = current === "en" ? "zh" : "en";
    i18n.changeLanguage(next);
    localStorage.setItem("autoploy_lang", next);
  };

  return (
    <button
      onClick={toggle}
      aria-label="Switch language"
      className={`inline-flex items-center gap-1.5 text-[13px] font-medium text-gray-500 hover:text-primary transition-colors ${className}`}
    >
      <Globe className="w-3.5 h-3.5" />
      <span>{current === "en" ? "中文" : "EN"}</span>
    </button>
  );
}

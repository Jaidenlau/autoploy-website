import { FaWhatsapp } from "react-icons/fa";
import { useTranslation } from "react-i18next";

const WHATSAPP_URL =
  "https://wa.me/85228105510?text=Hello%20I'd%20like%20to%20learn%20more%20about%20Autoploy.";

export function WhatsAppButton() {
  const { t } = useTranslation();
  const label = t("home.messageWhatsApp");

  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      title={label}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-black/20 transition-transform hover:scale-105 focus:outline-none focus-visible:ring-4 focus-visible:ring-[#25D366]/40"
    >
      <FaWhatsapp className="h-8 w-8" aria-hidden="true" />
    </a>
  );
}

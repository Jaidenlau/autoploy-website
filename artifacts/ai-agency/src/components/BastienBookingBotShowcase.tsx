import { Linkedin } from "lucide-react";

const BASE = import.meta.env.BASE_URL;

export function BastienBookingBotShowcase() {
  return (
    <section className="mb-28">
      <h2 className="text-3xl md:text-4xl font-semibold text-gray-900 mb-4 text-center">
        Custom OpenClaw Booking & Reservation Bot
      </h2>
      <p className="text-gray-500 text-center max-w-2xl mx-auto mb-4">
        A custom OpenClaw agent that finds and reserves bookings, then uses an authorized credit card to finalize purchases after receiving explicit approval.
      </p>
      <div className="flex justify-center mb-10">
        <a
          href="https://www.linkedin.com/in/bastienlecoz/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-primary transition-colors"
        >
          Built for Bastien Le Coz
          <Linkedin className="w-4 h-4" />
        </a>
      </div>
      <div className="max-w-2xl mx-auto rounded-2xl border border-gray-200 bg-white p-2 shadow-sm overflow-hidden">
        <img
          src={`${BASE}bastien-openclaw-booking-payment-bot.png`}
          alt="WhatsApp confirmation from a custom OpenClaw booking and payment bot"
          loading="lazy"
          className="w-full max-h-[720px] object-contain rounded-xl bg-gray-50"
        />
      </div>
    </section>
  );
}
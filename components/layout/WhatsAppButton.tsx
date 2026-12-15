import { MessageCircle } from "lucide-react";
import { whatsappLink } from "@/lib/data/site";

export function WhatsAppButton() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Mupha Interior Design on WhatsApp"
      className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] rounded-full right-4 z-40 flex h-14 items-center gap-2 bg-[#1f9d55] px-4 text-sm font-semibold text-white shadow-lg shadow-black/25 transition hover:bg-[#178246] sm:right-6 sm:px-5"
    >
      <MessageCircle size={22} aria-hidden />
      <span className="hidden sm:inline">WhatsApp us</span>
    </a>
  );
}

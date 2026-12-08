import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../utils/links';

export function FloatingWhatsApp() {
  const url = buildWhatsAppUrl(
    'Hello Pravi E-Seva Center, I would like to enquire about E-Sevai training courses.'
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with Pravi E-Seva Center"
      className="group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-emerald-500 to-green-600 px-4 py-3.5 text-sm font-bold text-white shadow-xl shadow-emerald-600/30 transition duration-300 hover:-translate-y-1 hover:shadow-2xl sm:bottom-6 sm:right-6"
    >
      <span className="relative flex h-6 w-6 items-center justify-center">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/50 opacity-75" />
        <MessageCircle className="relative h-6 w-6" />
      </span>
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}


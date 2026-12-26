import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingActions({ settings }) {
  const phone = settings?.phone || '+919876543210';
  const wa = settings?.whatsapp || '919876543210';

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3">
      <a
        href={`tel:${phone}`}
        title="Call Us"
        className="w-12 h-12 rounded-full bg-brand-indigo text-white flex items-center justify-center shadow-lg hover:scale-110 transition-transform md:hidden"
      >
        <Phone className="w-5 h-5" />
      </a>
      <a
        href={`https://wa.me/${wa}?text=Hello%20Sri%20Arunachala%20Tiles,%20I%20would%20like%20to%20enquire%20about%20tiles/granite.`}
        target="_blank"
        rel="noreferrer"
        title="Chat on WhatsApp"
        className="w-14 h-14 rounded-full bg-green-600 text-white flex items-center justify-center shadow-xl hover:bg-green-700 hover:scale-110 transition-all"
      >
        <MessageCircle className="w-7 h-7" />
      </a>
    </div>
  );
}

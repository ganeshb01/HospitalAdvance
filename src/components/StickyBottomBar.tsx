import { Phone, MessageSquare, Calendar } from "lucide-react";

interface StickyBottomBarProps {
  onBookClick: () => void;
}

export default function StickyBottomBar({ onBookClick }: StickyBottomBarProps) {
  const getWhatsAppLink = () => {
    const text = `Hello AuraCrest Elite Hospital, I am visiting your mobile website and would like to schedule a rapid consultation. Please contact me with available slots. Thank you!`;
    return `https://wa.me/13105550199?text=${encodeURIComponent(text)}`;
  };

  return (
    <div 
      id="sticky-mobile-dock"
      className="fixed bottom-6 left-4 right-4 md:hidden z-50 bg-white/90 backdrop-blur-md border border-slate-200 shadow-2xl px-3 py-2.5 rounded-2xl flex items-center justify-between gap-2 max-w-md mx-auto"
    >
      {/* Call Button */}
      <a
        id="dock-btn-call"
        href="tel:+13105550199"
        className="flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl bg-slate-50 border border-slate-100 text-slate-700 active:bg-slate-100 transition-colors"
      >
        <Phone className="w-4 h-4" />
        <span className="text-[9px] font-bold uppercase tracking-wider">Call Now</span>
      </a>

      {/* WhatsApp Button */}
      <a
        id="dock-btn-whatsapp"
        href={getWhatsAppLink()}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl bg-[#25D366] text-white active:bg-[#20ba56] transition-colors shadow-sm"
      >
        <MessageSquare className="w-4 h-4 fill-white text-white" />
        <span className="text-[9px] font-bold uppercase tracking-wider">WhatsApp</span>
      </a>

      {/* Book Button */}
      <button
        id="dock-btn-book"
        onClick={onBookClick}
        className="flex-1 flex flex-col items-center justify-center gap-0.5 py-1.5 rounded-xl bg-teal-600 text-white active:bg-teal-700 transition-colors shadow-lg shadow-teal-600/10"
      >
        <Calendar className="w-4 h-4 text-white" />
        <span className="text-[9px] font-bold uppercase tracking-wider">Book Visit</span>
      </button>
    </div>
  );
}

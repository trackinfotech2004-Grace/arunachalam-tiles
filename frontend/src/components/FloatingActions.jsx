import {MessageCircle} from 'lucide-react';

export default function FloatingActions({settings}){
 const phone=settings?.phone||'+91 94429 65656';
 const wa=(settings?.whatsapp||phone).replace(/[^0-9]/g,'');
 if(!wa) return null;
 return <a
  href={'https://wa.me/'+wa+'?text='+encodeURIComponent('Hello Sri Arunachala Tiles & Ceramics, I would like to know more about your products.')}
  target="_blank"
  rel="noopener noreferrer"
  title="Chat on WhatsApp"
  aria-label="Chat with Sri Arunachala Tiles & Ceramics on WhatsApp"
  className="whatsapp-fab fixed right-4 bottom-[calc(82px+env(safe-area-inset-bottom))] md:bottom-5 z-[70] w-14 h-14 rounded-full flex items-center justify-center text-white"
 ><MessageCircle className="w-7 h-7"/></a>;
}

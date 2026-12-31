import {Phone,MessageCircle} from 'lucide-react';
export default function FloatingActions({settings}){
 const phone=settings?.phone||'';const wa=(settings?.whatsapp||phone).replace(/[^0-9]/g,'');
 return <div className="hidden md:flex fixed bottom-5 right-5 z-50 flex-col gap-3">{phone&&<a href={'tel:'+phone} title="Call Us" className="glass-button glass-button-primary w-12 h-12 rounded-full flex items-center justify-center md:hidden"><Phone className="w-5 h-5"/></a>}{wa&&<a href={'https://wa.me/'+wa+'?text=Hello%20Sri%20Arunachala%20Tiles'} target="_blank" rel="noreferrer" title="Chat on WhatsApp" className="whatsapp-fab w-14 h-14 rounded-full flex items-center justify-center text-white"><MessageCircle className="w-7 h-7"/></a>}</div>;
}

import {NavLink,useLocation} from 'react-router-dom';
import {House,Wrench,BriefcaseBusiness,Images,ShoppingBag,Phone,MessageCircle} from 'lucide-react';
const items=[['Home','/',House],['Services','/services',Wrench],['Portfolio','/about',BriefcaseBusiness],['Gallery','/gallery',Images],['Products','/products',ShoppingBag]];
export default function MobileBottomNav({settings}){
 const {pathname}=useLocation();
 const phone=settings?.phone||'+91 94429 65656';
 const whatsapp=(settings?.whatsapp||phone).replace(/[^0-9]/g,'');
 const callNumber=phone.replace(/[^+0-9]/g,'');
 const message=encodeURIComponent('Hello Sri Arunachala Tiles & Ceramics, I would like to know more about your products and services.');
 return <nav aria-label="Mobile navigation" className="mobile-bottom-nav md:hidden">
  <div className="mobile-contact-actions">
   <a href={'tel:'+callNumber} className="mobile-contact-call"><Phone aria-hidden="true"/>Call</a>
   {whatsapp&&<a href={'https://wa.me/'+whatsapp+'?text='+message} target="_blank" rel="noopener noreferrer" className="mobile-contact-whatsapp"><MessageCircle aria-hidden="true"/>WhatsApp</a>}
  </div>
  <div className="mobile-bottom-nav-inner">{items.map(([label,to,Icon])=><NavLink key={label} to={to} end={to==='/'} className={({isActive})=>'mobile-bottom-nav-item'+(isActive?' active':'')}><Icon size={23} strokeWidth={2.1}/><span>{label}</span></NavLink>)}</div>
 </nav>;
}

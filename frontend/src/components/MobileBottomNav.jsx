import {NavLink,useLocation} from 'react-router-dom';
import {House,Wrench,BriefcaseBusiness,Images,ShoppingBag} from 'lucide-react';
const items=[['Home','/',House],['Services','/services',Wrench],['Portfolio','/about',BriefcaseBusiness],['Gallery','/gallery',Images],['Products','/products',ShoppingBag]];
export default function MobileBottomNav(){const {pathname}=useLocation();return <nav aria-label="Mobile navigation" className="mobile-bottom-nav md:hidden"><div className="mobile-bottom-nav-inner">{items.map(([label,to,Icon])=><NavLink key={label} to={to} end={to==='/'} className={({isActive})=>'mobile-bottom-nav-item'+(isActive?' active':'')}><Icon size={23} strokeWidth={2.1}/><span>{label}</span></NavLink>)}</div></nav>}

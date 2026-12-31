import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowUpRight, Calculator, Images, Wrench, Building2, Phone, Layers3 } from 'lucide-react';
import Logo from './Logo';
import {ExpandingProductSearch,QuickActionPopover} from './InteractionKit';
import { PRODUCT_CATEGORIES } from '../productCategories';

const discoverLinks = [
  { label: 'About the showroom', detail: 'Our company and founder', to: '/about', icon: Building2 },
  { label: 'Services', detail: 'Support for your project', to: '/services', icon: Wrench },
  { label: 'Project gallery', detail: 'Ideas and completed spaces', to: '/gallery', icon: Images },
];
const planningLinks = [
  { label: 'Tile quantity calculator', detail: 'Estimate area and tile quantity', to: '/calculator', icon: Calculator },
  { label: '3D product previews', detail: 'Explore the 3D view on product pages', to: '/products', icon: Layers3 },
  { label: 'Contact the showroom', detail: 'Ask a question or get directions', to: '/contact', icon: Phone },
];

const categoryLabel = value => ({'Kitchen wall':'Kitchen Wall','Pooja wall':'Pooja Wall','Bathroom wall':'Bathroom Wall','Bathroom floor':'Bathroom Floor','Portigo wall':'Portico Wall','Portigo floor':'Portico Floor','Picture tiles':'Picture Tiles','Water closets':'Water Closets','Wash basins':'Wash Basins','Steel doors':'Steel Doors','PVC door':'PVC Doors','All ceramic things':'All Ceramic Products','Sanitary and fittings':'Sanitary & Fittings','Flushing and Drainage':'Flushing & Drainage'}[value] || value);

function MenuLink({ to, children, onClick, className = '' }) {
  return <Link to={to} onClick={onClick} className={className}>{children}</Link>;
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [desktopMenu, setDesktopMenu] = useState('');
  const [mobileGroup, setMobileGroup] = useState('collections');
  const headerRef = useRef(null);
  const { pathname } = useLocation();

  useEffect(() => { setOpen(false); setDesktopMenu(''); }, [pathname]);
  useEffect(() => { const onKey = e => { if (e.key === 'Escape') closeAll(); }; const onOutside = e => { if (headerRef.current && !headerRef.current.contains(e.target)) closeAll(); }; const onOther = e => { if (e.detail !== 'desktop') setDesktopMenu(''); }; document.addEventListener('keydown', onKey); document.addEventListener('pointerdown', onOutside); document.addEventListener('site-header-popover-open', onOther); return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onOutside); document.removeEventListener('site-header-popover-open', onOther); }; }, []);
  if (pathname.startsWith('/admin')) return null;

  const toggleDesktop = (name) => { document.dispatchEvent(new CustomEvent('site-header-popover-open', {detail:'desktop'})); setDesktopMenu(current => current === name ? '' : name); };
  const closeAll = () => { setOpen(false); setDesktopMenu(''); };

  return (
    <header ref={headerRef} className="site-header sticky top-0 z-50 bg-white/85 backdrop-blur-xl border-b border-slate-200/70 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[68px] md:h-[76px] flex items-center justify-between gap-4">
        <MenuLink to="/" onClick={closeAll} className="shrink-0" aria-label="Sri Arunachala Tiles & Ceramics home"><Logo className="h-10 md:h-11" /></MenuLink>

        <nav aria-label="Main navigation" className="hidden xl:flex items-center gap-1"><ExpandingProductSearch className="desktop-product-search mr-2"/><QuickActionPopover className="mr-1"/>
          <MenuLink to="/" className={'nav-link ' + (pathname === '/' ? 'active' : '')}>Home</MenuLink>

          <div className="relative">
            <button type="button" aria-expanded={desktopMenu === 'collections'} onClick={() => toggleDesktop('collections')} className={'nav-menu-trigger inline-flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm font-semibold ' + (pathname.startsWith('/products') ? 'active' : '')}>Collections <ChevronDown size={15} /></button>
            {desktopMenu === 'collections' && <div className="absolute left-1/2 top-full z-[80] mt-3 w-[min(760px,calc(100vw-32px))] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_24px_70px_rgba(15,23,42,.22)]">
              <div className="mb-4 flex items-center justify-between gap-3"><div><p className="text-[11px] font-bold uppercase tracking-[.18em] text-brand-indigo">Explore the catalogue</p><h2 className="mt-1 text-lg font-bold text-brand-slate">Find the right collection</h2></div><MenuLink to="/products" onClick={closeAll} className="inline-flex items-center gap-1 text-xs font-bold text-brand-indigo">All products <ArrowUpRight size={14}/></MenuLink></div>
              <div className="grid grid-cols-3 gap-2">{PRODUCT_CATEGORIES.map(category => <MenuLink key={category} to={'/products/category/' + encodeURIComponent(category)} onClick={closeAll} className="rounded-xl border border-slate-100 bg-slate-50/80 px-3 py-3 text-sm font-medium leading-snug text-slate-700 transition-colors hover:border-indigo-100 hover:bg-indigo-50 hover:text-brand-indigo">{categoryLabel(category)}</MenuLink>)}</div>
            </div>}
          </div>

          <div className="relative">
            <button type="button" aria-expanded={desktopMenu === 'discover'} onClick={() => toggleDesktop('discover')} className="nav-menu-trigger inline-flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-slate outline-none hover:text-brand-indigo">Discover <ChevronDown size={15}/></button>
            {desktopMenu === 'discover' && <div className="absolute left-0 top-full z-[80] mt-3 w-80 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_24px_70px_rgba(15,23,42,.2)]">{discoverLinks.map(({label,detail,to,icon:Icon})=><MenuLink key={to} to={to} onClick={closeAll} className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-indigo-50"><span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-brand-indigo"><Icon size={19}/></span><span><span className="block text-sm font-bold text-brand-slate">{label}</span><span className="block text-xs text-slate-500">{detail}</span></span></MenuLink>)}</div>}
          </div>

          <div className="relative">
            <button type="button" aria-expanded={desktopMenu === 'planning'} onClick={() => toggleDesktop('planning')} className="nav-menu-trigger inline-flex items-center gap-1 rounded-xl px-3 py-2.5 text-sm font-semibold text-brand-slate outline-none hover:text-brand-indigo">Plan your space <ChevronDown size={15}/></button>
            {desktopMenu === 'planning' && <div className="absolute left-0 top-full z-[80] mt-3 w-80 rounded-2xl border border-slate-200 bg-white p-2 shadow-[0_24px_70px_rgba(15,23,42,.2)]">{planningLinks.map(({label,detail,to,icon:Icon})=><MenuLink key={label} to={to} onClick={closeAll} className="flex items-center gap-3 rounded-xl p-3 hover:bg-indigo-50"><span className="grid h-10 w-10 place-items-center rounded-xl bg-indigo-50 text-brand-indigo"><Icon size={19}/></span><span><span className="block text-sm font-bold text-brand-slate">{label}</span><span className="block text-xs text-slate-500">{detail}</span></span></MenuLink>)}</div>}
          </div>
          <MenuLink to="/contact" className="nav-link">Contact</MenuLink>
          <MenuLink to="/quote" className="glass-button glass-button-primary ml-2 px-5 py-2.5 text-sm font-semibold">Get Quote</MenuLink>
        </nav>

        <button type="button" aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} aria-expanded={open} onClick={() => setOpen(value => !value)} className="xl:hidden glass-button icon-button-44 h-11 w-11 shrink-0 rounded-full p-0 text-brand-slate">{open ? <X className="h-5 w-5"/> : <Menu className="h-5 w-5"/>}</button>
      </div>

      {open && <div className="mobile-menu-panel xl:hidden max-h-[calc(100svh-68px)] overflow-y-auto border-t border-slate-200 bg-white/98 px-4 pb-6 pt-3 shadow-xl backdrop-blur-xl"><div className="flex min-w-0 items-center justify-between gap-3 px-1 pb-3"><ExpandingProductSearch className="mobile-product-search flex-1"/><QuickActionPopover/></div>
        <MenuLink to="/" onClick={closeAll} className="flex min-h-12 items-center rounded-xl px-3 py-3 text-sm font-bold text-brand-slate hover:bg-indigo-50">Home</MenuLink>
        <section className="border-b border-slate-100 py-1">
          <button type="button" aria-expanded={mobileGroup === 'collections'} onClick={() => setMobileGroup(v => v === 'collections' ? '' : 'collections')} className="flex min-h-12 w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-bold text-brand-slate">Product collections <ChevronDown size={17} className={mobileGroup === 'collections' ? 'rotate-180 transition-transform' : 'transition-transform'}/></button>
          {mobileGroup === 'collections' && <div className="mobile-category-links grid grid-cols-2 gap-2 pb-3">{PRODUCT_CATEGORIES.map(category => <MenuLink key={category} to={'/products/category/' + encodeURIComponent(category)} onClick={closeAll} className="flex min-h-11 items-center rounded-lg bg-slate-50 px-3 py-2.5 text-xs font-medium text-slate-700 hover:bg-indigo-50 hover:text-brand-indigo">{categoryLabel(category)}</MenuLink>)}<MenuLink to="/products" onClick={closeAll} className="col-span-2 rounded-lg bg-indigo-50 px-3 py-2.5 text-xs font-bold text-brand-indigo">View complete catalogue <ArrowUpRight size={13} className="inline"/></MenuLink></div>}
        </section>
        <section className="border-b border-slate-100 py-1">
          <button type="button" aria-expanded={mobileGroup === 'discover'} onClick={() => setMobileGroup(v => v === 'discover' ? '' : 'discover')} className="flex min-h-12 w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-bold text-brand-slate">Discover <ChevronDown size={17} className={mobileGroup === 'discover' ? 'rotate-180 transition-transform' : 'transition-transform'}/></button>
          {mobileGroup === 'discover' && <div className="space-y-1 pb-3">{discoverLinks.map(({label,detail,to})=><MenuLink key={to} to={to} onClick={closeAll} className="block rounded-xl bg-slate-50 px-3 py-2.5"><span className="block text-sm font-semibold text-slate-800">{label}</span><span className="text-xs text-slate-500">{detail}</span></MenuLink>)}</div>}
        </section>
        <section className="border-b border-slate-100 py-1">
          <button type="button" aria-expanded={mobileGroup === 'planning'} onClick={() => setMobileGroup(v => v === 'planning' ? '' : 'planning')} className="flex w-full items-center justify-between px-3 py-3 text-sm font-bold text-brand-slate">Plan your space <ChevronDown size={17} className={mobileGroup === 'planning' ? 'rotate-180 transition-transform' : 'transition-transform'}/></button>
          {mobileGroup === 'planning' && <div className="space-y-1 pb-3">{planningLinks.map(({label,detail,to})=><MenuLink key={label} to={to} onClick={closeAll} className="block rounded-xl bg-slate-50 px-3 py-2.5"><span className="block text-sm font-semibold text-slate-800">{label}</span><span className="text-xs text-slate-500">{detail}</span></MenuLink>)}</div>}
        </section>
        <MenuLink to="/contact" onClick={closeAll} className="flex min-h-12 items-center rounded-xl px-3 py-3 text-sm font-bold text-brand-slate">Contact & showroom</MenuLink>
        <MenuLink to="/quote" onClick={closeAll} className="glass-button glass-button-primary mt-3 flex min-h-12 w-full rounded-2xl py-3 text-sm font-bold">Request a Quote</MenuLink>
      </div>}
    </header>
  );
}

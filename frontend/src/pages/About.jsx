import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Compass, HeartHandshake, Layers3, MapPin, ShieldCheck, Target } from 'lucide-react';
import { fetchApi } from '../api';

const approach = [
  { icon: Layers3, title: 'A wide choice of surfaces', text: 'Explore floor and wall tiles, ceramic products, sanitaryware, doors and finishing essentials across our catalogue.' },
  { icon: ShieldCheck, title: 'Details that help you decide', text: 'Compare available sizes, finishes, colours, brands, usage details and product availability before you choose.' },
  { icon: HeartHandshake, title: 'Helpful project guidance', text: 'Get support while narrowing down options for a home, renovation or larger project.' },
];

export default function About() {
  const [settings, setSettings] = useState({});
  useEffect(() => { let active = true; fetchApi('/settings').then(data => { if (active) setSettings(data || {}); }).catch(() => {}); return () => { active = false; }; }, []);

  const hasFounder = Boolean(settings.founder_name || settings.founder_bio || settings.founder_image_url);
  return (
    <div className="animate-fade-up">
      <section id="overview" className="bg-gradient-to-br from-slate-50 via-white to-indigo-50/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-8 px-4 py-10 sm:px-6 md:py-16 lg:grid-cols-[1.05fr_.95fr] lg:gap-14 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-indigo">About Sri Arunachala</p>
            <h1 className="mt-3 text-3xl font-extrabold leading-tight tracking-tight text-brand-slate sm:text-4xl md:text-5xl">{settings.about_title || 'Crafting Beautiful Spaces Across Tamil Nadu'}</h1>
            <p className="mt-5 max-w-2xl whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">{settings.about_description || 'Sri Arunachala Tiles & Ceramics brings together the strength of natural South Indian granite and the elegance of modern ceramic and vitrified tiles. From homeowners building their dream kitchen to contractors executing commercial projects, we provide honest guidance, reliable stock, and timely delivery.'}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link to="/products" className="glass-button glass-button-primary px-5 py-3 text-sm font-semibold">Explore collections <ArrowRight size={16}/></Link>
              <Link to="/contact" className="glass-button px-5 py-3 text-sm font-semibold text-brand-slate"><MapPin size={16}/> Visit our showroom</Link>
            </div>
            <div className="mt-9 grid grid-cols-3 gap-2 sm:gap-4">
              {[[ '12+', 'Years experience' ], [ '500+', 'Designs in stock' ], [ '1500+', 'Happy clients' ]].map(([value,label]) => <div key={label} className="rounded-xl border border-white bg-white/75 p-3 text-center shadow-sm sm:p-4"><p className="text-xl font-extrabold text-brand-indigo sm:text-2xl">{value}</p><p className="mt-1 text-[10px] leading-tight text-slate-500 sm:text-xs">{label}</p></div>)}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-indigo-200/50 to-amber-100/60 blur-2xl"/>
            <div className="relative overflow-hidden rounded-3xl border border-white bg-white p-2 shadow-xl">
              <img src={settings.founder_image_url || 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1000&q=80'} alt={settings.founder_image_url ? (settings.founder_name || 'Founder of Sri Arunachala Tiles & Ceramics') : 'Interior featuring premium tiles'} width="1000" height="750" className="max-h-[520px] min-h-[280px] w-full rounded-2xl object-cover sm:min-h-[360px]" fetchPriority="high" decoding="async"/>
              {settings.founder_name && <div className="absolute bottom-5 left-5 right-5 rounded-xl border border-white/40 bg-white/90 p-4 shadow-lg backdrop-blur-lg"><p className="text-[10px] font-bold uppercase tracking-[.18em] text-brand-indigo">Founder</p><p className="mt-1 text-lg font-bold text-brand-slate">{settings.founder_name}</p>{settings.founder_title && <p className="text-xs text-slate-500">{settings.founder_title}</p>}</div>}
            </div>
          </div>
        </div>
      </section>

      <nav aria-label="About page sections" className="sticky top-[68px] z-30 border-b border-slate-200 bg-white/90 backdrop-blur-xl md:top-[76px]">
        <div className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 text-xs font-semibold sm:px-6 md:justify-center md:gap-4">
          {[['overview','Overview'],['story','Our approach'],['purpose','Mission & vision'],...(hasFounder ? [['founder','Founder']] : []),['quality','Quality & choice'],['visit','Visit showroom']].map(([id,label]) => <a key={id} href={'#'+id} className="shrink-0 rounded-full px-3 py-2 text-slate-600 transition hover:bg-indigo-50 hover:text-brand-indigo">{label}</a>)}
        </div>
      </nav>

      <section id="story" className="mx-auto max-w-7xl scroll-mt-32 px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="mx-auto mb-9 max-w-2xl text-center"><p className="text-xs font-bold uppercase tracking-[.2em] text-brand-indigo">The Sri Arunachala experience</p><h2 className="mt-2 text-2xl font-extrabold text-brand-slate sm:text-3xl">A simpler way to choose for your space</h2><p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">From first inspiration to the final selection, explore products and get the information you need to make a confident choice.</p></div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">{approach.map(({icon:Icon,title,text}) => <article key={title} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"><span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-50 text-brand-indigo"><Icon size={21}/></span><h3 className="mt-4 text-lg font-bold text-brand-slate">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-600">{text}</p></article>)}</div>
      </section>

      <section id="purpose" className="scroll-mt-32 border-y border-slate-100 bg-white py-14 md:py-18">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto mb-8 max-w-2xl text-center"><p className="text-xs font-bold uppercase tracking-[.2em] text-brand-indigo">What guides us</p><h2 className="mt-2 text-2xl font-extrabold text-brand-slate sm:text-3xl">Our mission &amp; vision</h2><p className="mt-3 text-sm leading-6 text-slate-500 sm:text-base">A clear purpose behind every product choice and every customer conversation.</p></div>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8"><span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-100 text-brand-indigo"><Target size={22}/></span><h3 className="mt-4 text-xl font-bold text-brand-slate">Our mission</h3><p className="mt-2 text-sm leading-7 text-slate-600">To make choosing tiles, ceramics and related products easier through a considered range, clear product information and helpful guidance for every project.</p></article>
            <article className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8"><span className="grid h-11 w-11 place-items-center rounded-xl bg-amber-100 text-amber-700"><Compass size={22}/></span><h3 className="mt-4 text-xl font-bold text-brand-slate">Our vision</h3><p className="mt-2 text-sm leading-7 text-slate-600">To be a dependable destination where homeowners, professionals and project teams can discover suitable surfaces and make confident decisions for the spaces they create.</p></article>
          </div>
        </div>
      </section>

      {hasFounder && <section id="founder" className="scroll-mt-32 bg-slate-50 py-14 md:py-18"><div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 sm:px-6 md:grid-cols-[.75fr_1.25fr] lg:px-8">
        {settings.founder_image_url && <img src={settings.founder_image_url} alt={settings.founder_name || 'Founder'} className="mx-auto aspect-square w-full max-w-[320px] rounded-3xl object-cover shadow-lg" width="640" height="640" loading="lazy" decoding="async"/>}
        <div><p className="text-xs font-bold uppercase tracking-[.2em] text-brand-indigo">Leadership</p><h2 className="mt-2 text-2xl font-extrabold text-brand-slate sm:text-3xl">Meet our founder</h2>{settings.founder_name && <h3 className="mt-4 text-xl font-bold text-brand-slate">{settings.founder_name}</h3>}{settings.founder_title && <p className="mt-1 text-sm font-medium text-brand-indigo">{settings.founder_title}</p>}{settings.founder_bio && <p className="mt-4 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base">{settings.founder_bio}</p>}</div>
      </div></section>}

      <section id="quality" className="scroll-mt-32 mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 lg:px-8">
        <div className="grid grid-cols-1 gap-8 rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-50/80 via-white to-amber-50/60 p-6 sm:p-9 md:grid-cols-[1fr_auto] md:items-center md:p-12">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-brand-indigo">Explore with confidence</p><h2 className="mt-2 text-2xl font-extrabold text-brand-slate sm:text-3xl">The details make the difference</h2><p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">Compare product sizes, thickness, finish, colour, brand and intended usage. Open a product to see its photographs, specifications, availability and interactive 3D preview, where provided.</p></div>
          <Link to="/products" className="glass-button glass-button-primary justify-self-start px-5 py-3 text-sm font-semibold">Browse products <ArrowRight size={16}/></Link>
        </div>
      </section>

      <section id="visit" className="scroll-mt-32 mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 rounded-3xl bg-brand-slate p-6 text-white shadow-xl sm:p-9 md:flex-row md:items-center md:justify-between md:p-11">
          <div><p className="text-xs font-bold uppercase tracking-[.2em] text-indigo-200">Come and explore</p><h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Let's find the right finish for your space.</h2><p className="mt-2 text-sm text-slate-300">Talk with our team or plan your showroom visit.</p></div>
          <div className="flex flex-col gap-3 sm:flex-row"><Link to="/contact" className="glass-button px-5 py-3 text-sm font-semibold"><MapPin size={16}/> Contact showroom</Link><Link to="/quote" className="glass-button glass-button-primary px-5 py-3 text-sm font-semibold">Request a quote <ArrowRight size={16}/></Link></div>
        </div>
      </section>
    </div>
  );
}

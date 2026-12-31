import {useEffect,useRef,useState} from 'react';
import {useNavigate} from 'react-router-dom';
import {Search,X,ChevronDown,ChevronLeft,ChevronRight,Download,Check,ChevronUp,ExternalLink} from 'lucide-react';
import {fetchApi} from '../api';

export function ExpandingProductSearch({className=''}) {
 const [open,setOpen]=useState(false),[query,setQuery]=useState(''),[results,setResults]=useState([]),[busy,setBusy]=useState(false);
 const input=useRef(null),root=useRef(null),navigate=useNavigate();
 useEffect(()=>{if(open)input.current?.focus();},[open]);
 useEffect(()=>{if(query.trim().length<2){setResults([]);return;}let live=true;const timer=setTimeout(()=>{setBusy(true);fetchApi('/products?search='+encodeURIComponent(query.trim())).then(rows=>{if(live)setResults((rows||[]).slice(0,5));}).catch(()=>{if(live)setResults([]);}).finally(()=>{if(live)setBusy(false);});},220);return()=>{live=false;clearTimeout(timer);};},[query]);
 const close=()=>{setOpen(false);setQuery('');setResults([]);};
 useEffect(()=>{const onKey=e=>{if(e.key==='Escape')close();};const onDown=e=>{if(root.current&&!root.current.contains(e.target))close();};document.addEventListener('keydown',onKey);document.addEventListener('pointerdown',onDown);return()=>{document.removeEventListener('keydown',onKey);document.removeEventListener('pointerdown',onDown);};},[]);
 const resultsPanel=open&&query.trim().length>=2;
 return <div ref={root} className={'product-search relative z-[90] min-w-0 '+className}>
  <button type="button" aria-label={open?'Close product search':'Open product search'} aria-expanded={open} onClick={()=>{if(open)close();else{document.dispatchEvent(new CustomEvent('site-header-popover-open',{detail:'search'}));setOpen(true);}}} className="product-search-toggle grid h-11 w-11 shrink-0 place-items-center rounded-full border border-slate-200 bg-white text-brand-slate shadow-sm hover:bg-indigo-50"><Search size={19}/></button>
  {open&&<div className="product-search-panel rounded-2xl border border-slate-200 bg-white p-3 shadow-[0_18px_55px_rgba(15,23,42,.2)]">
   <div className="flex h-11 items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3">
    <Search size={17} className="shrink-0 text-slate-400"/>
    <input ref={input} value={query} onChange={e=>setQuery(e.target.value)} onKeyDown={e=>{if(e.key==='Escape')close();if(e.key==='Enter'&&results[0]){navigate('/products/'+results[0].id);close();}}} placeholder="Search tiles and products..." className="product-search-input min-w-0 flex-1 bg-transparent text-sm text-slate-800 placeholder:text-slate-400"/>
    <button type="button" aria-label="Close search" onClick={close} className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-slate-500 hover:bg-slate-200"><X size={16}/></button>
   </div>
   {resultsPanel&&<div className="mt-2 max-h-72 overflow-y-auto">{busy?<p className="px-3 py-4 text-sm text-slate-500">Searching products…</p>:results.length?results.map(p=><button key={p.id} type="button" onClick={()=>{navigate('/products/'+p.id);close();}} className="flex w-full items-center gap-3 rounded-xl p-2 text-left hover:bg-slate-50"><img src={p.image_url} alt="" className="h-11 w-11 rounded-lg bg-slate-100 object-cover"/><span className="min-w-0 flex-1"><span className="block truncate text-sm font-semibold text-slate-800">{p.name}</span><span className="block truncate text-xs text-slate-500">{p.category} · {p.size||'View details'}</span></span><ExternalLink size={14} className="text-slate-400"/></button>):<p className="px-3 py-4 text-sm text-slate-500">No matching products found.</p>}</div>}
  </div>}
 </div>;
}

export function QuickActionPopover({className=''}) {
 const [open,setOpen]=useState(false),navigate=useNavigate(),root=useRef(null);
 useEffect(()=>{const onDown=e=>{if(root.current&&!root.current.contains(e.target))setOpen(false);};const onKey=e=>{if(e.key==='Escape')setOpen(false);};const onOther=e=>{if(e.detail!=='quick')setOpen(false);};document.addEventListener('pointerdown',onDown);document.addEventListener('keydown',onKey);document.addEventListener('site-header-popover-open',onOther);return()=>{document.removeEventListener('pointerdown',onDown);document.removeEventListener('keydown',onKey);document.removeEventListener('site-header-popover-open',onOther);};},[]);
 const actions=[['Browse collections','/products'],['Calculate tile quantity','/calculator'],['Request a quote','/quote'],['Contact showroom','/contact']];
 return <div ref={root} className={'relative z-[95] shrink-0 '+className}><button type="button" aria-expanded={open} onClick={()=>{document.dispatchEvent(new CustomEvent('site-header-popover-open',{detail:'quick'}));setOpen(v=>!v);}} className="glass-button h-10 min-w-[112px] shrink-0 whitespace-nowrap px-3 text-xs font-semibold text-brand-slate"><span>Quick links</span><ChevronDown size={14} className={'transition-transform '+(open?'rotate-180':'')}/></button>{open&&<div className="absolute right-0 top-[calc(100%+10px)] z-[70] w-60 rounded-2xl border border-slate-200 bg-white/95 p-2 shadow-2xl backdrop-blur-xl">{actions.map(([label,to])=><button type="button" key={to} onClick={()=>{setOpen(false);navigate(to);}} className="block w-full rounded-xl px-3 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-indigo-50 hover:text-brand-indigo">{label}</button>)}</div>}</div>;
}

export function SegmentedTabs({tabs,value,onChange,className=''}) {
 return <div role="tablist" className={'inline-flex max-w-full gap-1 overflow-x-auto rounded-full border border-slate-200 bg-slate-100/80 p-1 '+className}>{tabs.map(t=><button key={t.value} type="button" role="tab" aria-selected={value===t.value} onClick={()=>onChange(t.value)} className={'shrink-0 rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition '+(value===t.value?'bg-white text-brand-indigo shadow-sm':'text-slate-500 hover:text-slate-800')}>{t.label}</button>)}</div>;
}

export function ProgressDownloadButton({onDownload,label='Download Brochure',className=''}) {
 const [progress,setProgress]=useState(0),[done,setDone]=useState(false),timer=useRef(null);
 useEffect(()=>()=>clearInterval(timer.current),[]);
 const start=()=>{if(progress>0&&!done)return;onDownload?.();setProgress(1);setDone(false);const began=Date.now();clearInterval(timer.current);timer.current=setInterval(()=>{const next=Math.min(100,Math.round((Date.now()-began)/850*100));setProgress(next);if(next>=100){clearInterval(timer.current);setDone(true);setTimeout(()=>{setProgress(0);setDone(false);},1800);}},24);};
 return <button type="button" onClick={start} className={'relative isolate min-h-12 overflow-hidden '+className} aria-live="polite"><span className="absolute inset-y-0 left-0 -z-10 rounded-xl bg-indigo-400/25 transition-[width] duration-100" style={{width:progress+'%'}}/><span className="relative inline-flex items-center justify-center gap-2">{done?<><Check size={17}/> Brochure ready</>:<><Download size={17}/>{progress>0?'Preparing…':label}</>}</span></button>;
}

export function AccordionList({items,className=''}) {
 const [open,setOpen]=useState(-1);
 return <div className={className}>{items.map((item,i)=><section key={item.title} className="border-b border-slate-200 last:border-0"><h3><button type="button" aria-expanded={open===i} onClick={()=>setOpen(v=>v===i?-1:i)} className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm sm:text-base font-semibold text-brand-slate"><span>{item.title}</span>{open===i?<ChevronUp size={18} className="shrink-0 text-brand-indigo"/>:<ChevronDown size={18} className="shrink-0 text-brand-indigo"/>}</button></h3>{open===i&&<p className="pb-4 pr-7 text-sm leading-relaxed text-slate-600">{item.body}</p>}</section>)}</div>;
}

export function ShowcaseCarousel({slides=[],title='A little inspiration for your space'}) {
 const [active,setActive]=useState(0),[paused,setPaused]=useState(false),touch=useRef(null);
 useEffect(()=>{if(slides.length<2||paused)return;const id=setInterval(()=>setActive(v=>(v+1)%slides.length),5200);return()=>clearInterval(id);},[slides.length,paused]);
 useEffect(()=>{if(active>=slides.length)setActive(0);},[slides.length,active]);
 if(!slides.length)return null;
 const slide=slides[active],move=d=>setActive(v=>(v+d+slides.length)%slides.length);
 return <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-16 lg:px-8" aria-label="Featured inspiration">
  <div className="mb-6 text-center"><p className="text-[10px] font-bold uppercase tracking-[.22em] text-brand-indigo">Explore the collection</p><h2 className="mt-2 text-2xl font-bold tracking-tight text-brand-slate sm:text-3xl">{title}</h2><p className="mx-auto mt-2 max-w-xl text-sm text-slate-500">Discover finishes and ideas selected for beautiful everyday spaces.</p></div>
  <div className="relative overflow-hidden rounded-[1.6rem] border border-slate-200 bg-slate-950 shadow-xl" onMouseEnter={()=>setPaused(true)} onMouseLeave={()=>setPaused(false)} onFocusCapture={()=>setPaused(true)} onBlurCapture={()=>setPaused(false)} onTouchStart={e=>{touch.current=e.touches[0].clientX;}} onTouchEnd={e=>{if(touch.current==null)return;const delta=e.changedTouches[0].clientX-touch.current;if(Math.abs(delta)>45)move(delta<0?1:-1);touch.current=null;}}>
   <div className="relative aspect-[4/5] sm:aspect-[16/8] lg:aspect-[16/7]">{slides.map((item,i)=><div key={item.id||item.url||i} className={'absolute inset-0 transition-opacity duration-700 ease-out '+(i===active?'opacity-100':'pointer-events-none opacity-0')} aria-hidden={i!==active}><img src={item.url||item.image_url} alt={item.alt||item.title||'Tile and interior inspiration'} className="h-full w-full object-cover" loading={i===active?'eager':'lazy'} decoding="async"/><div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/35 to-slate-950/10"/><div className="absolute inset-x-0 bottom-0 top-0 flex items-end pb-12 pl-5 pr-16 sm:items-center sm:pb-0 sm:pl-10 md:pl-14"><div className="max-w-2xl"><p className="text-[10px] font-bold uppercase tracking-[.2em] text-white/75 sm:text-xs">Sri Arunachala · Curated collection</p><h3 className="mt-3 max-w-2xl font-serif text-3xl leading-[1.06] text-white sm:text-4xl md:text-5xl lg:text-6xl">{item.title||'Designed for everyday living'}</h3>{item.caption&&<p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:text-base">{item.caption}</p>}<a href={item.button_url||'/products'} className="glass-button glass-button-primary mt-6 px-5 py-3 text-sm font-semibold">{item.button_text||'Explore collections'} <ChevronRight size={17}/></a></div></div></div>)}
    {slides.length>1&&<div className="absolute right-4 top-1/2 hidden -translate-y-1/2 flex-col items-end gap-4 sm:flex md:right-8">{slides.map((item,i)=><button key={item.id||i} type="button" onClick={()=>setActive(i)} aria-label={'Show slide '+(i+1)} aria-current={i===active?'true':undefined} className={'flex items-center gap-2 text-[9px] font-bold uppercase tracking-[.16em] transition '+(i===active?'text-white':'text-white/45 hover:text-white')}><span>{item.rail||String(i+1).padStart(2,'0')}</span><span className={'h-px transition-all '+(i===active?'w-8 bg-white':'w-4 bg-white/50')}/></button>)}</div>}
   </div>
   {slides.length>1&&<div className="absolute bottom-4 right-4 flex items-center gap-2 sm:hidden">{slides.map((item,i)=><button key={item.id||i} type="button" aria-label={'Go to slide '+(i+1)} aria-current={i===active?'true':undefined} onClick={()=>setActive(i)} className={'carousel-dot unstyled '+(i===active?'is-active bg-white':'bg-white/55')}/>)}</div>}
   {slides.length>1&&<div className="absolute bottom-4 left-5 flex gap-2 sm:left-10">{[[ChevronLeft,-1,'Previous slide'],[ChevronRight,1,'Next slide']].map(([Icon,dir,label])=><button key={label} type="button" aria-label={label} onClick={()=>move(dir)} className="carousel-arrow border border-white/40 bg-slate-950/30 text-white backdrop-blur-md transition hover:bg-white/20"><Icon size={19}/></button>)}</div>}
  </div>
 </section>;
}

import { Hammer, Truck, Ruler, Layers, Sparkles, Building2 } from 'lucide-react';
import {AccordionList} from '../components/InteractionKit';

const services = [
  { icon: Layers, title: 'Granite & Tile Supply', desc: 'Direct wholesale and retail supply of natural granite, vitrified, porcelain, and ceramic tiles.' },
  { icon: Hammer, title: 'Kitchen Countertop Fabrication', desc: 'Precision cutting, sink cutouts, and custom edge profiling for modular kitchens.' },
  { icon: Sparkles, title: 'Cutting, Polishing & Finishing', desc: 'Chamfering, bullnose polishing, and matte/leathered surface treatments.' },
  { icon: Ruler, title: 'Site Measurement Visits', desc: 'On-site area measurements to calculate exact quantities and minimize wastage.' },
  { icon: Truck, title: 'Safe Doorstep Delivery', desc: 'Timely transport with protective packing across Tamil Nadu.' },
  { icon: Building2, title: 'Bulk & Contractor Supply', desc: 'Special pricing and scheduled delivery for builders, architects, and commercial projects.' },
];

export default function Services() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h1 className="text-3xl font-extrabold text-brand-slate">Our Services</h1>
        <p className="text-slate-500 mt-2">Complete end-to-end stone and tile solutions under one roof</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {services.map((s, i) => (
          <div key={i} className="bg-white p-7 rounded-2xl border border-slate-200 shadow-sm hover:border-brand-indigo hover:shadow-md transition">
            <s.icon className="w-9 h-9 text-brand-indigo mb-4" />
            <h3 className="text-xl font-bold text-brand-slate">{s.title}</h3>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed">{s.desc}</p>
          </div>
        ))}
      </div>
      <section className="mt-12 rounded-3xl border border-slate-200 bg-white/85 p-5 shadow-sm backdrop-blur-xl sm:p-8">
        <div className="mx-auto mb-4 max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-[.2em] text-brand-indigo">Helpful information</p>
          <h2 className="mt-2 text-2xl font-bold text-brand-slate sm:text-3xl">Frequently asked questions</h2>
          <p className="mt-2 text-sm text-slate-500">A few quick answers to help plan your tile and ceramic project.</p>
        </div>
        <AccordionList items={[
          {title:'Can I visit the showroom to compare tile designs?',body:'Yes. Visit Sri Arunachala Tiles & Ceramics in Pappireddipatti to explore available designs, finishes and sizes in person.'},
          {title:'Can you help me estimate how many tiles I need?',body:'Use the tile calculator on our website for an initial estimate. For a more accurate requirement, measure the room and allow for cutting and wastage.'},
          {title:'Can I check product availability before visiting?',body:'You can view the availability shown on each product page and contact the showroom on WhatsApp to confirm current stock.'},
          {title:'Do you provide guidance on choosing tile sizes and finishes?',body:'Our team can help you compare suitable sizes, finishes and usage options for your home or project.'}
        ]}/>
      </section>
    </div>
  );
}

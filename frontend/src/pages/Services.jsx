import { Hammer, Truck, Ruler, Layers, Sparkles, Building2 } from 'lucide-react';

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
    </div>
  );
}

import { useEffect, useState } from 'react';
import { fetchApi } from '../api';

export default function Gallery() {
  const [projects, setProjects] = useState([]);
  const [filter, setFilter] = useState('All');

  useEffect(() => {
    fetchApi('/gallery').then(setProjects).catch(() => {});
  }, []);

  const filtered = filter === 'All' ? projects : projects.filter(p => p.type === filter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up">
      <h1 className="text-3xl font-extrabold text-brand-slate">Project Gallery</h1>
      <p className="text-slate-500 mt-1 mb-6">Completed kitchens, flooring, bathrooms, and commercial spaces</p>

      <div className="flex flex-wrap gap-2 mb-8">
        {['All', 'Kitchen', 'Flooring', 'Residential', 'Commercial', 'Bathroom'].map(t => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
              filter === t ? 'bg-brand-indigo text-white' : 'bg-white border border-slate-200 text-brand-slate hover:border-brand-indigo'
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(item => (
          <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 group">
            <div className="h-60 overflow-hidden">
              <img src={item.image_url} alt={item.title} width="900" height="600" loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
            </div>
            <div className="p-5">
              <span className="text-xs font-bold text-brand-indigo uppercase">{item.type} • {item.location}</span>
              <h3 className="font-bold text-lg text-brand-slate mt-1">{item.title}</h3>
              <p className="text-sm text-slate-500 mt-2">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

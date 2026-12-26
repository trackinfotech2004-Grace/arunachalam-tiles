import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Truck, Shield, Wrench, Phone } from 'lucide-react';
import { fetchApi } from '../api';

export default function Home({ settings }) {
  const [featured, setFeatured] = useState([]);

  useEffect(() => {
    fetchApi('/products')
      .then(data => setFeatured(data.filter(p => p.is_featured).slice(0, 4)))
      .catch(() => {});
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-brand-slate text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80"
          alt="Luxury Granite Kitchen"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 animate-fade-up">
          <span className="inline-block bg-brand-indigo px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase mb-4">
            Trusted Since 2012 • Tamil Nadu
          </span>
          <h1 className="text-4xl md:text-6xl font-extrabold leading-tight max-w-3xl">
            {settings?.hero_title || 'Elevate Every Space With Timeless Stone & Tiles'}
          </h1>
          <p className="mt-5 text-lg text-slate-200 max-w-2xl">
            {settings?.hero_subtitle || 'Premium granite, vitrified tiles, ceramic wall tiles, and expert installation across Tamil Nadu.'}
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link to="/quote" className="bg-brand-indigo hover:bg-brand-indigoDark text-white font-semibold px-7 py-3.5 rounded-xl shadow-lg flex items-center gap-2 transition">
              Get a Free Quote <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/products" className="bg-white/10 hover:bg-white/20 backdrop-blur border border-white/30 text-white font-semibold px-7 py-3.5 rounded-xl transition">
              Browse Catalogue
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-brand-slate">Featured Categories</h2>
          <p className="text-slate-500 mt-2">Curated surfaces for homes, kitchens, bathrooms, and commercial spaces</p>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Granite', img: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80' },
            { title: 'Tiles', img: 'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?w=600&q=80' },
            { title: 'Marble', img: 'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=600&q=80' },
            { title: 'Quartz', img: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&q=80' },
          ].map(cat => (
            <Link key={cat.title} to={`/products?category=${cat.title}`} className="group relative rounded-2xl overflow-hidden shadow-md h-52">
              <img src={cat.img} alt={cat.title} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent flex items-end p-5">
                <span className="text-white text-xl font-bold">{cat.title}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="bg-brand-light py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-extrabold text-brand-slate">Popular Products</h2>
              <p className="text-slate-600 mt-1">Hand-picked bestsellers from our live catalogue</p>
            </div>
            <Link to="/products" className="text-brand-indigo font-semibold flex items-center gap-1 hover:underline">
              View All <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map(p => (
              <Link key={p.id} to={`/products/${p.id}`} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition group">
                <div className="h-48 overflow-hidden">
                  <img src={p.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80'} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                </div>
                <div className="p-4">
                  <span className="text-xs font-bold text-brand-indigo uppercase">{p.category}</span>
                  <h3 className="font-bold text-brand-slate mt-1">{p.name}</h3>
                  <p className="text-xs text-slate-500 mt-1">{p.size} • {p.finish}</p>
                  <p className="text-sm font-bold text-brand-slate mt-3">{p.price}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { icon: Shield, title: 'Premium Quality', desc: 'Grade-A granite slabs & branded vitrified tiles.' },
            { icon: CheckCircle2, title: 'Transparent Pricing', desc: 'Best wholesale & retail rates with no hidden charges.' },
            { icon: Truck, title: 'Fast Delivery', desc: 'Safe doorstep delivery across nearby districts.' },
            { icon: Wrench, title: 'Expert Fitting', desc: 'Precision cutting, polishing, and countertop installation.' },
          ].map((item, idx) => (
            <div key={idx} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:border-brand-indigo transition">
              <item.icon className="w-8 h-8 text-brand-indigo mb-3" />
              <h3 className="font-bold text-lg text-brand-slate">{item.title}</h3>
              <p className="text-sm text-slate-500 mt-2">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Contact Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-brand-indigo text-white rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold">Ready to Transform Your Space?</h2>
            <p className="text-indigo-100 mt-2">Call us or send your floor plan for an instant free estimate.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <a href={`tel:${settings?.phone || '+919876543210'}`} className="bg-white text-brand-indigo font-bold px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-indigo-50 transition">
              <Phone className="w-4 h-4" /> Call Showroom
            </a>
            <Link to="/quote" className="bg-brand-slate text-white font-bold px-6 py-3 rounded-xl hover:bg-black transition">
              Request Quote
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

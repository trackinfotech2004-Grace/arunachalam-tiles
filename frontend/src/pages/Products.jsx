import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { fetchApi } from '../api';

const categories = ['All', 'Granite', 'Tiles', 'Marble', 'Quartz', 'Adhesives'];

export default function Products() {
  const [searchParams] = useSearchParams();
  const [category, setCategory] = useState(searchParams.get('category') || 'All');
  const [search, setSearch] = useState('');
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const params = new URLSearchParams();
    if (category !== 'All') params.append('category', category);
    if (search) params.append('search', search);
    fetchApi(`/products?${params.toString()}`)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, [category, search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-slate">Products Catalogue</h1>
          <p className="text-slate-500 mt-1">Explore granite, vitrified tiles, ceramic wall tiles, and more</p>
        </div>
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-400" />
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:border-brand-indigo"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-semibold transition ${
              category === cat ? 'bg-brand-indigo text-white shadow' : 'bg-white text-brand-slate border border-slate-200 hover:border-brand-indigo'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-20 text-slate-500">Loading products from Supabase...</div>
      ) : products.length === 0 ? (
        <div className="text-center py-20 text-slate-500">No products found. Add some from the Admin Panel!</div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map(p => (
            <Link key={p.id} to={`/products/${p.id}`} className="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 hover:shadow-xl transition group">
              <div className="h-56 overflow-hidden">
                <img src={p.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-5">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-brand-indigo bg-brand-light px-2.5 py-1 rounded-full">{p.category}</span>
                  <span className="text-xs text-slate-500">{p.finish}</span>
                </div>
                <div className="flex items-center justify-between gap-2 mt-3"><h3 className="font-bold text-lg text-brand-slate">{p.name}</h3><span className={`text-[11px] font-bold px-2 py-1 rounded-full whitespace-nowrap ${p.stock_status==='out_of_stock'?'bg-red-100 text-red-700':p.stock_status==='discontinued'?'bg-slate-100 text-slate-600':'bg-emerald-100 text-emerald-700'}`}>{p.stock_status==='out_of_stock'?'Out of stock':p.stock_status==='discontinued'?'Discontinued':'In stock'}</span></div>
                <p className="text-sm text-slate-500 mt-1">Size: {p.size} • Area: {p.usage_area}</p>
                <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                  <span className="font-bold text-brand-slate">{p.price}</span>
                  <span className="text-xs font-semibold text-brand-indigo">View Details →</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

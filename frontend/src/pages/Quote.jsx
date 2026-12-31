import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { fetchApi } from '../api';

export default function Quote() {
  const [form, setForm] = useState({
    name: '', phone: '', product_type: 'Granite', area_sqft: '', location: '', budget: '', message: ''
  });
  const [done, setDone] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetchApi('/enquiries', { method: 'POST', body: JSON.stringify(form) });
    setDone(true);
    setForm({ name: '', phone: '', product_type: 'Granite', area_sqft: '', location: '', budget: '', message: '' });
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up">
      <div className="bg-white rounded-3xl p-8 shadow-sm border border-slate-200">
        <h1 className="text-3xl font-extrabold text-brand-slate">Get a Free Quote</h1>
        <p className="text-slate-500 mt-1 mb-6">Tell us about your project and we'll respond with the best pricing.</p>

        {done && (
          <div className="mb-6 bg-green-50 text-green-700 p-4 rounded-xl flex items-center gap-2 text-sm font-medium">
            <CheckCircle2 className="w-5 h-5" /> Quote request saved to Supabase! Our team will call you soon.
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="text" autoComplete="name" required placeholder="Full Name *" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full min-h-12 px-4 py-3 text-base rounded-xl border border-slate-300" />
            <input type="tel" inputMode="tel" autoComplete="tel" required placeholder="Phone / WhatsApp *" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select value={form.product_type} onChange={e => setForm({ ...form, product_type: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300">
              <option>Granite</option>
              <option>Vitrified Tiles</option>
              <option>Bathroom / Wall Tiles</option>
              <option>Parking / Outdoor Tiles</option>
              <option>Marble / Quartz</option>
              <option>Full Home Package</option>
            </select>
            <input placeholder="Approx. Area (sq.ft)" value={form.area_sqft} onChange={e => setForm({ ...form, area_sqft: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input placeholder="Delivery City / Area" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300" />
            <input placeholder="Estimated Budget (optional)" value={form.budget} onChange={e => setForm({ ...form, budget: e.target.value })} className="px-4 py-2.5 rounded-xl border border-slate-300" />
          </div>
          <textarea rows={3} placeholder="Additional notes..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="w-full min-h-32 px-4 py-3 text-base rounded-xl border border-slate-300" />
          <button type="submit" className="w-full min-h-12 bg-brand-indigo hover:bg-brand-indigoDark text-white font-bold px-5 py-3.5 rounded-xl shadow transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
            Submit Quote Request
          </button>
        </form>
      </div>
    </div>
  );
}

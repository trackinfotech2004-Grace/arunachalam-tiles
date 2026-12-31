import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2, Star, ExternalLink } from 'lucide-react';
import { fetchApi } from '../api';

export default function Contact({ settings }) {
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetchApi('/enquiries', { method: 'POST', body: JSON.stringify({ ...form, product_type: 'General Contact' }) });
    setSubmitted(true);
    setForm({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <div>
          <h1 className="text-3xl font-extrabold text-brand-slate">Contact Us</h1>
          <p className="text-slate-500 mt-2 mb-8">Visit our showroom or send us a quick message.</p>
          <div className="space-y-5 bg-white p-6 rounded-2xl border border-slate-200">
            <div className="flex items-start gap-3"><MapPin className="w-5 h-5 text-brand-indigo mt-1" /><div><h4 className="font-bold">Address</h4><p className="text-sm text-slate-600">{settings?.address || '3/835A, Kolimekkanur, Pappireddipatti, Dharmapuri, Tamil Nadu 636905'}</p><a href={settings?.google_maps_url || 'https://www.google.com/maps/search/?api=1&query=3%2F835A%2C%20Kolimekkanur%2C%20Pappireddipatti%2C%20Dharmapuri%2C%20Tamil%20Nadu%20636905'} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-xs font-semibold text-brand-indigo mt-1 underline underline-offset-2">Get directions <ExternalLink size={12}/></a></div></div>
            <div className="flex items-start gap-3"><Phone className="w-5 h-5 text-brand-indigo mt-1" /><div><h4 className="font-bold">Phone & WhatsApp</h4><a href={'tel:'+(settings?.phone||'+91 94429 65656').replace(/[^+0-9]/g,'')} className="text-sm text-slate-600 hover:text-brand-indigo">{settings?.phone || '+91 94429 65656'}</a></div></div>
            <div className="flex items-start gap-3"><Mail className="w-5 h-5 text-brand-indigo mt-1" /><div><h4 className="font-bold">Email</h4><a href={'mailto:'+(settings?.email||'info@sriarunachalatiles.com')} className="text-sm text-slate-600 hover:text-brand-indigo">{settings?.email || 'info@sriarunachalatiles.com'}</a></div></div>
            <div className="flex items-start gap-3"><Clock className="w-5 h-5 text-brand-indigo mt-1" /><div><h4 className="font-bold">Working Hours</h4><p className="text-sm text-slate-600">{settings?.working_hours || 'Monday - Sunday: 9:00 AM - 8:00 PM'}</p></div></div>
          </div>
          <a href={settings?.google_review_url || 'https://maps.app.goo.gl/C6GNZZgCx9W8pufJ9'} target="_blank" rel="noopener noreferrer" className="mt-5 flex items-center justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-slate-800 hover:shadow-md transition"><span className="flex items-center gap-3"><span className="grid place-items-center w-10 h-10 rounded-full bg-white"><Star className="w-5 h-5 fill-amber-400 text-amber-500"/></span><span><strong className="block text-sm">Find us on Google</strong><span className="text-xs text-slate-600">Read customer reviews and share your experience.</span></span></span><ExternalLink className="w-4 h-4 shrink-0"/></a>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 space-y-4">
          <h2 className="text-xl font-bold text-brand-slate">Send a Message</h2>
          {submitted && (
            <div className="bg-green-50 text-green-700 p-3 rounded-xl flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5" /> Message sent! We'll contact you shortly.
            </div>
          )}
          <input type="text" autoComplete="name" required placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full min-h-12 px-4 py-3 text-base rounded-xl border border-slate-300" />
          <input type="tel" inputMode="tel" autoComplete="tel" required placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full min-h-12 px-4 py-3 text-base rounded-xl border border-slate-300" />
          <input type="email" inputMode="email" autoComplete="email" placeholder="Email (optional)" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full min-h-12 px-4 py-3 text-base rounded-xl border border-slate-300" />
          <textarea required rows={4} placeholder="Your requirement or message..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="w-full min-h-32 px-4 py-3 text-base rounded-xl border border-slate-300" />
          <button type="submit" className="w-full min-h-12 bg-brand-indigo hover:bg-brand-indigoDark active:scale-[.99] text-white font-bold px-5 py-3 rounded-xl transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600">
            Submit Message
          </button>
        </form>
      </div>
    </div>
  );
}

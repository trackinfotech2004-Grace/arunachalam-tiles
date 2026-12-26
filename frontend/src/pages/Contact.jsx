import { useState } from 'react';
import { Phone, Mail, MapPin, Clock, CheckCircle2 } from 'lucide-react';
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
            <div className="flex items-start gap-3"><MapPin className="w-5 h-5 text-brand-indigo mt-1" /><div><h4 className="font-bold">Address</h4><p className="text-sm text-slate-600">{settings?.address || 'Main Road, Tiruvannamalai, Tamil Nadu'}</p></div></div>
            <div className="flex items-start gap-3"><Phone className="w-5 h-5 text-brand-indigo mt-1" /><div><h4 className="font-bold">Phone & WhatsApp</h4><p className="text-sm text-slate-600">{settings?.phone || '+91 98765 43210'}</p></div></div>
            <div className="flex items-start gap-3"><Mail className="w-5 h-5 text-brand-indigo mt-1" /><div><h4 className="font-bold">Email</h4><p className="text-sm text-slate-600">{settings?.email || 'info@sriarunachalatiles.com'}</p></div></div>
            <div className="flex items-start gap-3"><Clock className="w-5 h-5 text-brand-indigo mt-1" /><div><h4 className="font-bold">Working Hours</h4><p className="text-sm text-slate-600">{settings?.working_hours || 'Mon - Sat: 9 AM - 8 PM'}</p></div></div>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="bg-white p-8 rounded-3xl shadow-sm border border-slate-200 space-y-4">
          <h2 className="text-xl font-bold text-brand-slate">Send a Message</h2>
          {submitted && (
            <div className="bg-green-50 text-green-700 p-3 rounded-xl flex items-center gap-2 text-sm font-medium">
              <CheckCircle2 className="w-5 h-5" /> Message sent! We'll contact you shortly.
            </div>
          )}
          <input required placeholder="Your Name" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-300" />
          <input required placeholder="Phone Number" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-300" />
          <input placeholder="Email (optional)" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-300" />
          <textarea required rows={4} placeholder="Your requirement or message..." value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} className="w-full px-4 py-2.5 rounded-xl border border-slate-300" />
          <button type="submit" className="w-full bg-brand-indigo hover:bg-brand-indigoDark text-white font-bold py-3 rounded-xl transition">
            Submit Message
          </button>
        </form>
      </div>
    </div>
  );
}

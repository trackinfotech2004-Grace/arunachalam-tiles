import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock, Star } from 'lucide-react';
import Logo from './Logo';

function SocialIcon({ name }) {
  const common = { viewBox: '0 0 24 24', className: 'w-5 h-5', fill: 'currentColor', 'aria-hidden': true };
  if (name === 'youtube') return <svg {...common}><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z"/></svg>;
  if (name === 'facebook') return <svg {...common}><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.96h-1.51c-1.49 0-1.95.93-1.95 1.88v2.27h3.32l-.53 3.49h-2.79V24C19.61 23.1 24 18.1 24 12.07Z"/></svg>;
  if (name === 'instagram') return <svg {...common}><path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2.0A3 3 0 0 0 4 7v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.5-3a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5Z"/></svg>;
  return <svg {...common}><path d="M12.04 2a9.9 9.9 0 0 0-8.45 15.06L2.2 22l5.1-1.34A9.95 9.95 0 1 0 12.04 2Zm0 18.1a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.02.8.81-2.94-.2-.31a8.12 8.12 0 1 1 6.84 3.76Zm4.46-6.08c-.24-.12-1.43-.71-1.65-.79-.22-.08-.38-.12-.54.12-.16.24-.62.79-.76.95-.14.16-.28.18-.52.06-.24-.12-1.02-.38-1.94-1.2-.72-.64-1.2-1.43-1.34-1.67-.14-.24-.02-.37.1-.49.11-.1.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.4-.54-.41h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.32.98 2.48c.12.16 1.69 2.58 4.1 3.62.57.25 1.02.4 1.37.51.58.18 1.1.15 1.51.09.46-.07 1.43-.58 1.63-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28Z"/></svg>;
}

export default function Footer({ settings }) {
  const whatsapp = (settings?.whatsapp || settings?.phone || '').replace(/[^0-9]/g, '');
  const socials = [
    { key: 'youtube_url', label: 'YouTube', color: 'bg-[#FF0000] hover:bg-[#d90000]', icon: 'youtube' },
    { key: 'facebook_url', label: 'Facebook', color: 'bg-[#1877F2] hover:bg-[#1265d4]', icon: 'facebook' },
    { key: 'instagram_url', label: 'Instagram', color: 'bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] hover:brightness-110', icon: 'instagram' },
  ];
  return (
    <footer className="bg-brand-slate text-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="bg-white inline-block p-3 rounded-xl mb-4"><Logo className="h-9" /></div>
          <p className="text-sm text-slate-300 leading-relaxed">Your trusted destination for premium granite, vitrified tiles, ceramic wall tiles, and custom stone fabrication.</p>
          <a href={settings?.google_review_url || 'https://maps.app.goo.gl/C6GNZZgCx9W8pufJ9'} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 mt-5 mb-1 rounded-full bg-white text-slate-800 border border-slate-200 px-4 py-2.5 text-sm font-semibold shadow-sm hover:shadow-md transition"><Star className="w-4 h-4 text-amber-500 fill-amber-400"/> Read our Google reviews</a>
          <div className="flex items-center gap-3 mt-3" aria-label="Social media links">
            {socials.filter(item => settings?.[item.key]?.trim()).map(item => (
              <a key={item.key} href={settings[item.key]} target="_blank" rel="noopener noreferrer" aria-label={item.label} title={item.label} className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md transition-transform hover:-translate-y-1 ${item.color}`}>
                <SocialIcon name={item.icon} />
              </a>
            ))}
            {whatsapp && <a href={`https://wa.me/${whatsapp}`} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp" className="whatsapp-button w-10 h-10 rounded-full flex items-center justify-center text-white shadow-md transition-transform hover:-translate-y-1"><SocialIcon name="whatsapp" /></a>}
          </div>
        </div>
        <div>
          <h3 className="text-white font-bold mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/products" className="hover:text-white transition">Products Catalogue</Link></li>
            <li><Link to="/gallery" className="hover:text-white transition">Completed Projects</Link></li>
            <li><Link to="/services" className="hover:text-white transition">Our Services</Link></li>
            <li><Link to="/calculator" className="hover:text-white transition">Tile Quantity Calculator</Link></li>
            <li><Link to="/quote" className="hover:text-white transition">Request a Free Quote</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="text-white font-bold mb-4">Contact Showroom</h3>
          <ul className="space-y-3 text-sm text-slate-300">
            <li className="flex items-start gap-2.5"><MapPin className="w-4 h-4 mt-0.5 text-brand-light shrink-0" /><span>{settings?.address || '3/835A, Kolimekkanur, Pappireddipatti, Dharmapuri, Tamil Nadu 636905' }<a href={settings?.google_maps_url || 'https://www.google.com/maps/search/?api=1&query=3%2F835A%2C%20Kolimekkanur%2C%20Pappireddipatti%2C%20Dharmapuri%2C%20Tamil%20Nadu%20636905'} target="_blank" rel="noopener noreferrer" className="block text-xs text-indigo-300 hover:text-white underline underline-offset-2 mt-1">Get directions</a></span></li>
            <li className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-brand-light shrink-0" /> {settings?.phone || '+91 94429 65656'}</li>
            <li className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-brand-light shrink-0" /> {settings?.email || 'info@sriarunachalatiles.com'}</li>
            <li className="flex items-start gap-2.5"><Clock className="w-4 h-4 mt-0.5 text-brand-light shrink-0" /> {settings?.working_hours || 'Monday - Sunday: 9:00 AM - 8:00 PM'}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-600/50 py-4 text-center text-xs text-slate-400">© {new Date().getFullYear()} {settings?.business_name || 'Sri Arunachala Tiles & Ceramics'}. All rights reserved.</div>
    </footer>
  );
}

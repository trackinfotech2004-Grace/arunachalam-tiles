import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';
import Logo from './Logo';

export default function Footer({ settings }) {
  return (
    <footer className="bg-brand-slate text-slate-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="bg-white inline-block p-3 rounded-xl mb-4">
            <Logo className="h-9" />
          </div>
          <p className="text-sm text-slate-300 leading-relaxed">
            Your trusted destination for premium granite, vitrified tiles, ceramic wall tiles, and custom stone fabrication.
          </p>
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
            <li className="flex items-start gap-2.5"><MapPin className="w-4 h-4 mt-0.5 text-brand-light shrink-0" /> {settings?.address || 'Main Road, Tiruvannamalai, Tamil Nadu'}</li>
            <li className="flex items-center gap-2.5"><Phone className="w-4 h-4 text-brand-light shrink-0" /> {settings?.phone || '+91 98765 43210'}</li>
            <li className="flex items-center gap-2.5"><Mail className="w-4 h-4 text-brand-light shrink-0" /> {settings?.email || 'info@sriarunachalatiles.com'}</li>
            <li className="flex items-start gap-2.5"><Clock className="w-4 h-4 mt-0.5 text-brand-light shrink-0" /> {settings?.working_hours || 'Mon - Sat: 9:00 AM - 8:00 PM'}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-600/50 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {settings?.business_name || 'Sri Arunachala Tiles & Ceramics'}. All rights reserved.
      </div>
    </footer>
  );
}

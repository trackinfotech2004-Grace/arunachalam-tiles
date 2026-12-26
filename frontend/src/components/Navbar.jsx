import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ShieldCheck } from 'lucide-react';
import Logo from './Logo';

const links = [
  { name: 'Home', path: '/' },
  { name: 'Products', path: '/products' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Services', path: '/services' },
  { name: 'Calculator', path: '/calculator' },
  { name: 'About', path: '/about' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <Link to="/"><Logo className="h-11" /></Link>

        <nav className="hidden lg:flex items-center gap-6">
          {links.map(l => (
            <Link
              key={l.path}
              to={l.path}
              className={`text-sm font-semibold transition-colors ${
                pathname === l.path ? 'text-brand-indigo' : 'text-brand-slate hover:text-brand-indigo'
              }`}
            >
              {l.name}
            </Link>
          ))}
          <Link to="/admin" className="flex items-center gap-1.5 text-sm font-semibold text-brand-slate hover:text-brand-indigo border border-slate-300 px-3 py-1.5 rounded-lg transition">
            <ShieldCheck className="w-4 h-4" /> Admin
          </Link>
          <Link to="/quote" className="bg-brand-indigo hover:bg-brand-indigoDark text-white text-sm font-semibold px-4 py-2 rounded-lg shadow transition">
            Get Quote
          </Link>
        </nav>

        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 text-brand-slate">
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {open && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-2 shadow-lg">
          {links.map(l => (
            <Link key={l.path} to={l.path} onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold text-brand-slate hover:text-brand-indigo">
              {l.name}
            </Link>
          ))}
          <Link to="/admin" onClick={() => setOpen(false)} className="block py-2 text-sm font-semibold text-brand-indigo">Admin Panel</Link>
          <Link to="/quote" onClick={() => setOpen(false)} className="block text-center bg-brand-indigo text-white py-2.5 rounded-lg font-semibold mt-2">
            Get a Free Quote
          </Link>
        </div>
      )}
    </header>
  );
}

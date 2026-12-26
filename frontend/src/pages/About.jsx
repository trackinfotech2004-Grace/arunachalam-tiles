export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        <div>
          <span className="text-xs font-bold text-brand-indigo uppercase tracking-wider">About Us</span>
          <h1 className="text-4xl font-extrabold text-brand-slate mt-2">Crafting Beautiful Spaces Across Tamil Nadu</h1>
          <p className="text-slate-600 mt-4 leading-relaxed">
            Sri Arunachala Tiles & Ceramics brings together the strength of natural South Indian granite and the elegance of modern ceramic and vitrified tiles. From homeowners building their dream kitchen to contractors executing commercial projects, we provide honest guidance, reliable stock, and timely delivery.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="bg-white p-4 rounded-xl border border-slate-200 text-center">
              <div className="text-2xl font-extrabold text-brand-indigo">12+</div>
              <div className="text-xs text-slate-500 mt-1">Years Experience</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 text-center">
              <div className="text-2xl font-extrabold text-brand-indigo">500+</div>
              <div className="text-xs text-slate-500 mt-1">Designs in Stock</div>
            </div>
            <div className="bg-white p-4 rounded-xl border border-slate-200 text-center">
              <div className="text-2xl font-extrabold text-brand-indigo">1500+</div>
              <div className="text-xs text-slate-500 mt-1">Happy Clients</div>
            </div>
          </div>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-lg">
          <img src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=1000&q=80" alt="Showroom" className="w-full h-full object-cover" />
        </div>
      </div>
    </div>
  );
}

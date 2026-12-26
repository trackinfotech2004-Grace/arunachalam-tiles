import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, MessageCircle, FileText } from 'lucide-react';
import { fetchApi } from '../api';

export default function ProductDetail({ settings }) {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    fetchApi(`/products/${id}`).then(setProduct).catch(() => {});
  }, [id]);

  if (!product) return <div className="max-w-7xl mx-auto px-4 py-20 text-center text-slate-500">Loading product...</div>;

  const waMsg = encodeURIComponent(`Hello, I am interested in ${product.name} (${product.size}). Please share the best price.`);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-up">
      <Link to="/products" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-indigo mb-6 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Catalogue
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 bg-white p-6 md:p-10 rounded-3xl shadow-sm border border-slate-200">
        <div className="rounded-2xl overflow-hidden h-80 md:h-[420px]">
          <img src={product.image_url || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80'} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div className="flex flex-col justify-between">
          <div>
            <span className="text-xs font-bold text-brand-indigo bg-brand-light px-3 py-1 rounded-full uppercase">
              {product.category}
            </span>
            <h1 className="text-3xl font-extrabold text-brand-slate mt-3">{product.name}</h1><span className={`inline-flex mt-3 text-xs font-bold px-3 py-1 rounded-full ${product.stock_status==='out_of_stock'?'bg-red-100 text-red-700':product.stock_status==='discontinued'?'bg-slate-100 text-slate-600':'bg-emerald-100 text-emerald-700'}`}>{product.stock_status==='out_of_stock'?'Out of stock':product.stock_status==='discontinued'?'Discontinued':'In stock'}</span>
            <p className="text-2xl font-bold text-brand-indigo mt-2">{product.price}</p>
            <p className="text-slate-600 mt-4 leading-relaxed">{product.description}</p>

            <div className="mt-6 grid grid-cols-2 gap-4 bg-slate-50 p-4 rounded-2xl text-sm">
              <div><span className="text-slate-500 block">Size</span><strong>{product.size}</strong></div>
              <div><span className="text-slate-500 block">Thickness</span><strong>{product.thickness}</strong></div>
              <div><span className="text-slate-500 block">Finish</span><strong>{product.finish}</strong></div>
              <div><span className="text-slate-500 block">Color</span><strong>{product.color || 'Natural'}</strong></div>
              <div><span className="text-slate-500 block">Best Use</span><strong>{product.usage_area}</strong></div>
              <div><span className="text-slate-500 block">Brand</span><strong>{product.brand}</strong></div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`https://wa.me/${settings?.whatsapp || '919876543210'}?text=${waMsg}`}
              target="_blank"
              rel="noreferrer"
              className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <MessageCircle className="w-5 h-5" /> {product.stock_status==='out_of_stock'?'Ask about availability':'WhatsApp Enquiry'}
            </a>
            <Link
              to="/quote"
              className="flex-1 bg-brand-indigo hover:bg-brand-indigoDark text-white font-bold py-3.5 px-5 rounded-xl flex items-center justify-center gap-2 transition"
            >
              <FileText className="w-5 h-5" /> Request Quote
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

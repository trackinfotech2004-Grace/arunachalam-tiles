import { useEffect, useState } from 'react';
import { Package, Image, MessageSquare, Settings, Trash2, Plus } from 'lucide-react';
import { fetchApi } from '../api';

export default function AdminPanel({ onSettingsUpdated }) {
  const [tab, setTab] = useState('products');
  const [products, setProducts] = useState([]);
  const [gallery, setGallery] = useState([]);
  const [enquiries, setEnquiries] = useState([]);
  const [settings, setSettings] = useState({});

  const [newProduct, setNewProduct] = useState({
    name: '', category: 'Granite', finish: 'Polished', size: '600x1200 mm',
    usage_area: 'Living Room', price: 'Ask for price', image_url: '', description: '', is_featured: false
  });
  const [newProject, setNewProject] = useState({
    title: '', type: 'Kitchen', location: '', image_url: '', description: ''
  });

  const loadAll = () => {
    fetchApi('/products').then(setProducts).catch(() => {});
    fetchApi('/gallery').then(setGallery).catch(() => {});
    fetchApi('/enquiries').then(setEnquiries).catch(() => {});
    fetchApi('/settings').then(setSettings).catch(() => {});
  };

  useEffect(() => { loadAll(); }, []);

  const addProduct = async (e) => {
    e.preventDefault();
    await fetchApi('/products', { method: 'POST', body: JSON.stringify(newProduct) });
    setNewProduct({ name: '', category: 'Granite', finish: 'Polished', size: '600x1200 mm', usage_area: 'Living Room', price: 'Ask for price', image_url: '', description: '', is_featured: false });
    loadAll();
  };

  const deleteProduct = async (id) => {
    await fetchApi(`/products/${id}`, { method: 'DELETE' });
    loadAll();
  };

  const addProject = async (e) => {
    e.preventDefault();
    await fetchApi('/gallery', { method: 'POST', body: JSON.stringify(newProject) });
    setNewProject({ title: '', type: 'Kitchen', location: '', image_url: '', description: '' });
    loadAll();
  };

  const deleteProject = async (id) => {
    await fetchApi(`/gallery/${id}`, { method: 'DELETE' });
    loadAll();
  };

  const updateEnquiryStatus = async (id, status) => {
    await fetchApi(`/enquiries/${id}`, { method: 'PUT', body: JSON.stringify({ status }) });
    loadAll();
  };

  const saveSettings = async (e) => {
    e.preventDefault();
    await fetchApi('/settings', { method: 'PUT', body: JSON.stringify(settings) });
    if (onSettingsUpdated) onSettingsUpdated();
    alert('Site settings saved to Supabase!');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fade-up">
      <div className="mb-8">
        <h1 className="text-3xl font-extrabold text-brand-slate">Admin Panel</h1>
        <p className="text-slate-500 mt-1">All changes sync live with your Node.js API & Supabase database</p>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {[
          { id: 'products', label: 'Products', icon: Package },
          { id: 'gallery', label: 'Gallery', icon: Image },
          { id: 'enquiries', label: `Enquiries (${enquiries.length})`, icon: MessageSquare },
          { id: 'settings', label: 'Site Settings', icon: Settings },
        ].map(t => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition ${
              tab === t.id ? 'bg-brand-indigo text-white shadow' : 'bg-white border border-slate-200 text-brand-slate hover:border-brand-indigo'
            }`}
          >
            <t.icon className="w-4 h-4" /> {t.label}
          </button>
        ))}
      </div>

      {/* PRODUCTS TAB */}
      {tab === 'products' && (
        <div className="space-y-8">
          <form onSubmit={addProduct} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="font-bold text-lg flex items-center gap-2"><Plus className="w-5 h-5 text-brand-indigo" /> Add New Product</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input required placeholder="Product Name" value={newProduct.name} onChange={e => setNewProduct({ ...newProduct, name: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
              <select value={newProduct.category} onChange={e => setNewProduct({ ...newProduct, category: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm">
                <option>Granite</option><option>Tiles</option><option>Marble</option><option>Quartz</option><option>Adhesives</option>
              </select>
              <input placeholder="Size (e.g. 600x1200 mm)" value={newProduct.size} onChange={e => setNewProduct({ ...newProduct, size: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
              <input placeholder="Finish (Polished/Matte)" value={newProduct.finish} onChange={e => setNewProduct({ ...newProduct, finish: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
              <input placeholder="Usage Area" value={newProduct.usage_area} onChange={e => setNewProduct({ ...newProduct, usage_area: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
              <input placeholder="Price Range" value={newProduct.price} onChange={e => setNewProduct({ ...newProduct, price: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
              <input placeholder="Image URL" value={newProduct.image_url} onChange={e => setNewProduct({ ...newProduct, image_url: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm md:col-span-2" />
              <label className="flex items-center gap-2 text-sm font-medium">
                <input type="checkbox" checked={newProduct.is_featured} onChange={e => setNewProduct({ ...newProduct, is_featured: e.target.checked })} /> Feature on Home
              </label>
            </div>
            <textarea rows={2} placeholder="Short description..." value={newProduct.description} onChange={e => setNewProduct({ ...newProduct, description: e.target.value })} className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
            <button type="submit" className="bg-brand-indigo text-white font-semibold px-5 py-2.5 rounded-lg text-sm hover:bg-brand-indigoDark">Add Product</button>
          </form>

          <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 border-b border-slate-200">
                <tr>
                  <th className="p-4">Name</th><th className="p-4">Category</th><th className="p-4">Size</th><th className="p-4">Price</th><th className="p-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {products.map(p => (
                  <tr key={p.id} className="border-b border-slate-100">
                    <td className="p-4 font-semibold">{p.name}</td>
                    <td className="p-4">{p.category}</td>
                    <td className="p-4">{p.size}</td>
                    <td className="p-4">{p.price}</td>
                    <td className="p-4 text-right">
                      <button onClick={() => deleteProduct(p.id)} className="text-red-500 hover:text-red-700"><Trash2 className="w-4 h-4 inline" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* GALLERY TAB */}
      {tab === 'gallery' && (
        <div className="space-y-8">
          <form onSubmit={addProject} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
            <h2 className="font-bold text-lg flex items-center gap-2"><Plus className="w-5 h-5 text-brand-indigo" /> Add Project Photo</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <input required placeholder="Project Title" value={newProject.title} onChange={e => setNewProject({ ...newProject, title: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
              <select value={newProject.type} onChange={e => setNewProject({ ...newProject, type: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm">
                <option>Kitchen</option><option>Flooring</option><option>Residential</option><option>Commercial</option><option>Bathroom</option>
              </select>
              <input placeholder="Location" value={newProject.location} onChange={e => setNewProject({ ...newProject, location: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
              <input required placeholder="Image URL" value={newProject.image_url} onChange={e => setNewProject({ ...newProject, image_url: e.target.value })} className="px-3.5 py-2 rounded-lg border border-slate-300 text-sm md:col-span-3" />
            </div>
            <button type="submit" className="bg-brand-indigo text-white font-semibold px-5 py-2.5 rounded-lg text-sm">Add to Gallery</button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {gallery.map(g => (
              <div key={g.id} className="bg-white rounded-xl overflow-hidden border border-slate-200 flex items-center justify-between p-3 gap-3">
                <div className="flex items-center gap-3">
                  <img src={g.image_url} alt={g.title} className="w-16 h-16 rounded-lg object-cover" />
                  <div>
                    <div className="font-bold text-sm">{g.title}</div>
                    <div className="text-xs text-slate-500">{g.type} • {g.location}</div>
                  </div>
                </div>
                <button onClick={() => deleteProject(g.id)} className="text-red-500 p-2"><Trash2 className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ENQUIRIES TAB */}
      {tab === 'enquiries' && (
        <div className="bg-white rounded-2xl border border-slate-200 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="p-4">Customer</th><th className="p-4">Phone</th><th className="p-4">Type</th><th className="p-4">Area</th><th className="p-4">Status</th>
              </tr>
            </thead>
            <tbody>
              {enquiries.map(eq => (
                <tr key={eq.id} className="border-b border-slate-100">
                  <td className="p-4 font-semibold">{eq.name}</td>
                  <td className="p-4">{eq.phone}</td>
                  <td className="p-4">{eq.product_type}</td>
                  <td className="p-4">{eq.area_sqft || '-'}</td>
                  <td className="p-4">
                    <select value={eq.status} onChange={e => updateEnquiryStatus(eq.id, e.target.value)} className="px-2 py-1 rounded border border-slate-300 text-xs">
                      <option>New</option><option>Contacted</option><option>Quoted</option><option>Closed</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* SETTINGS TAB */}
      {tab === 'settings' && (
        <form onSubmit={saveSettings} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4 max-w-2xl">
          <h2 className="font-bold text-lg">Showroom & Hero Settings</h2>
          <input placeholder="Business Name" value={settings.business_name || ''} onChange={e => setSettings({ ...settings, business_name: e.target.value })} className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
          <input placeholder="Phone" value={settings.phone || ''} onChange={e => setSettings({ ...settings, phone: e.target.value })} className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
          <input placeholder="WhatsApp Number (with 91)" value={settings.whatsapp || ''} onChange={e => setSettings({ ...settings, whatsapp: e.target.value })} className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
          <input placeholder="Email" value={settings.email || ''} onChange={e => setSettings({ ...settings, email: e.target.value })} className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
          <input placeholder="Address" value={settings.address || ''} onChange={e => setSettings({ ...settings, address: e.target.value })} className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
          <input placeholder="Hero Title" value={settings.hero_title || ''} onChange={e => setSettings({ ...settings, hero_title: e.target.value })} className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
          <textarea rows={2} placeholder="Hero Subtitle" value={settings.hero_subtitle || ''} onChange={e => setSettings({ ...settings, hero_subtitle: e.target.value })} className="w-full px-3.5 py-2 rounded-lg border border-slate-300 text-sm" />
          <button type="submit" className="bg-brand-indigo text-white font-semibold px-6 py-2.5 rounded-lg text-sm">Save Settings</button>
        </form>
      )}
    </div>
  );
}

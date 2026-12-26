import { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Gallery from './pages/Gallery';
import About from './pages/About';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Quote from './pages/Quote';
import Calculator from './pages/Calculator';
import AdminPanel from './pages/AdminPanel';
import { fetchApi } from './api';

export default function App() {
  const [settings, setSettings] = useState(null);

  const loadSettings = () => {
    fetchApi('/settings').then(setSettings).catch(() => {});
  };

  useEffect(() => {
    loadSettings();
  }, []);

  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home settings={settings} />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:id" element={<ProductDetail settings={settings} />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/contact" element={<Contact settings={settings} />} />
            <Route path="/quote" element={<Quote />} />
            <Route path="/calculator" element={<Calculator />} />
            <Route path="/admin" element={<AdminPanel onSettingsUpdated={loadSettings} />} />
          </Routes>
        </main>
        <Footer settings={settings} />
        <FloatingActions settings={settings} />
      </div>
    </BrowserRouter>
  );
}

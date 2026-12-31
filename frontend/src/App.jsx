import { useEffect, useState, lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import FloatingActions from './components/FloatingActions';
import MobileBottomNav from './components/MobileBottomNav';










import { fetchApi } from './api';

const Home=lazy(()=>import('./pages/Home'));
const Products=lazy(()=>import('./pages/Products'));
const ProductDetail=lazy(()=>import('./pages/ProductDetail'));
const Gallery=lazy(()=>import('./pages/Gallery'));
const About=lazy(()=>import('./pages/About'));
const Services=lazy(()=>import('./pages/Services'));
const Contact=lazy(()=>import('./pages/Contact'));
const Quote=lazy(()=>import('./pages/Quote'));
const Calculator=lazy(()=>import('./pages/Calculator'));
const AdminPanel=lazy(()=>import('./pages/AdminPanel'));


function SiteLayout(){
 const [settings,setSettings]=useState(null);const location=useLocation();const isAdmin=location.pathname.startsWith('/admin');
 const loadSettings=()=>fetchApi('/settings').then(setSettings).catch(()=>{});
 useEffect(()=>{loadSettings();},[]);
 return <div className="min-h-screen flex flex-col">{!isAdmin&&<Navbar/>}<main className="flex-1"><Suspense fallback={<div className="min-h-[45vh] grid place-items-center text-sm text-slate-500">Loading page…</div>}><Routes>
 <Route path="/" element={<Home settings={settings}/>}/><Route path="/products" element={<Products/>}/><Route path="/products/category/:category" element={<Products/>}/><Route path="/products/:id" element={<ProductDetail settings={settings}/>}/><Route path="/gallery" element={<Gallery/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/><Route path="/contact" element={<Contact settings={settings}/>}/><Route path="/quote" element={<Quote/>}/><Route path="/calculator" element={<Calculator/>}/><Route path="/admin" element={<AdminPanel onSettingsUpdated={loadSettings}/>}/>
 </Routes></Suspense></main>{!isAdmin&&<><Footer settings={settings}/><FloatingActions settings={settings}/><MobileBottomNav settings={settings}/></>}</div>;
}
export default function App(){return <BrowserRouter><SiteLayout/></BrowserRouter>;}

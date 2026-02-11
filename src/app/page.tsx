"use client";
import React, { useState, useEffect } from 'react';

export default function LuxuryMegaStore() {
  const [mounted, setMounted] = useState(false);
  const [cart, setCart] = useState([]);
  
  // 1. Inventory Data (10+ Items)
  const [products, setProducts] = useState([
    { id: 1, name: "Gold Chrono-X", price: 950, cat: "Elite", img: "https://images.unsplash.com/photo-1523275335684-37898b6baf30", desc: "Precision Swiss movement with 18k gold plating." },
    { id: 2, name: "Aura Noise-Cancel", price: 420, cat: "Audio", img: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e", desc: "Studio-grade sound with active noise cancellation." },
    { id: 3, name: "Heritage Leather", price: 280, cat: "Silk", img: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa", desc: "Handcrafted Italian leather for modern travelers." },
    { id: 4, name: "Lumix Ultra 4K", price: 1450, cat: "Optics", img: "https://images.unsplash.com/photo-1526170315870-ef68971ef03f", desc: "Capture life in 8K resolution with vintage lenses." },
    { id: 5, name: "Opal Smart Ring", price: 310, cat: "Tech", img: "https://images.unsplash.com/photo-1635767752224-848b01ba88f3", desc: "Biometric tracking in a sleek titanium body." },
    { id: 6, name: "Pure Silk Scarf", price: 110, cat: "Silk", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3", desc: "100% Mulberry silk with artisan hand-prints." },
    { id: 7, name: "Nordic Desk Lamp", price: 195, cat: "Decor", img: "https://images.unsplash.com/photo-1507473885765-e6ed657f9971", desc: "Minimalist lighting for premium executive spaces." },
    { id: 8, name: "Executive Pack", price: 340, cat: "Utility", img: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62", desc: "Waterproof carbon fiber material for professionals." }
  ]);

  const [newTitle, setNewTitle] = useState("");
  const [newPrice, setNewPrice] = useState("");

  useEffect(() => { setMounted(true); }, []);

  const addToCart = (p) => setCart([...cart, p]);
  const removeFromCart = (idx) => setCart(cart.filter((_, i) => i !== idx));

  const handleAdminAdd = (e) => {
    e.preventDefault();
    if (newTitle && newPrice) {
      const newItem = {
        id: Date.now(),
        name: newTitle,
        price: Number(newPrice),
        cat: "New Arrival",
        img: "https://images.unsplash.com/photo-1572635196237-14b3f281503f",
        desc: "Exclusive addition to the inventory."
      };
      setProducts([newItem, ...products]);
      setNewTitle(""); setNewPrice("");
    }
  };

  if (!mounted) return null;

  return (
    <div className="bg-white text-slate-900 selection:bg-black selection:text-white scroll-smooth">
      
      {/* 1. NAV BAR */}
      <nav className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-slate-100 py-6 px-10 flex justify-between items-center">
        <div className="text-2xl font-black italic tracking-tighter">VANTAGE.STORE</div>
        <div className="hidden lg:flex space-x-12 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">
          <a href="#about" className="hover:text-black transition">The Story</a>
          <a href="#products" className="hover:text-black transition">Showroom</a>
          <a href="#cart" className="hover:text-black transition">Vault</a>
          <a href="#admin" className="hover:text-black transition">Management</a>
        </div>
        <div className="bg-black text-white px-6 py-2 rounded-full font-bold text-xs uppercase">
          Items: {cart.length}
        </div>
      </nav>

      {/* 2. HERO SECTION */}
      <section className="h-screen relative flex items-center justify-center pt-20 overflow-hidden">
        <img src="https://images.unsplash.com/photo-1441986300917-64674bd600d8" className="absolute inset-0 w-full h-full object-cover grayscale-[20%]" alt="Hero" />
        <div className="absolute inset-0 bg-white/50"></div>
        <div className="relative z-10 text-center px-6">
          <h1 className="text-8xl md:text-[140px] font-black leading-none tracking-tighter mb-6">UNLIMITED <br/> <span className="text-black italic font-light underline decoration-slate-300">LUXURY.</span></h1>
          <p className="max-w-xl mx-auto text-xl font-medium text-slate-700">Experience the world's most curated collection of premium essentials.</p>
          <div className="mt-12 flex justify-center gap-6">
            <a href="#products" className="bg-black text-white px-10 py-5 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl">Shop Now</a>
          </div>
        </div>
      </section>

      {/* 3. ABOUT SECTION (Images Gallery) */}
      <section id="about" className="py-32 bg-slate-50 border-y border-slate-100 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="grid grid-cols-2 gap-4">
            <img src="https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3" className="rounded-[40px] h-64 w-full object-cover shadow-xl" />
            <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1" className="rounded-[40px] h-64 w-full object-cover shadow-xl mt-12" />
            <img src="https://images.unsplash.com/photo-1497215728101-856f4ea42174" className="rounded-[40px] h-64 w-full object-cover shadow-xl -mt-12" />
            <img src="https://images.unsplash.com/photo-1556761175-b413da4baf72" className="rounded-[40px] h-64 w-full object-cover shadow-xl" />
          </div>
          <div className="space-y-8">
            <h2 className="text-6xl font-black italic leading-none">The Heritage of <br/> Excellence.</h2>
            <p className="text-slate-500 text-lg leading-relaxed">Founded in 2026, VANTAGE.STORE has become the definitive standard for high-end retail. We don't just sell products; we curate experiences that define your lifestyle.</p>
            <div className="flex gap-12">
              <div><p className="text-4xl font-black italic">15k+</p><p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Global Clients</p></div>
              <div><p className="text-4xl font-black italic text-indigo-600">100%</p><p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Authenticated</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. PRODUCTS SHOWROOM (Full Grid) */}
      <section id="products" className="py-32 max-w-7xl mx-auto px-6">
        <div className="mb-20">
          <h2 className="text-5xl font-black italic border-l-8 border-black pl-8">THE SHOWROOM</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {products.map((p) => (
            <div key={p.id} className="group relative bg-white p-4 rounded-[3rem] border border-slate-50 hover:shadow-2xl transition duration-500">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[2.5rem] mb-6">
                <img src={p.img} className="w-full h-full object-cover transition duration-700 group-hover:scale-110" alt={p.name} />
                <button onClick={() => addToCart(p)} className="absolute bottom-6 left-6 right-6 bg-white py-4 rounded-2xl font-black text-[10px] uppercase tracking-widest translate-y-24 group-hover:translate-y-0 transition-transform active:scale-95 shadow-xl">Add to Vault +</button>
              </div>
              <div className="px-2">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{p.cat}</span>
                  <span className="font-black text-xl">${p.price}</span>
                </div>
                <h3 className="text-xl font-bold mb-2">{p.name}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. THE VAULT (Cart Section) */}
      <section id="cart" className="py-32 px-6">
        <div className="max-w-4xl mx-auto bg-white rounded-[4rem] p-12 md:p-20 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.1)] border border-slate-100">
          <h2 className="text-5xl font-black mb-16 italic tracking-tighter underline underline-offset-8">YOUR VAULT</h2>
          {cart.length === 0 ? (
            <p className="text-center py-10 text-slate-400 italic font-medium">Your vault is currently empty. Explore the showroom to add assets.</p>
          ) : (
            <div className="space-y-8">
              {cart.map((item, i) => (
                <div key={i} className="flex justify-between items-center bg-slate-50 p-6 rounded-3xl animate-in fade-in slide-in-from-bottom-4">
                  <div className="flex items-center gap-6">
                    <img src={item.img} className="w-20 h-20 rounded-2xl object-cover shadow-lg" />
                    <div>
                      <h4 className="font-bold text-lg">{item.name}</h4>
                      <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">{item.cat}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-xl mb-1">${item.price}</p>
                    <button onClick={() => removeFromCart(i)} className="text-red-500 text-[10px] font-black hover:underline uppercase">Discard</button>
                  </div>
                </div>
              ))}
              <div className="pt-10 flex justify-between items-center border-t border-slate-100 mt-10">
                <p className="text-4xl font-black tracking-tighter">Total: <span className="text-indigo-600 italic">${cart.reduce((s,i)=>s+i.price,0)}</span></p>
                <button className="bg-black text-white px-12 py-5 rounded-2xl font-black uppercase text-xs tracking-widest shadow-2xl hover:bg-indigo-600 transition">Complete Transaction</button>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 6. ADMIN MANAGEMENT (Inventory Controls) */}
      <section id="admin" className="py-32 bg-slate-900 text-white px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-5xl font-black mb-20 italic text-slate-500 tracking-tighter">CORE MANAGEMENT</h2>
          <div className="grid lg:grid-cols-3 gap-16">
            <div className="bg-white/5 p-12 rounded-[3.5rem] border border-white/10 h-fit">
              <h3 className="text-xl font-bold mb-8 uppercase tracking-widest italic underline decoration-indigo-500 underline-offset-8">Add New Asset</h3>
              <form onSubmit={handleAdminAdd} className="space-y-8">
                <input type="text" value={newTitle} onChange={(e)=>setNewTitle(e.target.value)} className="w-full bg-transparent border-b border-white/10 p-4 outline-none focus:border-indigo-500 transition text-white" placeholder="Product Name" required />
                <input type="number" value={newPrice} onChange={(e)=>setNewPrice(e.target.value)} className="w-full bg-transparent border-b border-white/10 p-4 outline-none focus:border-indigo-500 transition text-white" placeholder="Value ($)" required />
                <button className="w-full bg-indigo-600 py-5 rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-white hover:text-black transition-all duration-500">Push to Inventory</button>
              </form>
            </div>
            <div className="lg:col-span-2 bg-white/5 p-10 rounded-[3.5rem] border border-white/10 overflow-x-auto">
              <table className="w-full text-left">
                <thead className="text-[10px] font-black uppercase tracking-widest text-slate-500 border-b border-white/10">
                  <tr><th className="pb-8">Hash ID</th><th className="pb-8">Asset Name</th><th className="pb-8">Value</th><th className="pb-8 text-right">Control</th></tr>
                </thead>
                <tbody className="divide-y divide-white/5 font-bold">
                  {products.map(p => (
                    <tr key={p.id} className="group hover:bg-white/5 transition duration-500">
                      <td className="py-8 font-mono text-[10px] opacity-30 italic">#{p.id.toString().slice(-4)}</td>
                      <td className="py-8 text-lg">{p.name}</td>
                      <td className="py-8 text-indigo-400 font-black text-2xl tracking-tighter">${p.price}</td>
                      <td className="py-8 text-right"><button onClick={()=>setProducts(products.filter(i=>i.id!==p.id))} className="text-red-500 text-[10px] font-black hover:underline opacity-0 group-hover:opacity-100 transition-opacity">DELETE</button></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-20 text-center bg-white border-t border-slate-100">
        <div className="text-4xl font-black tracking-tighter opacity-5 mb-8 italic">VANTAGE COLLECTIVE.</div>
        <p className="text-[10px] font-bold text-slate-300 uppercase tracking-[0.5em]">Global Standards © 2026</p>
      </footer>

    </div>
  );
}
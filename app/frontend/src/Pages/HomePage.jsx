// HomePage.jsx
// Stack: React + Tailwind CSS + lucide-react
// npm install lucide-react
// Google Fonts: Add to index.html →
// <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=DM+Sans:wght@300;400;500;600&display=swap" rel="stylesheet"/>

import { useState } from "react";
import {
  ShoppingCart, Heart, Search, User, ChevronDown, Star,
  ArrowRight, Phone, MapPin, Mail, Menu, X, ChevronLeft, ChevronRight,
  Truck, Shield, RefreshCw, Headphones, Tag, Flame, Zap,
} from "lucide-react";
import { Link } from "react-router-dom";

// ─── DATA ────────────────────────────────────────────────────────────────────

const NAV_LINKS = [
  { label: "Home",       href: "#"                                        },
  { label: "Shop",       href: "#shop",    sub: ["Electronics","Grocery","Clothes","Accessories"] },
  { label: "Categories", href: "#cats",    sub: ["All","New Arrivals","Best Sellers","Deals"]     },
  { label: "Offers",     href: "#offers"                                  },
  { label: "Blog",       href: "#blog",    sub: ["Tech","Lifestyle","Food","Fashion"]              },
  { label: "Contact",    href: "#contact"                                 },
];

const CATEGORIES = [
  { name: "Electronics",   emoji: "💻", color: "#E8F4FD", accent: "#2196F3" },
  { name: "Grocery",       emoji: "🥦", color: "#E8F8E8", accent: "#4CAF50" },
  { name: "Clothes",       emoji: "👗", color: "#FDF0F8", accent: "#E91E8C" },
  { name: "Accessories",   emoji: "⌚", color: "#FFF8E8", accent: "#FF9800" },
  { name: "Footwear",      emoji: "👟", color: "#F0EBF8", accent: "#9C27B0" },
  { name: "Home & Garden", emoji: "🏡", color: "#FFF0E8", accent: "#FF5722" },
  { name: "Sports",        emoji: "⚽", color: "#E8F6FF", accent: "#03A9F4" },
  { name: "Beauty",        emoji: "💄", color: "#FFF0F5", accent: "#E91E63" },
];

const PRODUCTS = [
  { id:1,  name:"Apple iPhone 15 Pro",          cat:"Electronics", price:129999, old:139999, img:"https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&h=300&fit=crop", rating:4.8, reviews:2341, badge:"Hot",  color:"#FF5722" },
  { id:2,  name:"Sony WH-1000XM5 Headphones",  cat:"Electronics", price:24999,  old:34999,  img:"https://images.unsplash.com/photo-1583394838336-acd977736f90?w=300&h=300&fit=crop", rating:4.9, reviews:1892, badge:"Top",  color:"#2196F3" },
  { id:3,  name:"Levi's 511 Slim Fit Jeans",   cat:"Clothes",     price:3499,   old:5999,   img:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=300&h=300&fit=crop", rating:4.5, reviews:876,  badge:"Sale", color:"#9C27B0" },
  { id:4,  name:"Nike Air Max 270",            cat:"Footwear",    price:12995,  old:15995,  img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop", rating:4.7, reviews:1234, badge:"New",  color:"#FF9800" },
  { id:5,  name:"Organic Mixed Fruit Basket",  cat:"Grocery",     price:799,    old:999,    img:"https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=300&h=300&fit=crop", rating:4.6, reviews:543,  badge:"Fresh",color:"#4CAF50" },
  { id:6,  name:"Samsung 4K QLED TV 55\"",     cat:"Electronics", price:74999,  old:94999,  img:"https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=300&h=300&fit=crop", rating:4.7, reviews:987,  badge:"Deal", color:"#2196F3" },
  { id:7,  name:"Fossil Gen 6 Smartwatch",     cat:"Accessories", price:18999,  old:24999,  img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop", rating:4.4, reviews:654,  badge:"",     color:"#FF9800" },
  { id:8,  name:"Cotton Floral Kurti",         cat:"Clothes",     price:899,    old:1499,   img:"https://images.unsplash.com/photo-1583391733956-6c78276477e2?w=300&h=300&fit=crop", rating:4.3, reviews:321,  badge:"",     color:"#E91E8C" },
  { id:9,  name:"Fresh Organic Vegetables",    cat:"Grocery",     price:349,    old:499,    img:"https://images.unsplash.com/photo-1540420773420-3366772f4999?w=300&h=300&fit=crop", rating:4.8, reviews:876,  badge:"Fresh",color:"#4CAF50" },
  { id:10, name:"boAt Rockerz 450 Headset",   cat:"Electronics", price:1299,   old:2499,   img:"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop", rating:4.2, reviews:4321, badge:"",     color:"#607D8B" },
];

const BANNERS = [
  {
    tag: "100% Pure & Natural",
    title: "Fresh Mango Juice\nJust Fruit",
    price: "From ₹39.99",
    bg: "linear-gradient(135deg, #FFFBF0 0%, #FFF3D0 100%)",
    img: "https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?w=500&h=400&fit=crop",
    btn: "#3D8B37",
    accent: "#3D8B37",
  },
  {
    tag: "Weekend Special",
    title: "Latest Smartphones\nAt Best Prices",
    price: "From ₹9,999",
    bg: "linear-gradient(135deg, #E8F4FD 0%, #D0E8FF 100%)",
    img: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500&h=400&fit=crop",
    btn: "#1565C0",
    accent: "#1565C0",
  },
];

const FEATURES = [
  { icon: Truck,       title: "Free Delivery",    sub: "On orders above ₹499",   color: "#4CAF50" },
  { icon: Shield,      title: "Secure Payment",   sub: "100% safe transactions",  color: "#2196F3" },
  { icon: RefreshCw,   title: "Easy Returns",     sub: "30-day return policy",    color: "#FF9800" },
  { icon: Headphones,  title: "24/7 Support",     sub: "Dedicated customer care", color: "#9C27B0" },
];

const FILTER_TABS = ["All Product", "Electronics", "Grocery", "Clothes", "Accessories"];

// ─── HELPERS ──────────────────────────────────────────────────────────────────

const fmt = (n) => "₹" + n.toLocaleString("en-IN");
const disc = (p, o) => Math.round((1 - p / o) * 100);

// ─── SUB-COMPONENTS ───────────────────────────────────────────────────────────

function Stars({ rating }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1,2,3,4,5].map(i => (
        <Star key={i} size={11}
          fill={i <= Math.round(rating) ? "#FFB800" : "none"}
          color={i <= Math.round(rating) ? "#FFB800" : "#D1D5DB"}
          strokeWidth={1.5}
        />
      ))}
    </div>
  );
}

function ProductCard({ p, wishlist, toggleWish }) {
  const [inCart, setInCart] = useState(false);
  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 flex flex-col">
      <div className="relative overflow-hidden bg-gray-50">
        {p.badge && (
          <span className="absolute top-3 left-3 z-10 text-[10px] font-semibold px-2 py-0.5 rounded-full text-white"
            style={{ background: p.color }}>{p.badge}</span>
        )}
        {p.old && (
          <span className="absolute top-3 right-3 z-10 text-[10px] font-bold text-white bg-red-500 px-2 py-0.5 rounded-full">
            -{disc(p.price, p.old)}%
          </span>
        )}
        <button onClick={() => toggleWish(p.id)}
          className="absolute bottom-3 right-3 z-10 w-8 h-8 rounded-full bg-white shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-200 hover:scale-110">
          <Heart size={14} fill={wishlist.includes(p.id) ? "#EF4444" : "none"} color={wishlist.includes(p.id) ? "#EF4444" : "#9CA3AF"} />
        </button>
        <img src={p.img} alt={p.name} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-[11px] font-medium mb-1" style={{ color: p.color }}>{p.cat}</span>
        <p className="text-sm font-semibold text-gray-800 mb-2 line-clamp-2 leading-snug" style={{ fontFamily: "'DM Sans', sans-serif" }}>{p.name}</p>
        <div className="flex items-center gap-1.5 mb-3">
          <Stars rating={p.rating} />
          <span className="text-[10px] text-gray-400">({p.reviews.toLocaleString()})</span>
        </div>
        <div className="flex items-center justify-between mt-auto">
          <div>
            <span className="text-base font-bold text-gray-900">{fmt(p.price)}</span>
            {p.old && <span className="text-xs text-gray-400 line-through ml-1.5">{fmt(p.old)}</span>}
          </div>
          <button onClick={() => setInCart(p => !p)}
            className="w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 hover:scale-110"
            style={{ background: inCart ? "#3D8B37" : "#F0F7F0" }}>
            <ShoppingCart size={15} color={inCart ? "#fff" : "#3D8B37"} />
          </button>
        </div>
      </div>
    </div>
  );
}

// ─── MAIN COMPONENT ───────────────────────────────────────────────────────────

export default function HomePage() {
  const [mobileMenu, setMobileMenu] = useState(false);
  const [activeNav, setActiveNav]   = useState(null);
  const [wishlist, setWishlist]     = useState([]);
  const [filter, setFilter]         = useState("All Product");
  const [heroBanner, setHeroBanner] = useState(0);
  const [search, setSearch]         = useState("");

  const toggleWish = (id) =>
    setWishlist(p => p.includes(id) ? p.filter(i => i !== id) : [...p, id]);

  const filtered = filter === "All Product"
    ? PRODUCTS
    : PRODUCTS.filter(p => p.cat === filter);

  const banner = BANNERS[heroBanner];

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", background: "#F8F9FA" }} className="min-h-screen">

      {/* ── TOP BAR ─────────────────────────────────────────── */}
      <div className="text-white text-xs py-2 px-4 flex items-center justify-between" style={{ background: "#3D8B37" }}>
        <span>🎉 Special Offer! Get <strong>80% Off</strong> On Vegetables & Fresh Produce</span>
        <div className="flex items-center gap-4">
          <span className="flex items-center gap-1"><Phone size={11}/> 1-800-234-5678</span>
          <span>English ▾</span>
        </div>
      </div>

      {/* ── HEADER ──────────────────────────────────────────── */}
      <header className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center gap-6">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#3D8B37" }}>
              <span className="text-white text-lg">🌿</span>
            </div>
            <span className="text-2xl font-bold" style={{ fontFamily: "'Playfair Display', serif", color: "#1A1A1A" }}>
              Shop<span style={{ color: "#3D8B37" }}>Nest</span>
            </span>
          </Link>

          {/* Search */}
          <div className="flex-1 max-w-xl relative">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search} onChange={e => setSearch(e.target.value)}
              placeholder="Search for products, brands and more..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl text-sm outline-none border border-gray-200 focus:border-green-400 transition-colors"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3 ml-auto shrink-0">
            <Link to="/login" className="flex items-center gap-1.5 text-sm text-gray-700 hover:text-green-600 transition-colors">
              <User size={18}/> <span className="hidden md:block">Account</span>
            </Link>
            <button className="relative flex items-center gap-1.5 text-sm text-gray-700 hover:text-green-600 transition-colors">
              <Heart size={18}/>
              {wishlist.length > 0 && (
                <span className="absolute -top-1.5 -right-1.5 w-4 h-4 rounded-full text-[9px] text-white flex items-center justify-center" style={{ background: "#EF4444" }}>
                  {wishlist.length}
                </span>
              )}
            </button>
            <button className="relative flex items-center gap-2 text-sm font-medium text-white px-4 py-2 rounded-xl transition-all hover:opacity-90" style={{ background: "#3D8B37" }}>
              <ShoppingCart size={17}/>
              <span className="hidden md:block">Cart</span>
              <span className="bg-white text-xs font-bold rounded-full w-4 h-4 flex items-center justify-center" style={{ color: "#3D8B37" }}>3</span>
            </button>
            <button className="md:hidden" onClick={() => setMobileMenu(p => !p)}>
              {mobileMenu ? <X size={22}/> : <Menu size={22}/>}
            </button>
          </div>
        </div>

        {/* Nav */}
        <nav className="border-t border-gray-100 hidden md:block">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-0">
            {NAV_LINKS.map(link => (
              <div key={link.label} className="relative group">
                <button
                  onMouseEnter={() => setActiveNav(link.label)}
                  onMouseLeave={() => setActiveNav(null)}
                  className="flex items-center gap-1 px-4 py-3 text-sm font-medium text-gray-700 hover:text-green-600 transition-colors"
                >
                  {link.label}
                  {link.sub && <ChevronDown size={13} className="group-hover:rotate-180 transition-transform duration-200"/>}
                </button>
                {link.sub && activeNav === link.label && (
                  <div onMouseEnter={() => setActiveNav(link.label)} onMouseLeave={() => setActiveNav(null)}
                    className="absolute top-full left-0 bg-white rounded-xl shadow-xl border border-gray-100 py-2 min-w-[160px] z-50">
                    {link.sub.map(s => (
                      <a key={s} href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-green-50 hover:text-green-600 transition-colors">{s}</a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenu && (
          <div className="md:hidden border-t border-gray-100 bg-white px-4 pb-4">
            {NAV_LINKS.map(l => <a key={l.label} href={l.href} className="block py-2.5 text-sm border-b border-gray-50 text-gray-700">{l.label}</a>)}
            <div className="flex gap-2 mt-3">
              <Link to="/login"  className="flex-1 text-center py-2 text-sm border border-gray-200 rounded-xl text-gray-700">Login</Link>
              <Link to="/signup" className="flex-1 text-center py-2 text-sm text-white rounded-xl" style={{ background: "#3D8B37" }}>Sign Up</Link>
            </div>
          </div>
        )}
      </header>

      {/* ── HERO SECTION ────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

          {/* Main Banner */}
          <div className="lg:col-span-2 relative rounded-2xl overflow-hidden flex items-center min-h-[280px] md:min-h-[340px]" style={{ background: banner.bg }}>
            <div className="p-8 md:p-12 z-10 flex-1">
              <span className="text-xs font-semibold tracking-widest uppercase mb-3 block" style={{ color: banner.accent }}>{banner.tag}</span>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-2" style={{ fontFamily: "'Playfair Display', serif", whiteSpace: "pre-line" }}>
                {banner.title}
              </h1>
              <p className="text-sm text-gray-500 mb-5">{banner.price}</p>
              <button className="flex items-center gap-2 text-white text-sm font-semibold px-6 py-3 rounded-xl hover:opacity-90 transition-all hover:gap-3" style={{ background: banner.btn }}>
                Shop Now <ArrowRight size={15}/>
              </button>
            </div>
            <img src={banner.img} alt="hero" className="absolute right-0 bottom-0 h-full w-auto object-cover opacity-80 max-w-[45%]" />

            {/* Dots */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {BANNERS.map((_, i) => (
                <button key={i} onClick={() => setHeroBanner(i)}
                  className="rounded-full transition-all duration-300"
                  style={{ width: i === heroBanner ? 20 : 8, height: 8, background: i === heroBanner ? banner.btn : "#D1D5DB" }}
                />
              ))}
            </div>
          </div>

          {/* Side Banners */}
          <div className="flex flex-col gap-4">
            <div className="rounded-2xl p-5 flex items-center justify-between min-h-[120px] relative overflow-hidden" style={{ background: "linear-gradient(135deg, #E8F8E8, #C8ECC8)" }}>
              <div>
                <p className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>40% <span className="text-green-600">Off</span></p>
                <p className="text-sm font-semibold text-gray-700">Everyday Fresh</p>
                <p className="text-xs text-gray-500">On all Weekend Sales</p>
              </div>
              <img src="https://images.unsplash.com/photo-1518843875459-f738682238a6?w=150&h=120&fit=crop" className="h-20 w-20 object-cover rounded-xl" alt="" />
            </div>
            <div className="rounded-2xl p-5 flex items-center justify-between min-h-[120px] relative overflow-hidden" style={{ background: "linear-gradient(135deg, #1A1A2E, #16213E)" }}>
              <div>
                <p className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', serif" }}>20% <span style={{ color: "#4CAF50" }}>Off</span></p>
                <p className="text-sm font-semibold text-white">Healthy Food</p>
                <p className="text-xs text-gray-400">Start from ₹35.00</p>
              </div>
              <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=150&h=120&fit=crop" className="h-20 w-20 object-cover rounded-xl opacity-80" alt="" />
            </div>
            <div className="rounded-2xl p-5 flex items-center justify-between min-h-[100px] relative overflow-hidden" style={{ background: "linear-gradient(135deg, #FFF0E8, #FFE4D0)" }}>
              <div>
                <p className="text-xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>New <span style={{ color: "#FF5722" }}>Arrivals</span></p>
                <p className="text-xs text-gray-500">Electronics & Gadgets</p>
              </div>
              <img src="https://images.unsplash.com/photo-1585386959984-a4155224a1ad?w=150&h=120&fit=crop" className="h-16 w-16 object-cover rounded-xl" alt="" />
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ────────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {FEATURES.map(({ icon: Icon, title, sub, color }) => (
            <div key={title} className="bg-white rounded-2xl p-4 flex items-center gap-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" style={{ background: color + "20" }}>
                <Icon size={18} color={color} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-800">{title}</p>
                <p className="text-xs text-gray-500">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── SHOP BY CATEGORY ────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <h2 className="text-2xl font-bold text-center mb-6 text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
          Shop by <span style={{ color: "#3D8B37" }}>Category</span>
        </h2>
        <div className="grid grid-cols-4 md:grid-cols-8 gap-4">
          {CATEGORIES.map(({ name, emoji, color, accent }) => (
            <button key={name} className="flex flex-col items-center gap-2 group">
              <div className="w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-2xl md:text-3xl transition-all duration-200 group-hover:scale-110 group-hover:shadow-lg"
                style={{ background: color, border: `2px solid ${accent}20` }}>
                {emoji}
              </div>
              <span className="text-xs font-medium text-gray-700 text-center group-hover:text-green-600 transition-colors">{name}</span>
            </button>
          ))}
        </div>
      </section>

      {/* ── FEATURED PRODUCTS ───────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            <Flame size={22} className="inline mr-2" style={{ color: "#FF5722" }} />
            Featured <span style={{ color: "#3D8B37" }}>Products</span>
          </h2>
          <div className="flex items-center gap-2 flex-wrap">
            {FILTER_TABS.map(tab => (
              <button key={tab} onClick={() => setFilter(tab)}
                className="text-xs px-3 py-1.5 rounded-full font-medium transition-all duration-200"
                style={{
                  background: filter === tab ? "#3D8B37" : "#F3F4F6",
                  color:      filter === tab ? "#fff"     : "#6B7280",
                }}>
                {tab}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {filtered.slice(0, 10).map(p => (
            <ProductCard key={p.id} p={p} wishlist={wishlist} toggleWish={toggleWish} />
          ))}
        </div>
      </section>

      {/* ── MID BANNERS ─────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-2xl p-8 relative overflow-hidden flex items-center min-h-[180px]" style={{ background: "linear-gradient(135deg, #FF9800, #F57C00)" }}>
            <div className="z-10">
              <p className="text-white text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Fresh Vegetable &</p>
              <p className="text-white text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Fruit Basket</p>
              <p className="text-orange-100 text-xs mb-4">Fresh Picked to table</p>
              <button className="bg-white text-orange-600 text-xs font-bold px-5 py-2 rounded-xl hover:opacity-90 transition flex items-center gap-1">
                Shop Now <ArrowRight size={12}/>
              </button>
            </div>
            <img src="https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=300&h=200&fit=crop" className="absolute right-0 h-full object-cover opacity-60 max-w-[45%]" alt="" />
          </div>
          <div className="rounded-2xl p-8 relative overflow-hidden flex items-center min-h-[180px]" style={{ background: "linear-gradient(135deg, #1A1A2E, #16213E)" }}>
            <div className="z-10">
              <p className="text-white text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>Best Cuisine From the</p>
              <p className="text-white text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>sea of <span style={{ color: "#4CAF50" }}>America</span></p>
              <p className="text-gray-400 text-xs mb-4">Premium seafood available everyday!</p>
              <button className="text-white text-xs font-bold px-5 py-2 rounded-xl hover:opacity-90 transition flex items-center gap-1" style={{ background: "#4CAF50" }}>
                Explore <ArrowRight size={12}/>
              </button>
            </div>
            <img src="https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=300&h=200&fit=crop" className="absolute right-0 h-full object-cover opacity-40 max-w-[45%]" alt="" />
          </div>
        </div>
      </section>

      {/* ── BEST SELLERS ────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900" style={{ fontFamily: "'Playfair Display', serif" }}>
            <Zap size={22} className="inline mr-2" style={{ color: "#FFB800" }} />
            Best <span style={{ color: "#3D8B37" }}>Sellers</span>
          </h2>
          <button className="flex items-center gap-1 text-sm text-green-600 font-medium hover:gap-2 transition-all">
            View All <ArrowRight size={15}/>
          </button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {[...PRODUCTS].sort((a,b) => b.reviews - a.reviews).slice(0,5).map(p => (
            <ProductCard key={p.id} p={p} wishlist={wishlist} toggleWish={toggleWish} />
          ))}
        </div>
      </section>

      {/* ── DEAL OF THE MONTH ────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <div className="rounded-2xl overflow-hidden" style={{ background: "linear-gradient(135deg, #E8F8E8 0%, #F0FFF0 100%)" }}>
          <div className="p-8 md:p-12 text-center">
            <span className="text-xs font-bold tracking-widest uppercase text-green-600 bg-green-100 px-3 py-1 rounded-full">Limited Time</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-4 mb-2" style={{ fontFamily: "'Playfair Display', serif" }}>
              Deal of the <span style={{ color: "#3D8B37" }}>Month</span>
            </h2>
            <p className="text-gray-500 text-sm mb-8">Grab these amazing offers before they expire!</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {PRODUCTS.filter(p => p.badge === "Sale" || p.badge === "Deal" || p.badge === "Hot").slice(0,2).map(p => (
                <div key={p.id} className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition-shadow">
                  <img src={p.img} alt={p.name} className="w-20 h-20 object-cover rounded-xl" />
                  <div className="flex-1 text-left">
                    <span className="text-xs font-medium" style={{ color: p.color }}>{p.cat}</span>
                    <p className="text-sm font-semibold text-gray-800 mt-0.5">{p.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-base font-bold text-gray-900">{fmt(p.price)}</span>
                      <span className="text-xs text-gray-400 line-through">{fmt(p.old)}</span>
                    </div>
                    <button className="mt-2 text-xs font-semibold text-white px-4 py-1.5 rounded-lg" style={{ background: "#3D8B37" }}>
                      Add to Cart
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ──────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto px-4 pb-10">
        <div className="rounded-2xl p-8 md:p-12 text-center text-white relative overflow-hidden" style={{ background: "linear-gradient(135deg, #2E7D32, #1B5E20)" }}>
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)", backgroundSize: "40px 40px" }}/>
          <h2 className="text-2xl md:text-3xl font-bold mb-2 relative z-10" style={{ fontFamily: "'Playfair Display', serif" }}>
            Subscribe & Save Big!
          </h2>
          <p className="text-green-200 text-sm mb-6 relative z-10">Get exclusive deals, early access to sales, and personalized offers.</p>
          <div className="flex gap-3 max-w-md mx-auto relative z-10">
            <input placeholder="Enter your email address" className="flex-1 px-4 py-3 rounded-xl text-gray-800 text-sm outline-none" />
            <button className="px-6 py-3 bg-yellow-400 text-gray-900 font-bold rounded-xl text-sm hover:bg-yellow-300 transition whitespace-nowrap">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      {/* ── FOOTER ──────────────────────────────────────────── */}
      <footer className="bg-gray-900 text-white pt-12 pb-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-2xl">🌿</span>
                <span className="text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>Shop<span style={{ color: "#4CAF50" }}>Nest</span></span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">Your one-stop destination for everything from fresh groceries to the latest electronics.</p>
              <div className="flex gap-3">
                {[].map((Icon, i) => (
                  <button key={i} className="w-8 h-8 rounded-lg flex items-center justify-center bg-gray-800 hover:bg-green-600 transition-colors">
                    <Icon size={14}/>
                  </button>
                ))}
              </div>
            </div>
            {[
              { title: "Quick Links", links: ["Home","About Us","Shop","Deals","Blog","Contact"] },
              { title: "Categories",  links: ["Electronics","Grocery","Clothes","Accessories","Footwear","Sports"] },
              { title: "Support",     links: ["Help Center","Track Order","Returns","Shipping Info","Privacy Policy","Terms"] },
            ].map(col => (
              <div key={col.title}>
                <h4 className="font-semibold mb-4 text-sm">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map(l => (
                    <li key={l}><a href="#" className="text-gray-400 text-sm hover:text-green-400 transition-colors">{l}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-800 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-xs">© 2025 ShopNest. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <span className="text-gray-500 text-xs">We accept:</span>
              {["💳 Visa","💳 Mastercard","📱 UPI","🏦 Net Banking"].map(m => (
                <span key={m} className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded">{m}</span>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

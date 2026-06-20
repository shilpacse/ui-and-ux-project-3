import { useState, useRef, useCallback } from "react";
import { motion } from "motion/react";
import {
  Search, MapPin, ShoppingBag, ArrowRight, Zap, Shield, Truck,
  Plus, Minus, CheckCircle, Phone, UtensilsCrossed, Heart,
  Filter, ChevronRight, Star, Clock, Package
} from "lucide-react";

// ─── Screen Mockups ────────────────────────────────────────────────────────────

function RestaurantListScreen() {
  return (
    <div className="h-full bg-[#0D0D14] flex flex-col text-white overflow-hidden">
      <div className="px-3 pt-8 pb-2 flex items-center justify-between">
        <div>
          <div className="flex items-center gap-1 text-[#FF4B26] text-[9px] font-medium">
            <MapPin size={7} fill="currentColor" /> Brooklyn, NY
          </div>
          <p className="text-[11px] font-bold mt-0.5" style={{ fontFamily: "var(--font-display)" }}>
            Good evening 👋
          </p>
        </div>
        <div className="w-6 h-6 rounded-full bg-[#FF4B26] flex items-center justify-center text-[8px] font-bold">A</div>
      </div>
      <div className="px-3 mb-2">
        <div className="bg-[#1A1A24] rounded-xl px-2.5 py-1.5 flex items-center gap-1.5">
          <Search size={9} className="text-gray-500" />
          <span className="text-[9px] text-gray-500">Search food or restaurant…</span>
        </div>
      </div>
      <div className="px-3 flex gap-1.5 mb-2 overflow-hidden">
        {["🍔 Burgers", "🍕 Pizza", "🍣 Sushi", "🍜 Noodles"].map((cat, i) => (
          <span key={cat} className={`text-[8px] px-2 py-0.5 rounded-full whitespace-nowrap flex-shrink-0 ${i === 0 ? "bg-[#FF4B26] text-white" : "bg-[#1A1A24] text-gray-400"}`}>{cat}</span>
        ))}
      </div>
      <div className="px-3 flex-1 space-y-2 overflow-hidden">
        {[
          { name: "The Burger Joint", tag: "American · $", rating: "4.8", time: "18", img: "1568901346375-23c9450c58cd", fee: "Free delivery" },
          { name: "Napoli Pizza", tag: "Italian · $$", rating: "4.9", time: "22", img: "1565299624946-b28f40a0ae38", fee: "Free delivery" },
          { name: "Sakura Sushi", tag: "Japanese · $$", rating: "4.7", time: "30", img: "1563379926898-05f4575a45d8", fee: "$1.49" },
        ].map((r) => (
          <div key={r.name} className="bg-[#1A1A24] rounded-xl overflow-hidden flex gap-2 p-2">
            <div className="w-10 h-10 rounded-lg overflow-hidden flex-shrink-0 bg-[#252534]">
              <img src={`https://images.unsplash.com/photo-${r.img}?w=80&h=80&fit=crop&auto=format`} alt={r.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-semibold truncate">{r.name}</p>
              <p className="text-[7px] text-gray-500">{r.tag}</p>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[7px] text-yellow-400">★ {r.rating}</span>
                <span className="text-[7px] text-gray-500">{r.time} min</span>
                <span className="text-[7px] text-[#FF4B26]">{r.fee}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FoodSearchScreen() {
  return (
    <div className="h-full bg-[#0D0D14] flex flex-col text-white overflow-hidden">
      <div className="px-3 pt-8 pb-2">
        <p className="text-[11px] font-bold mb-2" style={{ fontFamily: "var(--font-display)" }}>Discover</p>
        <div className="bg-[#FF4B26]/15 border border-[#FF4B26]/30 rounded-xl px-2.5 py-1.5 flex items-center gap-1.5">
          <Search size={9} className="text-[#FF4B26]" />
          <span className="text-[9px] text-[#FF8060]">spicy chicken…</span>
          <div className="ml-auto w-5 h-5 rounded-lg bg-[#FF4B26] flex items-center justify-center">
            <Filter size={8} className="text-white" />
          </div>
        </div>
      </div>
      <div className="px-3 mb-2">
        <p className="text-[8px] text-gray-500 mb-1.5 font-medium">Categories</p>
        <div className="grid grid-cols-3 gap-1.5">
          {[
            { emoji: "🍔", label: "Burgers", bg: "bg-amber-950/60" },
            { emoji: "🍕", label: "Pizza", bg: "bg-red-950/60" },
            { emoji: "🍣", label: "Sushi", bg: "bg-blue-950/60" },
            { emoji: "🌮", label: "Tacos", bg: "bg-green-950/60" },
            { emoji: "🍜", label: "Noodles", bg: "bg-yellow-950/60" },
            { emoji: "🍰", label: "Desserts", bg: "bg-pink-950/60" },
          ].map((c) => (
            <div key={c.label} className={`${c.bg} rounded-xl p-1.5 flex flex-col items-center gap-0.5 border border-white/5`}>
              <span className="text-sm">{c.emoji}</span>
              <span className="text-[7px] text-gray-400">{c.label}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="px-3">
        <p className="text-[8px] text-gray-500 mb-1.5 font-medium">Trending Near You</p>
        <div className="flex gap-2 overflow-hidden">
          {[
            { name: "Crispy Wings", img: "1527477396000-e27163b481c2" },
            { name: "Truffle Burger", img: "1568901346375-23c9450c58cd" },
            { name: "Pad Thai", img: "1557872943-16a5ac26437e" },
          ].map((item) => (
            <div key={item.name} className="flex-shrink-0 bg-[#1A1A24] rounded-xl p-1.5 w-20 border border-white/5">
              <div className="w-full h-10 bg-[#252534] rounded-lg mb-1 overflow-hidden">
                <img src={`https://images.unsplash.com/photo-${item.img}?w=80&h=60&fit=crop&auto=format`} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-[7px] font-medium text-center truncate">{item.name}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function MenuDetailsScreen() {
  return (
    <div className="h-full bg-[#0D0D14] flex flex-col text-white overflow-hidden">
      <div className="relative h-28 flex-shrink-0">
        <img src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300&h=200&fit=crop&auto=format" alt="Smash Burger Deluxe" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D14] via-transparent to-transparent" />
        <div className="absolute top-9 left-3 bg-black/50 backdrop-blur-sm rounded-full p-1">
          <ChevronRight size={9} className="rotate-180 text-white" />
        </div>
        <div className="absolute top-9 right-3 bg-[#FF4B26] rounded-full p-1.5">
          <Heart size={8} className="text-white" fill="white" />
        </div>
      </div>
      <div className="px-3 pt-1.5 flex-1 flex flex-col overflow-hidden">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1">
            <h3 className="text-[11px] font-bold leading-tight" style={{ fontFamily: "var(--font-display)" }}>Smash Burger Deluxe</h3>
            <p className="text-[7px] text-gray-400 mt-0.5">Double patty, caramelized onions, special sauce</p>
          </div>
          <p className="text-[13px] font-bold text-[#FF4B26] flex-shrink-0">$14.99</p>
        </div>
        <div className="flex items-center gap-3 mt-1.5">
          <span className="text-[8px] text-yellow-400">★★★★★ <span className="text-gray-500 text-[7px]">4.9 (840)</span></span>
          <div className="flex items-center gap-1 text-[7px] text-gray-500"><Clock size={7} /> 15–20 min</div>
        </div>
        <div className="mt-2 bg-[#1A1A24] rounded-xl p-2 border border-white/5 flex-shrink-0">
          <p className="text-[8px] font-semibold mb-1">Customise</p>
          {["No onions", "Extra sauce", "Gluten-free bun"].map((opt) => (
            <div key={opt} className="flex items-center justify-between py-0.5">
              <span className="text-[7px] text-gray-400">{opt}</span>
              <div className="w-3 h-3 rounded border border-gray-600" />
            </div>
          ))}
        </div>
        <div className="mt-auto pb-2 flex items-center gap-2 flex-shrink-0">
          <div className="flex items-center bg-[#1A1A24] rounded-xl px-2 py-1.5 gap-2 border border-white/5">
            <button className="w-4 h-4 bg-[#252534] rounded-full flex items-center justify-center"><Minus size={7} /></button>
            <span className="text-[9px] font-bold">1</span>
            <button className="w-4 h-4 bg-[#FF4B26] rounded-full flex items-center justify-center"><Plus size={7} /></button>
          </div>
          <button className="flex-1 bg-[#FF4B26] rounded-xl py-1.5 text-[8px] font-bold text-center">
            Add to Cart · $14.99
          </button>
        </div>
      </div>
    </div>
  );
}

function CartScreen() {
  return (
    <div className="h-full bg-[#0D0D14] flex flex-col text-white overflow-hidden">
      <div className="px-3 pt-8 pb-2 flex items-center gap-2 flex-shrink-0">
        <ShoppingBag size={10} className="text-[#FF4B26]" />
        <p className="text-[11px] font-bold" style={{ fontFamily: "var(--font-display)" }}>Your Cart</p>
        <span className="ml-auto text-[8px] text-gray-500">The Burger Joint</span>
      </div>
      <div className="px-3 flex-1 space-y-2 overflow-hidden">
        {[
          { name: "Smash Burger Deluxe", price: 14.99, qty: 1 },
          { name: "Loaded Fries", price: 6.99, qty: 2 },
          { name: "Chocolate Shake", price: 5.99, qty: 1 },
        ].map((item) => (
          <div key={item.name} className="bg-[#1A1A24] rounded-xl p-2 flex items-center gap-2 border border-white/5">
            <div className="flex items-center bg-[#252534] rounded-lg">
              <button className="w-5 h-5 flex items-center justify-center text-gray-400"><Minus size={7} /></button>
              <span className="text-[8px] font-bold w-4 text-center">{item.qty}</span>
              <button className="w-5 h-5 flex items-center justify-center text-[#FF4B26]"><Plus size={7} /></button>
            </div>
            <p className="text-[9px] flex-1 truncate">{item.name}</p>
            <p className="text-[9px] font-semibold">${(item.price * item.qty).toFixed(2)}</p>
          </div>
        ))}
      </div>
      <div className="px-3 py-2 bg-[#111118] border-t border-white/5 flex-shrink-0">
        <div className="space-y-1 mb-2">
          <div className="flex justify-between text-[8px] text-gray-500"><span>Subtotal</span><span>$33.96</span></div>
          <div className="flex justify-between text-[8px] text-gray-500"><span>Delivery</span><span className="text-green-400">FREE</span></div>
          <div className="flex justify-between text-[9px] font-bold"><span>Total</span><span className="text-[#FF4B26]">$33.96</span></div>
        </div>
        <button className="w-full bg-[#FF4B26] rounded-xl py-2 text-[9px] font-bold">Proceed to Checkout</button>
      </div>
    </div>
  );
}

function PaymentScreen() {
  return (
    <div className="h-full bg-[#0D0D14] flex flex-col text-white overflow-hidden">
      <div className="px-3 pt-8 pb-2 flex-shrink-0">
        <p className="text-[11px] font-bold" style={{ fontFamily: "var(--font-display)" }}>Payment</p>
        <p className="text-[8px] text-gray-500 mt-0.5">Choose your payment method</p>
      </div>
      <div className="px-3 flex-1 space-y-1.5 overflow-hidden">
        {[
          { label: "Apple Pay", sub: "Touch ID required", icon: "🍎", active: true },
          { label: "Credit Card", sub: "•••• •••• •••• 4242", icon: "💳", active: false },
          { label: "Google Pay", sub: "Pay quickly & securely", icon: "G", active: false },
        ].map((m) => (
          <div key={m.label} className={`rounded-xl p-2.5 flex items-center gap-2.5 border ${m.active ? "bg-[#FF4B26]/10 border-[#FF4B26]/40" : "bg-[#1A1A24] border-white/5"}`}>
            <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-sm flex-shrink-0 ${m.active ? "bg-[#FF4B26]" : "bg-[#252534]"}`}>{m.icon}</div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-semibold">{m.label}</p>
              <p className="text-[7px] text-gray-500 truncate">{m.sub}</p>
            </div>
            <div className={`w-3 h-3 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${m.active ? "border-[#FF4B26]" : "border-gray-600"}`}>
              {m.active && <div className="w-1.5 h-1.5 rounded-full bg-[#FF4B26]" />}
            </div>
          </div>
        ))}
        <div className="bg-[#1A1A24] rounded-xl p-2.5 border border-white/5">
          <p className="text-[8px] text-gray-500 mb-1.5">Promo code</p>
          <div className="flex gap-1.5">
            <div className="flex-1 bg-[#252534] rounded-lg px-2 py-1 text-[8px] text-gray-400">FEAST20</div>
            <button className="bg-[#FF4B26] rounded-lg px-2 py-1 text-[8px] font-bold">Apply</button>
          </div>
        </div>
      </div>
      <div className="px-3 py-2 flex-shrink-0">
        <div className="flex justify-between text-[9px] font-bold mb-1.5">
          <span>Total to pay</span><span className="text-[#FF4B26]">$27.16</span>
        </div>
        <button className="w-full bg-[#FF4B26] rounded-xl py-2 text-[9px] font-bold flex items-center justify-center gap-1.5">
          <CheckCircle size={9} /> Pay Now
        </button>
      </div>
    </div>
  );
}

function TrackingScreen() {
  return (
    <div className="h-full bg-[#0D0D14] flex flex-col text-white overflow-hidden">
      <div className="px-3 pt-8 pb-2 flex items-center justify-between flex-shrink-0">
        <p className="text-[11px] font-bold" style={{ fontFamily: "var(--font-display)" }}>Live Tracking</p>
        <div className="flex items-center gap-1 text-[8px] text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">
          <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />On the way
        </div>
      </div>
      <div className="mx-3 h-28 bg-[#12121C] rounded-xl overflow-hidden relative flex-shrink-0 border border-white/5">
        <svg className="w-full h-full opacity-25" viewBox="0 0 200 120">
          <line x1="0" y1="60" x2="200" y2="60" stroke="#334155" strokeWidth="10" />
          <line x1="100" y1="0" x2="100" y2="120" stroke="#334155" strokeWidth="6" />
          <line x1="40" y1="0" x2="40" y2="120" stroke="#334155" strokeWidth="4" />
          <line x1="160" y1="0" x2="160" y2="120" stroke="#334155" strokeWidth="4" />
          <line x1="0" y1="30" x2="200" y2="30" stroke="#334155" strokeWidth="4" />
          <line x1="0" y1="90" x2="200" y2="90" stroke="#334155" strokeWidth="4" />
        </svg>
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 200 120">
          <path d="M 30 95 L 30 60 L 145 60 L 145 38" stroke="#FF4B26" strokeWidth="2.5" fill="none" strokeDasharray="5,3" strokeLinecap="round" />
          <circle cx="30" cy="95" r="5" fill="#FF4B26" opacity="0.7" />
          <circle cx="145" cy="38" r="5" fill="#22c55e" />
          <circle cx="95" cy="60" r="7" fill="#FF4B26" />
          <circle cx="95" cy="60" r="12" fill="none" stroke="#FF4B26" strokeWidth="1.5" opacity="0.4" />
          <text x="90" y="63.5" fill="white" fontSize="8">🛵</text>
        </svg>
        <div className="absolute bottom-1.5 left-1.5 bg-black/60 backdrop-blur-sm rounded-lg px-1.5 py-0.5">
          <span className="text-[7px] text-[#FF4B26] font-bold">ETA: 8 min</span>
        </div>
      </div>
      <div className="px-3 mt-2 flex-1 overflow-hidden">
        <div className="bg-[#1A1A24] rounded-xl p-2 flex items-center gap-2.5 mb-2 border border-white/5">
          <div className="w-7 h-7 bg-[#FF4B26] rounded-full flex items-center justify-center text-base flex-shrink-0">🏍</div>
          <div className="flex-1 min-w-0">
            <p className="text-[9px] font-semibold">Marcus R.</p>
            <p className="text-[7px] text-gray-500">Your delivery rider</p>
          </div>
          <div className="flex gap-1.5">
            <button className="w-6 h-6 bg-[#252534] rounded-full flex items-center justify-center"><Phone size={8} /></button>
            <button className="w-6 h-6 bg-[#252534] rounded-full flex items-center justify-center"><UtensilsCrossed size={8} /></button>
          </div>
        </div>
        <div className="space-y-2">
          {[
            { label: "Order confirmed", done: true, active: false },
            { label: "Preparing your food", done: true, active: false },
            { label: "Rider picked up", done: true, active: false },
            { label: "Arriving in 8 mins", done: false, active: true },
          ].map((step) => (
            <div key={step.label} className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${step.done ? "bg-green-400" : step.active ? "bg-[#FF4B26] animate-pulse" : "bg-[#252534]"}`} />
              <span className={`text-[8px] ${step.done ? "text-gray-500 line-through" : step.active ? "text-white font-semibold" : "text-gray-600"}`}>{step.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Phone Frame ───────────────────────────────────────────────────────────────

function PhoneFrame({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`relative rounded-[2.5rem] overflow-hidden ${className}`}
      style={{
        border: "3px solid rgba(255,255,255,0.10)",
        boxShadow: "0 0 0 1px rgba(255,255,255,0.04), 0 30px 80px rgba(0,0,0,0.6), 0 0 60px rgba(255,75,38,0.08)"
      }}
    >
      <div className="absolute top-0 left-0 right-0 flex justify-center z-10 pointer-events-none">
        <div className="w-20 h-5 bg-[#0D0D14] rounded-b-2xl" />
      </div>
      <div className="w-full h-full bg-[#0D0D14]">
        {children}
      </div>
    </div>
  );
}

// ─── Navbar ────────────────────────────────────────────────────────────────────

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 md:px-12 py-4" style={{ background: "rgba(9,9,14,0.85)", backdropFilter: "blur(20px)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 bg-[#FF4B26] rounded-xl flex items-center justify-center">
          <span className="text-white text-sm">🍔</span>
        </div>
        <span className="font-bold text-lg text-white" style={{ fontFamily: "var(--font-display)" }}>FeastFast</span>
      </div>
      <div className="hidden md:flex items-center gap-8">
        {["Features", "Screens", "How It Works", "Download"].map((link) => (
          <a key={link} href={`#${link.toLowerCase().replace(" ", "-")}`} className="text-sm text-[#8A8A9E] hover:text-white transition-colors">{link}</a>
        ))}
      </div>
      <button className="bg-[#FF4B26] text-white text-sm font-semibold px-5 py-2 rounded-xl hover:bg-[#e03d1a] transition-colors">
        Get the App
      </button>
    </nav>
  );
}

// ─── Hero ──────────────────────────────────────────────────────────────────────

function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: -8, y: 14 });

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * -18;
    const y = ((e.clientX - rect.left) / rect.width - 0.5) * 22;
    setTilt({ x, y });
  }, []);

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background glow blobs */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#FF4B26]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-[#FFB830]/10 rounded-full blur-[100px] pointer-events-none" />
      {/* Dot grid */}
      <div className="absolute inset-0 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)", backgroundSize: "32px 32px" }} />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        {/* Left: Copy */}
        <div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 bg-[#FF4B26]/10 border border-[#FF4B26]/25 rounded-full px-4 py-1.5 mb-6"
          >
            <span className="text-sm">🔥</span>
            <span className="text-[#FF8060] text-sm font-medium">#1 Food Delivery App in 40 Cities</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-6xl xl:text-7xl font-extrabold text-white leading-[1.05] tracking-tight mb-6"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Crave it.{" "}
            <span className="text-[#FF4B26]">Get it.</span>
            <br />In minutes.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-[#8A8A9E] leading-relaxed mb-8 max-w-md"
          >
            Over 2,000 restaurants at your fingertips. Real-time tracking, one-tap reorder, and delivery in under 25 minutes — or your next order's on us.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4 mb-10"
          >
            <button className="flex items-center gap-2.5 bg-[#FF4B26] text-white font-bold px-7 py-3.5 rounded-2xl hover:bg-[#e03d1a] transition-all hover:scale-[1.02] active:scale-[0.98]">
              Download Free <ArrowRight size={18} />
            </button>
            <button className="flex items-center gap-2.5 text-white font-semibold px-7 py-3.5 rounded-2xl border border-white/15 hover:border-white/30 hover:bg-white/5 transition-all">
              <span className="w-7 h-7 bg-white/10 rounded-full flex items-center justify-center">▶</span>
              Watch Demo
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex items-center gap-6"
          >
            <div className="flex -space-x-2">
              {["1529156615", "1531427672", "1544005861", "1488426802"].map((id) => (
                <div key={id} className="w-8 h-8 rounded-full border-2 border-[#09090E] overflow-hidden bg-[#1C1C26]">
                  <img src={`https://images.unsplash.com/photo-${id}?w=64&h=64&fit=crop&auto=format`} alt="User" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-yellow-400 text-sm">★★★★★</div>
              <p className="text-[#8A8A9E] text-xs mt-0.5">500k+ happy customers</p>
            </div>
          </motion.div>
        </div>

        {/* Right: 3D Phone */}
        <div
          ref={containerRef}
          className="relative flex justify-center items-center py-12"
          onMouseMove={handleMouseMove}
          onMouseLeave={() => setTilt({ x: -8, y: 14 })}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <motion.div
              animate={{ y: [0, -14, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
            >
              <div
                style={{
                  transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
                  transition: "transform 0.35s ease-out"
                }}
              >
                <PhoneFrame className="w-56 h-[460px]">
                  <RestaurantListScreen />
                </PhoneFrame>
              </div>
            </motion.div>
          </motion.div>

          {/* Glow under phone */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-48 h-20 bg-[#FF4B26]/25 blur-3xl rounded-full pointer-events-none" />

          {/* Floating badge 1 */}
          <motion.div
            animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
            transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            className="absolute right-4 top-20 bg-[#111118] border border-white/10 rounded-2xl px-3.5 py-2.5 shadow-xl"
          >
            <div className="flex items-center gap-2">
              <span className="text-xl">⚡</span>
              <div>
                <p className="text-[10px] font-bold text-white">Fast Delivery</p>
                <p className="text-[9px] text-[#FF4B26] font-medium">Avg 22 min</p>
              </div>
            </div>
          </motion.div>

          {/* Floating badge 2 */}
          <motion.div
            animate={{ y: [0, 10, 0], x: [0, -5, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
            className="absolute left-4 bottom-28 bg-[#111118] border border-white/10 rounded-2xl px-3.5 py-2.5 shadow-xl"
          >
            <div className="flex items-center gap-2">
              <span className="text-xl">⭐</span>
              <div>
                <p className="text-[10px] font-bold text-white">Top Rated</p>
                <p className="text-[9px] text-yellow-400 font-medium">4.9 / 5.0</p>
              </div>
            </div>
          </motion.div>

          {/* Floating badge 3 */}
          <motion.div
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
            className="absolute left-8 top-14 bg-[#FF4B26] rounded-2xl px-3 py-2 shadow-xl"
          >
            <p className="text-[9px] font-bold text-white">🍽 2,000+ Restaurants</p>
          </motion.div>

          {/* Floating badge 4 */}
          <motion.div
            animate={{ y: [0, 7, 0], x: [0, 3, 0] }}
            transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute right-6 bottom-20 bg-green-500/10 border border-green-500/30 rounded-2xl px-3 py-2 shadow-xl"
          >
            <p className="text-[9px] font-bold text-green-400">✓ Order confirmed!</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── Screens Showcase ──────────────────────────────────────────────────────────

const SCREENS = [
  {
    id: 0, name: "Restaurant List", icon: "🍽",
    desc: "Browse 2,000+ restaurants curated by cuisine, distance, and real ratings. Filter by dietary needs in one tap.",
    component: <RestaurantListScreen />,
  },
  {
    id: 1, name: "Food Search", icon: "🔍",
    desc: "Intelligent search that understands cravings. Find exactly what you want across all restaurants instantly.",
    component: <FoodSearchScreen />,
  },
  {
    id: 2, name: "Menu Details", icon: "📋",
    desc: "Stunning menu pages with allergen info, customisation options, and chef notes. Add to cart in one tap.",
    component: <MenuDetailsScreen />,
  },
  {
    id: 3, name: "Cart & Review", icon: "🛒",
    desc: "Review your order with ease. Adjust quantities, apply promo codes, and see the real total before checkout.",
    component: <CartScreen />,
  },
  {
    id: 4, name: "Payment", icon: "💳",
    desc: "Apple Pay, Google Pay, cards — pay your way. One-tap checkout with saved methods and promo codes.",
    component: <PaymentScreen />,
  },
  {
    id: 5, name: "Live Tracking", icon: "📍",
    desc: "Watch your food travel in real time. Chat with your rider, get ETA updates, and never wonder where it is.",
    component: <TrackingScreen />,
  },
];

function ScreensShowcase() {
  const [active, setActive] = useState(0);

  return (
    <section id="screens" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-[#FF4B26] font-semibold text-sm uppercase tracking-widest mb-3">App Screens</p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>
          Every screen, perfected.
        </h2>
        <p className="text-[#8A8A9E] mt-4 max-w-lg mx-auto">Six carefully crafted screens for a seamless journey from discovery to delivery.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px_1fr] gap-8 items-center">
        {/* Left tabs */}
        <div className="space-y-2 lg:text-right order-2 lg:order-1">
          {SCREENS.slice(0, 3).map((screen) => (
            <button
              key={screen.id}
              onClick={() => setActive(screen.id)}
              className={`w-full lg:ml-auto flex lg:flex-row-reverse items-center gap-3 px-4 py-3 rounded-2xl transition-all text-left lg:text-right ${active === screen.id ? "bg-[#FF4B26]/10 border border-[#FF4B26]/30" : "hover:bg-white/4 border border-transparent"}`}
            >
              <span className="text-2xl flex-shrink-0">{screen.icon}</span>
              <div>
                <p className={`text-sm font-semibold ${active === screen.id ? "text-white" : "text-[#8A8A9E]"}`}>{screen.name}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Center phone */}
        <div className="flex flex-col items-center order-1 lg:order-2">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 10, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <PhoneFrame className="w-56 h-[460px]">
              {SCREENS[active].component}
            </PhoneFrame>
          </motion.div>
          <div className="absolute -z-10 w-64 h-24 bg-[#FF4B26]/20 blur-3xl rounded-full mt-96 pointer-events-none" />
          <div className="mt-6 text-center max-w-xs">
            <p className="text-white font-semibold text-sm">{SCREENS[active].name}</p>
            <p className="text-[#8A8A9E] text-xs mt-1 leading-relaxed">{SCREENS[active].desc}</p>
          </div>
        </div>

        {/* Right tabs */}
        <div className="space-y-2 order-3">
          {SCREENS.slice(3, 6).map((screen) => (
            <button
              key={screen.id}
              onClick={() => setActive(screen.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${active === screen.id ? "bg-[#FF4B26]/10 border border-[#FF4B26]/30" : "hover:bg-white/4 border border-transparent"}`}
            >
              <span className="text-2xl flex-shrink-0">{screen.icon}</span>
              <div>
                <p className={`text-sm font-semibold ${active === screen.id ? "text-white" : "text-[#8A8A9E]"}`}>{screen.name}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Stats ─────────────────────────────────────────────────────────────────────

function StatsSection() {
  const stats = [
    { value: "500K+", label: "Happy Customers", emoji: "😊" },
    { value: "2,000+", label: "Restaurants", emoji: "🍽" },
    { value: "4.9 ★", label: "App Store Rating", emoji: "⭐" },
    { value: "<25 min", label: "Average Delivery", emoji: "⚡" },
  ];
  return (
    <section className="py-12 border-y border-white/6" style={{ background: "rgba(255,75,38,0.04)" }}>
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-3xl md:text-4xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>{s.value}</p>
              <p className="text-[#8A8A9E] text-sm mt-1">{s.emoji} {s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Features ─────────────────────────────────────────────────────────────────

function FeaturesSection() {
  const features = [
    {
      icon: <Zap size={22} />,
      title: "Lightning Fast",
      desc: "Real-time restaurant availability, instant order confirmation, and predictive ETAs powered by 50M+ delivery data points.",
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
    },
    {
      icon: <Truck size={22} />,
      title: "Live GPS Tracking",
      desc: "Watch your order move in real time on a live map. Know exactly when your rider picks up, and get SMS + push alerts.",
      color: "text-[#FF4B26]",
      bg: "bg-[#FF4B26]/10",
    },
    {
      icon: <Shield size={22} />,
      title: "Secure Payments",
      desc: "PCI-DSS Level 1 compliant. Apple Pay, Google Pay, cards, and cash — all protected by bank-grade encryption.",
      color: "text-green-400",
      bg: "bg-green-400/10",
    },
    {
      icon: <Star size={22} />,
      title: "Smart Reordering",
      desc: "One-tap reorder from your history. FeastFast learns your preferences and suggests meals before you even search.",
      color: "text-blue-400",
      bg: "bg-blue-400/10",
    },
    {
      icon: <Package size={22} />,
      title: "Order Scheduling",
      desc: "Plan ahead. Schedule orders up to 7 days in advance — perfect for office lunches or date nights.",
      color: "text-purple-400",
      bg: "bg-purple-400/10",
    },
    {
      icon: <Heart size={22} />,
      title: "Dietary Filters",
      desc: "Vegan, halal, gluten-free, nut-free — filter across all 2,000+ restaurants instantly. Never compromise.",
      color: "text-pink-400",
      bg: "bg-pink-400/10",
    },
  ];
  return (
    <section id="features" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <p className="text-[#FF4B26] font-semibold text-sm uppercase tracking-widest mb-3">Why FeastFast</p>
        <h2 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>
          Built for real cravings.
        </h2>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {features.map((f) => (
          <motion.div
            key={f.title}
            whileHover={{ y: -4, scale: 1.01 }}
            transition={{ duration: 0.2 }}
            className="bg-card border border-border rounded-3xl p-6 hover:border-white/15 transition-colors"
          >
            <div className={`w-11 h-11 ${f.bg} ${f.color} rounded-2xl flex items-center justify-center mb-4`}>{f.icon}</div>
            <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: "var(--font-display)" }}>{f.title}</h3>
            <p className="text-[#8A8A9E] text-sm leading-relaxed">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── How It Works ──────────────────────────────────────────────────────────────

function HowItWorksSection() {
  const steps = [
    { n: "01", icon: "🔍", title: "Discover & Search", desc: "Browse by cuisine, explore trending spots near you, or search exactly what you're craving. Our AI learns your taste." },
    { n: "02", icon: "🛒", title: "Order in One Tap", desc: "Customise your meal, apply promo codes, and checkout with saved payment. The whole thing takes under 60 seconds." },
    { n: "03", icon: "📍", title: "Track & Enjoy", desc: "Live GPS tracking keeps you in the loop. Your rider arrives, you eat. That's the whole story." },
  ];
  return (
    <section id="how-it-works" className="py-24 px-6 md:px-12" style={{ background: "rgba(255,255,255,0.02)" }}>
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-[#FF4B26] font-semibold text-sm uppercase tracking-widest mb-3">How It Works</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>
            From craving to doorstep.
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connector line */}
          <div className="hidden md:block absolute top-12 left-1/4 right-1/4 h-px bg-gradient-to-r from-[#FF4B26]/30 via-[#FF4B26]/60 to-[#FF4B26]/30" />
          {steps.map((step, i) => (
            <motion.div
              key={step.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="text-center relative"
            >
              <div className="w-20 h-20 bg-[#1C1C26] border border-[#FF4B26]/30 rounded-3xl flex items-center justify-center text-4xl mx-auto mb-4 relative">
                {step.icon}
                <span className="absolute -top-2 -right-2 bg-[#FF4B26] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">{i + 1}</span>
              </div>
              <h3 className="text-white font-bold text-xl mb-3" style={{ fontFamily: "var(--font-display)" }}>{step.title}</h3>
              <p className="text-[#8A8A9E] text-sm leading-relaxed max-w-xs mx-auto">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── Food Categories ───────────────────────────────────────────────────────────

function FoodCategoriesSection() {
  const cats = [
    { label: "Burgers", img: "1568901346375-23c9450c58cd", count: "340+ places" },
    { label: "Sushi", img: "1563379926898-05f4575a45d8", count: "180+ places" },
    { label: "Pizza", img: "1565299624946-b28f40a0ae38", count: "220+ places" },
    { label: "Salads", img: "1546069901-ba9599a7e63c", count: "150+ places" },
    { label: "Pasta", img: "1473093226795-af9932fe5856", count: "195+ places" },
    { label: "Desserts", img: "1551024601-bec78aea704b", count: "120+ places" },
  ];
  return (
    <section className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
      <div className="flex items-end justify-between mb-12">
        <div>
          <p className="text-[#FF4B26] font-semibold text-sm uppercase tracking-widest mb-2">Explore</p>
          <h2 className="text-4xl md:text-5xl font-extrabold text-white" style={{ fontFamily: "var(--font-display)" }}>
            What are you craving?
          </h2>
        </div>
        <button className="hidden md:flex items-center gap-2 text-[#FF4B26] font-semibold text-sm hover:gap-3 transition-all">
          View all <ArrowRight size={16} />
        </button>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {cats.map((c, i) => (
          <motion.div
            key={c.label}
            whileHover={{ scale: 1.02 }}
            transition={{ duration: 0.2 }}
            className={`relative overflow-hidden rounded-3xl cursor-pointer group ${i === 0 ? "md:row-span-2" : ""}`}
            style={{ height: i === 0 ? "auto" : "180px", minHeight: i === 0 ? "380px" : "180px" }}
          >
            <img
              src={`https://images.unsplash.com/photo-${c.img}?w=600&h=${i === 0 ? "800" : "400"}&fit=crop&auto=format`}
              alt={c.label}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="absolute bottom-4 left-4">
              <p className="text-white font-bold text-xl" style={{ fontFamily: "var(--font-display)" }}>{c.label}</p>
              <p className="text-[#FF8060] text-sm font-medium">{c.count}</p>
            </div>
            <div className="absolute top-3 right-3 w-8 h-8 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <ChevronRight size={14} className="text-white" />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ─── CTA ───────────────────────────────────────────────────────────────────────

function CTASection() {
  return (
    <section id="download" className="py-24 px-6 md:px-12">
      <div className="max-w-5xl mx-auto relative overflow-hidden rounded-3xl" style={{ background: "linear-gradient(135deg, #FF4B26 0%, #FF8030 50%, #FFB830 100%)" }}>
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(circle at 20% 50%, white 0%, transparent 50%), radial-gradient(circle at 80% 80%, white 0%, transparent 40%)" }} />
        <div className="relative z-10 p-12 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-white leading-tight" style={{ fontFamily: "var(--font-display)" }}>
              Ready to eat?<br />Download free.
            </h2>
            <p className="text-white/80 mt-3 text-lg max-w-sm">Join 500,000 food lovers who never settle for bad delivery again.</p>
          </div>
          <div className="flex flex-col sm:flex-row md:flex-col gap-3 flex-shrink-0">
            <button className="flex items-center gap-3 bg-black text-white font-semibold px-6 py-3.5 rounded-2xl hover:bg-gray-900 transition-colors">
              <span className="text-2xl">🍎</span>
              <div className="text-left">
                <p className="text-[10px] text-gray-400">Download on the</p>
                <p className="text-sm font-bold">App Store</p>
              </div>
            </button>
            <button className="flex items-center gap-3 bg-black text-white font-semibold px-6 py-3.5 rounded-2xl hover:bg-gray-900 transition-colors">
              <span className="text-2xl">▶</span>
              <div className="text-left">
                <p className="text-[10px] text-gray-400">Get it on</p>
                <p className="text-sm font-bold">Google Play</p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── Footer ────────────────────────────────────────────────────────────────────

function Footer() {
  return (
    <footer className="border-t border-white/6 py-10 px-6 md:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-[#FF4B26] rounded-xl flex items-center justify-center">
            <span className="text-white text-sm">🍔</span>
          </div>
          <span className="font-bold text-white" style={{ fontFamily: "var(--font-display)" }}>FeastFast</span>
        </div>
        <div className="flex flex-wrap justify-center gap-6 text-sm text-[#8A8A9E]">
          {["Privacy Policy", "Terms of Service", "Contact Us", "Careers", "Blog"].map((link) => (
            <a key={link} href="#" className="hover:text-white transition-colors">{link}</a>
          ))}
        </div>
        <p className="text-[#8A8A9E] text-xs">© 2026 FeastFast. All rights reserved.</p>
      </div>
    </footer>
  );
}

// ─── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <ScreensShowcase />
      <StatsSection />
      <FeaturesSection />
      <HowItWorksSection />
      <FoodCategoriesSection />
      <CTASection />
      <Footer />
    </div>
  );
}

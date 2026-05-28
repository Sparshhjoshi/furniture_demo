import { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, ChevronRight, Star, Package, Truck, RotateCcw, Shield, Play, Mail } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import { PRODUCTS, CATEGORIES, TESTIMONIALS } from '../data/mockData';

function formatPrice(n) { return '₹' + n.toLocaleString('en-IN'); }

// Countdown Timer
function Countdown() {
  const [time, setTime] = useState({ h: 11, m: 47, s: 32 });
  useEffect(() => {
    const t = setInterval(() => {
      setTime(prev => {
        let { h, m, s } = prev;
        s--; if (s < 0) { s = 59; m--; } if (m < 0) { m = 59; h--; } if (h < 0) { h = 23; m = 59; s = 59; }
        return { h, m, s };
      });
    }, 1000);
    return () => clearInterval(t);
  }, []);
  const pad = n => String(n).padStart(2, '0');
  return (
    <div className="flex items-center gap-2">
      {[['h', time.h], ['m', time.m], ['s', time.s]].map(([label, val]) => (
        <div key={label} className="flex flex-col items-center">
          <div className="w-14 h-14 bg-[#1C1008]/40 backdrop-blur-sm rounded-xl flex items-center justify-center border border-[#C9883A]/30">
            <span className="font-['Playfair_Display'] text-2xl font-bold text-white">{pad(val)}</span>
          </div>
          <span className="font-['Josefin_Sans'] text-[9px] tracking-widest uppercase text-[#EDE0CE]/70 mt-1">{label}</span>
        </div>
      ))}
    </div>
  );
}

// Testimonial Carousel
function TestimonialsSection() {
  const [idx, setIdx] = useState(0);
  return (
    <section className="py-20 linen-bg grain-overlay">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="text-center mb-14">
          <p className="font-['Josefin_Sans'] text-xs tracking-widest uppercase text-[#C9883A] mb-2">What Our Customers Say</p>
          <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-[#1C1008]">Loved By Thousands</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, i) => (
            <div key={t.id} className="bg-[#FDFAF6] rounded-2xl p-6 border border-[#EDE0CE] shadow-[var(--shadow-warm)] hover:shadow-[var(--shadow-warm-lg)] transition-all duration-300 hover:-translate-y-1">
              <div className="flex gap-1 mb-4">
                {[1,2,3,4,5].map(s => <Star key={s} size={14} className="star-filled fill-current" />)}
              </div>
              <p className="font-['Cormorant_Garamond'] text-lg text-[#3B1F0A] leading-relaxed mb-5 italic">"{t.review}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#C9883A] flex items-center justify-center font-['Josefin_Sans'] text-sm font-bold text-white">{t.avatar}</div>
                <div>
                  <p className="font-['DM_Sans'] text-sm font-semibold text-[#1C1008]">{t.name}</p>
                  <p className="font-['DM_Sans'] text-xs text-[#7A6652]">{t.location} · {t.product}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const heroRef = useRef(null);

  const featured = PRODUCTS.filter(p => p.tags?.includes('bestseller')).slice(0, 6);
  const newArrivals = PRODUCTS.filter(p => p.isNew).slice(0, 8);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <div className="pt-16 md:pt-20">
      {/* ── HERO ──────────────────────────────────────────── */}
      <section ref={heroRef} className="relative h-[90vh] min-h-[600px] flex items-center overflow-hidden">
        <div className="absolute inset-0 wood-grain-bg">
          <img
            src="https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=1800&q=80"
            alt="Luxury living room"
            className="w-full h-full object-cover opacity-60 mix-blend-multiply"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#1C1008]/80 via-[#1C1008]/50 to-transparent" />
        </div>

        {/* Bottom wood-grain strip */}
        <div className="absolute bottom-0 left-0 right-0 h-2 bg-gradient-to-r from-[#3B1F0A] via-[#C9883A] to-[#3B1F0A]" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-20">
          <div className="max-w-2xl">
            <p className="font-['Josefin_Sans'] text-xs tracking-[0.3em] uppercase text-[#C9883A] mb-4 animate-in fade-in slide-in-from-bottom-4 duration-700">Premium Handcrafted Furniture</p>
            <h1 className="font-['Playfair_Display'] text-4xl md:text-6xl lg:text-7xl font-bold text-[#FDFAF6] leading-[1.1] mb-6 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-100">
              Crafted for <span className="text-[#C9883A] italic">Living.</span><br />
              Designed for <span className="text-[#C9883A] italic">Life.</span>
            </h1>
            <p className="font-['Cormorant_Garamond'] text-xl md:text-2xl text-[#EDE0CE] mb-10 leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-700 delay-200">
              Discover furniture crafted from the world's finest materials — pieces that become the soul of your home.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 animate-in fade-in slide-in-from-bottom-4 duration-700 delay-300">
              <button
                onClick={() => navigate('/shop')}
                className="btn-amber px-8 py-4 rounded-xl text-white font-['DM_Sans'] font-semibold flex items-center justify-center gap-2"
              >
                Explore Collection <ArrowRight size={18} />
              </button>
              <button
                onClick={() => navigate('/about')}
                className="px-8 py-4 rounded-xl border-2 border-[#FDFAF6]/40 text-[#FDFAF6] font-['DM_Sans'] font-semibold hover:border-[#C9883A] hover:text-[#C9883A] transition-all flex items-center justify-center gap-2"
              >
                Our Story
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ── MARQUEE ───────────────────────────────────────── */}
      <div className="bg-[#3B1F0A] py-3 overflow-hidden">
        <div className="marquee-inner gap-0">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="flex items-center gap-6 px-6 flex-shrink-0">
              {['✦ Free Shipping on Orders Above ₹25,000', '✦ Handcrafted Quality', '✦ 5-Year Warranty', '✦ EMI Available', '✦ Easy Returns', '✦ 10,000+ Happy Customers'].map((text, j) => (
                <span key={j} className="font-['Josefin_Sans'] text-xs tracking-widest font-medium text-[#C9883A] uppercase whitespace-nowrap pr-8">{text}</span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ── CATEGORIES ────────────────────────────────────── */}
      <section className="py-20 bg-[#F5EFE6] grain-overlay">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="text-center mb-12">
            <p className="font-['Josefin_Sans'] text-xs tracking-widest uppercase text-[#C9883A] mb-2">Shop by Room</p>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-[#1C1008] mb-4">Find Your Perfect Space</h2>
            <p className="font-['DM_Sans'] text-[#7A6652] max-w-xl mx-auto">From intimate reading nooks to grand dining rooms — we have furniture for every corner of your home.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {CATEGORIES.map(cat => (
              <Link key={cat.id} to={`/shop/${cat.name.toLowerCase().replace(' ', '-')}`}
                className="group relative overflow-hidden rounded-2xl aspect-[3/4] cursor-pointer shadow-[var(--shadow-warm)] hover:shadow-[var(--shadow-warm-lg)] transition-all duration-400 hover:-translate-y-2">
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1C1008]/80 via-[#1C1008]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-['Playfair_Display'] text-white font-semibold text-sm leading-tight">{cat.name}</p>
                  <p className="font-['DM_Sans'] text-[#EDE0CE]/80 text-[11px] mt-0.5">{cat.count} pieces</p>
                </div>
                <div className="absolute top-3 right-3 w-7 h-7 rounded-full bg-[#C9883A]/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ChevronRight size={14} className="text-white" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED / BESTSELLERS ────────────────────────── */}
      <section className="py-20 bg-[#FDFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-['Josefin_Sans'] text-xs tracking-widest uppercase text-[#C9883A] mb-2">Top Picks</p>
              <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-[#1C1008]">Our Bestsellers</h2>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-1.5 font-['DM_Sans'] text-sm font-medium text-[#C9883A] hover:text-[#3B1F0A] transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          <div className="text-center mt-8 md:hidden">
            <Link to="/shop" className="inline-flex items-center gap-1.5 px-6 py-2.5 border border-[#C9883A] text-[#C9883A] rounded-xl font-['DM_Sans'] text-sm font-medium hover:bg-[#C9883A] hover:text-white transition-all">
              View All Products <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ── OFFER BANNER ──────────────────────────────────── */}
      <section className="relative overflow-hidden py-20 wood-grain-bg">
        <img src="https://images.unsplash.com/photo-1540518614846-7eded433c457?w=1600&q=80" alt="Offer" className="absolute inset-0 w-full h-full object-cover opacity-30 mix-blend-multiply" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1008]/90 to-[#3B1F0A]/80" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-10">
            <div className="text-center lg:text-left">
              <p className="font-['Josefin_Sans'] text-xs tracking-[0.3em] uppercase text-[#C9883A] mb-3">Limited Time Offer</p>
              <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#FDFAF6] mb-4">
                Up to <span className="text-[#C9883A]">40% Off</span><br />on Bedroom Sets
              </h2>
              <p className="font-['Cormorant_Garamond'] text-xl text-[#EDE0CE]/80 mb-6">Handcrafted beds, wardrobes & dressers — transform your sanctuary today.</p>
              <button onClick={() => navigate('/shop/bedroom')}
                className="btn-amber px-8 py-3.5 rounded-xl text-white font-['DM_Sans'] font-semibold inline-flex items-center gap-2">
                Shop Bedroom Sets <ArrowRight size={18} />
              </button>
            </div>
            <div className="flex flex-col items-center gap-3">
              <p className="font-['Josefin_Sans'] text-xs tracking-widest uppercase text-[#EDE0CE]/60">Offer ends in</p>
              <Countdown />
            </div>
          </div>
        </div>
      </section>

      {/* ── NEW ARRIVALS ──────────────────────────────────── */}
      <section className="py-20 bg-[#F5EFE6] grain-overlay">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="font-['Josefin_Sans'] text-xs tracking-widest uppercase text-[#C9883A] mb-2">Just Arrived</p>
              <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-[#1C1008]">New Arrivals</h2>
            </div>
            <Link to="/shop" className="hidden md:flex items-center gap-1.5 font-['DM_Sans'] text-sm font-medium text-[#C9883A] hover:text-[#3B1F0A] transition-colors">
              View All <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {newArrivals.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ─────────────────────────────────── */}
      <section className="py-20 bg-[#FDFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-14">
            <p className="font-['Josefin_Sans'] text-xs tracking-widest uppercase text-[#C9883A] mb-2">Our Promise</p>
            <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-[#1C1008]">Why LivingWithLuxe?</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Package, title: 'Handcrafted Quality', desc: 'Every piece is individually crafted by master artisans using time-honoured techniques and the finest materials.' },
              { icon: Truck, title: 'Free Delivery', desc: 'Complimentary white-glove delivery on all orders above ₹25,000. We deliver to 500+ cities across India.' },
              { icon: RotateCcw, title: 'Easy Returns', desc: '30-day hassle-free returns. If you\'re not completely satisfied, we\'ll make it right — no questions asked.' },
              { icon: Shield, title: '5-Year Warranty', desc: 'Every piece of furniture comes with a 5-year structural warranty. Quality you can count on for years to come.' },
            ].map((item, i) => (
              <div key={i} className="group p-6 rounded-2xl bg-[#EDE0CE]/50 border border-[#EDE0CE] hover:bg-[#C9883A]/5 hover:border-[#C9883A]/30 transition-all duration-300 text-center">
                <div className="w-14 h-14 rounded-2xl bg-[#3B1F0A] flex items-center justify-center mx-auto mb-5 group-hover:bg-[#C9883A] transition-colors duration-300 shadow-[var(--shadow-warm)]">
                  <item.icon size={24} className="text-[#C9883A] group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#1C1008] mb-3">{item.title}</h3>
                <p className="font-['DM_Sans'] text-sm text-[#7A6652] leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ──────────────────────────────────── */}
      <TestimonialsSection />

      {/* ── LOOKBOOK STRIP ────────────────────────────────── */}
      <section className="py-16 bg-[#FDFAF6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-8">
            <p className="font-['Josefin_Sans'] text-xs tracking-widest uppercase text-[#C9883A] mb-1">Tag us</p>
            <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#1C1008]">@LivingWithLuxe</h2>
          </div>
          <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
            {[
              'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&q=80',
              'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=400&q=80',
              'https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?w=400&q=80',
              'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&q=80',
              'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80',
              'https://images.unsplash.com/photo-1600210492493-0946911123ea?w=400&q=80',
            ].map((src, i) => (
              <div key={i} className="group relative aspect-square overflow-hidden rounded-xl cursor-pointer">
                <img src={src} alt={`Lookbook ${i+1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-[#1C1008]/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Play size={20} className="text-white" fill="currentColor" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── NEWSLETTER ────────────────────────────────────── */}
      <section className="py-20 linen-bg grain-overlay">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <p className="font-['Josefin_Sans'] text-xs tracking-widest uppercase text-[#C9883A] mb-3">Stay in the Loop</p>
          <h2 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-[#1C1008] mb-4">
            Join Our Design Community
          </h2>
          <p className="font-['DM_Sans'] text-[#7A6652] mb-8 leading-relaxed">
            Get exclusive access to new arrivals, design inspiration, and members-only offers delivered to your inbox.
          </p>
          {subscribed ? (
            <div className="p-5 bg-[#4A7C59]/10 border border-[#4A7C59]/30 rounded-2xl">
              <p className="font-['Playfair_Display'] text-lg font-semibold text-[#4A7C59]">✓ You're on the list!</p>
              <p className="font-['DM_Sans'] text-sm text-[#7A6652] mt-1">Thanks for subscribing. Watch your inbox for beautiful things.</p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex gap-3 max-w-md mx-auto">
              <div className="flex-1 relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#7A6652]" />
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
                  placeholder="Your email address"
                  className="w-full pl-10 pr-4 py-3.5 rounded-xl border border-[#EDE0CE] bg-white font-['DM_Sans'] text-sm text-[#1C1008] placeholder:text-[#7A6652] outline-none focus:border-[#C9883A] transition-colors shadow-sm" />
              </div>
              <button type="submit" className="btn-amber px-6 py-3.5 rounded-xl text-white font-['DM_Sans'] font-semibold whitespace-nowrap flex-shrink-0">
                Subscribe
              </button>
            </form>
          )}
          <p className="mt-4 font-['DM_Sans'] text-xs text-[#7A6652]">No spam, ever. Unsubscribe at any time.</p>
        </div>
      </section>
    </div>
  );
}

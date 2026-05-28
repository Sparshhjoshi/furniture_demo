import { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { Star, Heart, ShoppingBag, Truck, RotateCcw, Shield, Award, ChevronRight, Plus, Minus, MapPin, ChevronDown } from 'lucide-react';
import { PRODUCTS, REVIEWS } from '../data/mockData';
import { useCart } from '../contexts/CartContext';
import { useWishlist } from '../contexts/WishlistContext';
import { useToast } from '../contexts/ToastContext';
import ProductCard from '../components/ui/ProductCard';

function formatPrice(n) { return '₹' + n.toLocaleString('en-IN'); }

const TABS = ['Description', 'Specifications', 'Reviews'];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = PRODUCTS.find(p => p.id === +id);
  const { addItem } = useCart();
  const { toggleItem, isWishlisted } = useWishlist();
  const { toast } = useToast();

  const [mainImg, setMainImg] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product?.color?.[0] || '');
  const [qty, setQty] = useState(1);
  const [pincode, setPincode] = useState('');
  const [delivery, setDelivery] = useState(null);
  const [activeTab, setActiveTab] = useState('Description');

  if (!product) return (
    <div className="pt-32 text-center min-h-screen">
      <h2 className="font-['Playfair_Display'] text-2xl text-[#1C1008]">Product not found</h2>
      <button onClick={() => navigate('/shop')} className="mt-4 btn-amber px-6 py-2.5 rounded-xl text-white font-['DM_Sans'] text-sm">Browse Shop</button>
    </div>
  );

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const productReviews = REVIEWS.filter(r => r.productId === product.id);
  const discount = product.originalPrice > product.price ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    addItem(product, qty, selectedColor);
    toast.success(`${product.name} added to cart ✓`);
  };

  const checkDelivery = () => {
    if (pincode.length === 6) {
      const days = Math.floor(Math.random() * 4) + 3;
      const date = new Date(); date.setDate(date.getDate() + days);
      setDelivery({ date: date.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' }), free: true });
    }
  };

  const ratingBreakdown = [5, 4, 3, 2, 1].map(s => ({
    stars: s, count: productReviews.filter(r => Math.round(r.rating) === s).length,
    pct: productReviews.length ? Math.round(productReviews.filter(r => Math.round(r.rating) === s).length / productReviews.length * 100) : (s === 5 ? 68 : s === 4 ? 24 : s === 3 ? 5 : 2)
  }));

  const images = product.images?.length >= 4 ? product.images :
    [...(product.images || []), ...Array(4 - (product.images?.length || 0)).fill(product.images?.[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80')];

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#F5EFE6]">
      {/* Breadcrumb */}
      <div className="bg-[#EDE0CE] border-b border-[#D4C4B0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 font-['DM_Sans'] text-xs text-[#7A6652] flex-wrap">
          <Link to="/" className="hover:text-[#C9883A]">Home</Link>
          <ChevronRight size={12} />
          <Link to="/shop" className="hover:text-[#C9883A]">Shop</Link>
          <ChevronRight size={12} />
          <Link to={`/shop/${product.category.toLowerCase().replace(' ', '-')}`} className="hover:text-[#C9883A]">{product.category}</Link>
          <ChevronRight size={12} />
          <span className="text-[#3B1F0A] font-medium">{product.name}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Gallery */}
          <div>
            <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#EDE0CE] mb-3 shadow-[var(--shadow-warm-lg)]">
              <img src={images[mainImg]} alt={product.name} className="w-full h-full object-cover transition-all duration-500" />
              {discount > 0 && <span className="absolute top-4 left-4 px-3 py-1 bg-[#C9883A] text-white text-xs font-['Josefin_Sans'] font-semibold tracking-wider rounded-full">{discount}% OFF</span>}
            </div>
            <div className="flex gap-3">
              {images.slice(0, 4).map((img, i) => (
                <button key={i} onClick={() => setMainImg(i)}
                  className={`flex-1 aspect-square rounded-xl overflow-hidden border-2 transition-all ${mainImg === i ? 'border-[#C9883A]' : 'border-transparent hover:border-[#C9883A]/50'}`}>
                  <img src={img} alt={`View ${i+1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Info */}
          <div>
            <p className="font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#C9883A] mb-2">{product.category}</p>
            <h1 className="font-['Playfair_Display'] text-3xl md:text-4xl font-bold text-[#1C1008] mb-3">{product.name}</h1>

            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex">{[1,2,3,4,5].map(s => <Star key={s} size={16} className={s <= Math.round(product.rating) ? 'star-filled fill-current' : 'star-empty'} />)}</div>
              <span className="font-['DM_Sans'] text-sm font-semibold text-[#3B1F0A]">{product.rating}</span>
              <button className="font-['DM_Sans'] text-sm text-[#C9883A] hover:underline">{product.reviews} Reviews</button>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3 mb-4">
              <span className="font-['Playfair_Display'] text-3xl font-bold text-[#3B1F0A]">{formatPrice(product.price)}</span>
              {product.originalPrice > product.price && <span className="font-['DM_Sans'] text-lg text-[#7A6652] line-through">{formatPrice(product.originalPrice)}</span>}
            </div>

            {/* EMI */}
            <div className="mb-4 px-4 py-2.5 bg-[#C9883A]/10 border border-[#C9883A]/20 rounded-xl inline-flex gap-2 items-center">
              <Award size={14} className="text-[#C9883A]" />
              <span className="font-['DM_Sans'] text-sm text-[#3B1F0A]">Starting from <strong>{formatPrice(Math.round(product.price / 12))}/month</strong> EMI</span>
            </div>

            <p className="font-['DM_Sans'] text-sm text-[#7A6652] leading-relaxed mb-5">{product.longDescription || product.description}</p>

            {/* SKU / Material */}
            <div className="grid grid-cols-2 gap-3 mb-5 text-sm font-['DM_Sans']">
              <div><span className="text-[#7A6652]">SKU: </span><span className="text-[#3B1F0A] font-medium">{product.sku}</span></div>
              <div><span className="text-[#7A6652]">Material: </span><span className="text-[#3B1F0A] font-medium">{product.material}</span></div>
              <div><span className="text-[#7A6652]">Dimensions: </span><span className="text-[#3B1F0A] font-medium">{product.dimensions}</span></div>
              <div><span className="text-[#7A6652]">Stock: </span><span className={`font-medium ${product.stock <= 5 ? 'text-red-500' : 'text-[#4A7C59]'}`}>{product.stock > 0 ? `${product.stock} left` : 'Out of Stock'}</span></div>
            </div>

            {/* Color */}
            {product.color?.length > 0 && (
              <div className="mb-5">
                <p className="font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652] mb-2">Colour: <strong className="text-[#3B1F0A]">{selectedColor}</strong></p>
                <div className="flex flex-wrap gap-2">
                  {product.color.map(c => (
                    <button key={c} onClick={() => setSelectedColor(c)}
                      className={`px-4 py-1.5 rounded-full border font-['DM_Sans'] text-xs transition-all ${selectedColor === c ? 'border-[#C9883A] bg-[#C9883A]/10 text-[#C9883A] font-semibold' : 'border-[#EDE0CE] text-[#7A6652] hover:border-[#C9883A]'}`}>
                      {c}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Qty + Buttons */}
            <div className="flex items-center gap-3 mb-5 flex-wrap">
              <div className="flex items-center border border-[#EDE0CE] rounded-xl overflow-hidden bg-white">
                <button onClick={() => setQty(q => Math.max(1, q - 1))} className="w-10 h-11 flex items-center justify-center text-[#3B1F0A] hover:bg-[#EDE0CE] transition-colors"><Minus size={16} /></button>
                <span className="w-10 text-center font-['DM_Sans'] font-semibold text-[#1C1008]">{qty}</span>
                <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="w-10 h-11 flex items-center justify-center text-[#3B1F0A] hover:bg-[#EDE0CE] transition-colors"><Plus size={16} /></button>
              </div>
              <button onClick={handleAddToCart} disabled={product.stock === 0}
                className="flex-1 btn-amber py-3 rounded-xl text-white font-['DM_Sans'] font-semibold flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                <ShoppingBag size={16} /> Add to Cart
              </button>
              <button onClick={() => { toggleItem(product); toast.success(wishlisted ? 'Removed from wishlist' : 'Added to wishlist ♥'); }}
                className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-all ${wishlisted ? 'bg-red-50 border-red-200 text-red-500' : 'border-[#EDE0CE] text-[#7A6652] hover:border-red-300 hover:text-red-400'}`}>
                <Heart size={18} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Delivery Estimator */}
            <div className="mb-6 p-4 bg-[#FDFAF6] border border-[#EDE0CE] rounded-xl">
              <p className="font-['DM_Sans'] text-sm font-medium text-[#3B1F0A] mb-2.5 flex items-center gap-2"><MapPin size={14} className="text-[#C9883A]" /> Delivery Estimator</p>
              <div className="flex gap-2">
                <input value={pincode} onChange={e => setPincode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter 6-digit pincode"
                  className="flex-1 px-3 py-2 rounded-lg border border-[#EDE0CE] font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors" />
                <button onClick={checkDelivery} className="px-4 py-2 bg-[#3B1F0A] text-white rounded-lg font-['DM_Sans'] text-sm font-medium hover:bg-[#C9883A] transition-colors">Check</button>
              </div>
              {delivery && <p className="mt-2 font-['DM_Sans'] text-xs text-[#4A7C59]">✓ Estimated delivery by <strong>{delivery.date}</strong> · {delivery.free ? 'FREE' : '₹799'}</p>}
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Truck, label: 'Free Delivery', sub: 'Above ₹25K' },
                { icon: RotateCcw, label: 'Easy Returns', sub: '30 Days' },
                { icon: Shield, label: 'Secure Pay', sub: '100% Safe' },
                { icon: Award, label: '5-Yr Warranty', sub: 'Guaranteed' },
              ].map((b, i) => (
                <div key={i} className="flex flex-col items-center text-center p-3 bg-[#EDE0CE]/50 rounded-xl border border-[#EDE0CE]">
                  <b.icon size={16} className="text-[#C9883A] mb-1.5" />
                  <p className="font-['DM_Sans'] text-[11px] font-semibold text-[#3B1F0A]">{b.label}</p>
                  <p className="font-['DM_Sans'] text-[10px] text-[#7A6652]">{b.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-[#FDFAF6] rounded-2xl border border-[#EDE0CE] shadow-[var(--shadow-warm)] overflow-hidden mb-16">
          <div className="flex border-b border-[#EDE0CE]">
            {TABS.map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)}
                className={`flex-1 py-4 font-['DM_Sans'] text-sm font-medium transition-colors ${activeTab === tab ? 'text-[#C9883A] border-b-2 border-[#C9883A] bg-[#C9883A]/5' : 'text-[#7A6652] hover:text-[#3B1F0A]'}`}>
                {tab} {tab === 'Reviews' ? `(${productReviews.length || product.reviews})` : ''}
              </button>
            ))}
          </div>
          <div className="p-6 md:p-8">
            {activeTab === 'Description' && (
              <div className="prose max-w-none">
                <p className="font-['Cormorant_Garamond'] text-xl text-[#3B1F0A] leading-relaxed mb-4">{product.longDescription}</p>
                <ul className="space-y-2 mt-5">
                  {[`Material: ${product.material}`, `Dimensions: ${product.dimensions}`, `Category: ${product.category}`, `Colours available: ${product.color?.join(', ')}`, 'Warranty: 5 years structural warranty', 'Assembly: Professional assembly included on delivery'].map((item, i) => (
                    <li key={i} className="flex items-start gap-2 font-['DM_Sans'] text-sm text-[#3B1F0A]">
                      <span className="text-[#C9883A] mt-0.5">✦</span> {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {activeTab === 'Specifications' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {[
                  ['Product Name', product.name], ['SKU', product.sku], ['Category', product.category],
                  ['Material', product.material], ['Dimensions (L×W×H)', product.dimensions],
                  ['Colours', product.color?.join(', ')], ['Weight', 'Varies by variant'], ['Assembly Required', 'No (Professional setup included)'],
                  ['Warranty', '5-Year Structural Warranty'], ['Country of Origin', 'India'],
                ].map(([label, value]) => (
                  <div key={label} className="flex gap-4 py-3 border-b border-[#EDE0CE] last:border-0">
                    <span className="font-['DM_Sans'] text-sm text-[#7A6652] w-40 flex-shrink-0">{label}</span>
                    <span className="font-['DM_Sans'] text-sm text-[#1C1008] font-medium">{value}</span>
                  </div>
                ))}
              </div>
            )}
            {activeTab === 'Reviews' && (
              <div>
                {/* Star Breakdown */}
                <div className="flex items-start gap-8 mb-8 flex-wrap">
                  <div className="text-center">
                    <p className="font-['Playfair_Display'] text-5xl font-bold text-[#1C1008]">{product.rating}</p>
                    <div className="flex justify-center gap-0.5 my-1">{[1,2,3,4,5].map(s => <Star key={s} size={16} className="star-filled fill-current" />)}</div>
                    <p className="font-['DM_Sans'] text-xs text-[#7A6652]">{product.reviews} reviews</p>
                  </div>
                  <div className="flex-1 min-w-48 space-y-1.5">
                    {ratingBreakdown.map(b => (
                      <div key={b.stars} className="flex items-center gap-2">
                        <span className="font-['DM_Sans'] text-xs text-[#7A6652] w-4">{b.stars}</span>
                        <Star size={12} className="star-filled fill-current" />
                        <div className="flex-1 h-2 bg-[#EDE0CE] rounded-full overflow-hidden">
                          <div className="h-full bg-[#C9883A] rounded-full transition-all" style={{ width: `${b.pct}%` }} />
                        </div>
                        <span className="font-['DM_Sans'] text-xs text-[#7A6652] w-7">{b.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>
                {/* Review List */}
                <div className="space-y-5">
                  {(productReviews.length > 0 ? productReviews : REVIEWS.slice(0, 3)).map((r, i) => (
                    <div key={i} className="p-5 bg-[#F5EFE6] rounded-xl border border-[#EDE0CE]">
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <p className="font-['DM_Sans'] font-semibold text-sm text-[#1C1008]">{r.reviewer}</p>
                          <div className="flex gap-0.5 mt-0.5">{[1,2,3,4,5].map(s => <Star key={s} size={11} className={s <= r.rating ? 'star-filled fill-current' : 'star-empty'} />)}</div>
                        </div>
                        <p className="font-['DM_Sans'] text-xs text-[#7A6652]">{r.date}</p>
                      </div>
                      <p className="font-['DM_Sans'] font-semibold text-sm text-[#3B1F0A] mb-1">{r.title}</p>
                      <p className="font-['Cormorant_Garamond'] text-base text-[#7A6652] leading-relaxed">{r.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div>
            <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#1C1008] mb-6">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

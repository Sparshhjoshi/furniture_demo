import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Plus, Minus, Tag, ArrowRight, ShoppingCart, ChevronRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useToast } from '../contexts/ToastContext';

function formatPrice(n) { return '₹' + n.toLocaleString('en-IN'); }

export default function Cart() {
  const { items, subtotal, discount, deliveryFee, gst, total, removeItem, updateQty, coupon, couponError, applyCoupon, removeCoupon } = useCart();
  const { toast } = useToast();
  const navigate = useNavigate();
  const [couponInput, setCouponInput] = useState('');

  const handleApplyCoupon = () => {
    if (!couponInput.trim()) return;
    applyCoupon(couponInput.trim().toUpperCase());
    if (!couponError) toast.success('Coupon applied successfully! 🎉');
    else toast.error(couponError);
  };

  if (items.length === 0) return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#F5EFE6] flex items-center justify-center">
      <div className="text-center px-4">
        <div className="w-28 h-28 rounded-full bg-[#EDE0CE] flex items-center justify-center mx-auto mb-6">
          <ShoppingCart size={44} className="text-[#7A6652]" />
        </div>
        <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#1C1008] mb-3">Your cart is empty</h2>
        <p className="font-['DM_Sans'] text-[#7A6652] mb-8">Looks like you haven't added anything yet.<br />Let's find something beautiful.</p>
        <button onClick={() => navigate('/shop')}
          className="btn-amber px-8 py-3.5 rounded-xl text-white font-['DM_Sans'] font-semibold inline-flex items-center gap-2">
          Browse Shop <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#F5EFE6]">
      {/* Breadcrumb */}
      <div className="bg-[#EDE0CE] border-b border-[#D4C4B0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 font-['DM_Sans'] text-xs text-[#7A6652]">
          <Link to="/" className="hover:text-[#C9883A]">Home</Link>
          <ChevronRight size={12} />
          <span className="text-[#3B1F0A] font-medium">Cart</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <h1 className="font-['Playfair_Display'] text-3xl font-bold text-[#1C1008] mb-8">
          Shopping Cart <span className="text-[#C9883A] text-xl font-normal">({items.length} {items.length === 1 ? 'item' : 'items'})</span>
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={`${item.id}-${item.selectedColor}`}
                className="bg-[#FDFAF6] rounded-2xl border border-[#EDE0CE] shadow-[var(--shadow-warm)] p-4 md:p-5 flex gap-4 md:gap-6">
                <Link to={`/product/${item.id}`}>
                  <img src={item.images?.[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=300'}
                    alt={item.name} className="w-24 h-24 md:w-32 md:h-32 object-cover rounded-xl flex-shrink-0" />
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#C9883A]">{item.category}</p>
                      <Link to={`/product/${item.id}`}>
                        <h3 className="font-['Playfair_Display'] text-base md:text-lg font-semibold text-[#1C1008] hover:text-[#C9883A] transition-colors">{item.name}</h3>
                      </Link>
                      {item.selectedColor && <p className="font-['DM_Sans'] text-xs text-[#7A6652] mt-0.5">{item.selectedColor}</p>}
                    </div>
                    <button onClick={() => { removeItem(item.id, item.selectedColor); toast.success('Item removed'); }}
                      className="p-1.5 rounded-lg text-[#7A6652] hover:text-red-500 hover:bg-red-50 transition-all flex-shrink-0">
                      <Trash2 size={16} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-4 flex-wrap gap-3">
                    <div className="flex items-center border border-[#EDE0CE] rounded-xl overflow-hidden bg-white">
                      <button onClick={() => updateQty(item.id, item.qty - 1, item.selectedColor)} className="w-9 h-9 flex items-center justify-center text-[#3B1F0A] hover:bg-[#EDE0CE] transition-colors"><Minus size={14} /></button>
                      <span className="w-9 text-center font-['DM_Sans'] font-semibold text-[#1C1008] text-sm">{item.qty}</span>
                      <button onClick={() => updateQty(item.id, item.qty + 1, item.selectedColor)} className="w-9 h-9 flex items-center justify-center text-[#3B1F0A] hover:bg-[#EDE0CE] transition-colors"><Plus size={14} /></button>
                    </div>
                    <div className="text-right">
                      <p className="font-['Playfair_Display'] text-xl font-bold text-[#3B1F0A]">{formatPrice(item.price * item.qty)}</p>
                      {item.qty > 1 && <p className="font-['DM_Sans'] text-xs text-[#7A6652]">{formatPrice(item.price)} each</p>}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <Link to="/shop" className="flex items-center gap-2 font-['DM_Sans'] text-sm text-[#C9883A] hover:text-[#3B1F0A] transition-colors mt-2">
              ← Continue Shopping
            </Link>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-[#FDFAF6] rounded-2xl border border-[#EDE0CE] shadow-[var(--shadow-warm)] p-6 sticky top-24">
              <h2 className="font-['Playfair_Display'] text-xl font-bold text-[#1C1008] mb-6">Order Summary</h2>

              {/* Coupon */}
              {coupon ? (
                <div className="flex items-center justify-between mb-4 p-3 bg-[#4A7C59]/10 border border-[#4A7C59]/30 rounded-xl">
                  <div className="flex items-center gap-2">
                    <Tag size={14} className="text-[#4A7C59]" />
                    <span className="font-['DM_Sans'] text-sm font-semibold text-[#4A7C59]">{coupon.code}</span>
                  </div>
                  <button onClick={removeCoupon} className="font-['DM_Sans'] text-xs text-red-500 hover:underline">Remove</button>
                </div>
              ) : (
                <div className="mb-5">
                  <div className="flex gap-2">
                    <div className="flex-1 relative">
                      <Tag size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7A6652]" />
                      <input value={couponInput} onChange={e => setCouponInput(e.target.value.toUpperCase())}
                        placeholder="Coupon code"
                        className="w-full pl-8 pr-3 py-2.5 border border-[#EDE0CE] rounded-xl font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors" />
                    </div>
                    <button onClick={handleApplyCoupon}
                      className="px-4 py-2.5 bg-[#3B1F0A] text-white rounded-xl font-['DM_Sans'] text-sm font-medium hover:bg-[#C9883A] transition-colors whitespace-nowrap">Apply</button>
                  </div>
                  {couponError && <p className="mt-1.5 font-['DM_Sans'] text-xs text-red-500">{couponError}</p>}
                  <p className="mt-1.5 font-['DM_Sans'] text-[11px] text-[#7A6652]">Try: LUXE10, NEWUSER500, BEDROOM40</p>
                </div>
              )}

              <div className="space-y-3 mb-4">
                {[
                  { label: 'Subtotal', val: formatPrice(subtotal) },
                  ...(discount > 0 ? [{ label: `Discount (${coupon?.code})`, val: `-${formatPrice(discount)}`, green: true }] : []),
                  { label: 'GST (18%)', val: formatPrice(gst) },
                  { label: 'Delivery', val: deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee), green: deliveryFee === 0 },
                ].map(row => (
                  <div key={row.label} className="flex justify-between font-['DM_Sans'] text-sm">
                    <span className="text-[#7A6652]">{row.label}</span>
                    <span className={row.green ? 'text-[#4A7C59] font-semibold' : 'text-[#3B1F0A]'}>{row.val}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-[#EDE0CE] pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="font-['Playfair_Display'] font-semibold text-[#1C1008]">Total</span>
                  <span className="font-['Playfair_Display'] text-2xl font-bold text-[#3B1F0A]">{formatPrice(total)}</span>
                </div>
                {deliveryFee > 0 && <p className="font-['DM_Sans'] text-xs text-[#7A6652] mt-1">Add {formatPrice(25000 - subtotal)} more for free delivery</p>}
              </div>

              <button onClick={() => navigate('/checkout')}
                className="w-full btn-amber py-4 rounded-xl text-white font-['DM_Sans'] font-semibold flex items-center justify-center gap-2 text-base">
                Proceed to Checkout <ArrowRight size={18} />
              </button>

              <div className="mt-4 flex items-center justify-center gap-4 flex-wrap">
                {['Visa', 'Mastercard', 'UPI', 'EMI', 'COD'].map(p => (
                  <span key={p} className="font-['Josefin_Sans'] text-[10px] tracking-wider text-[#7A6652] uppercase">{p}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';

function formatPrice(n) {
  return '₹' + n.toLocaleString('en-IN');
}

export default function CartDrawer({ open, onClose }) {
  const { items, subtotal, discount, deliveryFee, total, removeItem, updateQty, coupon, itemCount } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const handleCheckout = () => { onClose(); navigate('/checkout'); };

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-[#1C1008]/50 z-[60] transition-opacity duration-300 ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
      />

      {/* Drawer */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-[420px] bg-[#FDFAF6] z-[70] flex flex-col shadow-[var(--shadow-warm-lg)] transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? 'translate-x-0' : 'translate-x-full'}`}>
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-[#EDE0CE]">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-[#C9883A]" />
            <h2 className="font-['Playfair_Display'] text-lg font-bold text-[#1C1008]">
              Your Cart <span className="text-[#C9883A]">{itemCount > 0 ? `(${itemCount})` : ''}</span>
            </h2>
          </div>
          <button onClick={onClose}
            className="p-2 rounded-lg hover:bg-[#EDE0CE] text-[#7A6652] hover:text-[#3B1F0A] transition-all">
            <X size={20} />
          </button>
        </div>

        {/* Body */}
        {items.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center gap-4 text-center px-6">
            <div className="w-20 h-20 rounded-full bg-[#EDE0CE] flex items-center justify-center">
              <ShoppingBag size={32} className="text-[#7A6652]" />
            </div>
            <div>
              <p className="font-['Playfair_Display'] text-lg font-semibold text-[#1C1008] mb-1">Your cart is empty</p>
              <p className="font-['DM_Sans'] text-sm text-[#7A6652]">Add some beautiful furniture to get started.</p>
            </div>
            <button
              className="mt-2 px-6 py-2.5 btn-amber text-white font-['DM_Sans'] text-sm font-medium rounded-xl"
              onClick={() => { onClose(); navigate('/shop'); }}>
              Browse Shop
            </button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
              {items.map(item => (
                <div key={`${item.id}-${item.selectedColor}`}
                  className="flex gap-4 p-3 bg-white rounded-xl border border-[#EDE0CE] shadow-[0_2px_8px_rgba(59,31,10,0.06)]">
                  <img src={item.images?.[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=200&q=80'}
                    alt={item.name} className="w-20 h-20 object-cover rounded-lg flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-['DM_Sans'] text-xs text-[#C9883A] font-medium mb-0.5">{item.category}</p>
                    <p className="font-['Playfair_Display'] text-sm font-semibold text-[#1C1008] truncate">{item.name}</p>
                    {item.selectedColor && <p className="text-xs text-[#7A6652] font-['DM_Sans']">{item.selectedColor}</p>}
                    <div className="flex items-center justify-between mt-2">
                      <p className="font-['DM_Sans'] text-sm font-bold text-[#3B1F0A]">{formatPrice(item.price * item.qty)}</p>
                      <div className="flex items-center gap-1">
                        <button onClick={() => updateQty(item.id, item.qty - 1, item.selectedColor)}
                          className="w-7 h-7 rounded-lg bg-[#EDE0CE] flex items-center justify-center text-[#3B1F0A] hover:bg-[#C9883A] hover:text-white transition-all">
                          <Minus size={12} />
                        </button>
                        <span className="w-7 text-center font-['DM_Sans'] text-sm font-semibold">{item.qty}</span>
                        <button onClick={() => updateQty(item.id, item.qty + 1, item.selectedColor)}
                          className="w-7 h-7 rounded-lg bg-[#EDE0CE] flex items-center justify-center text-[#3B1F0A] hover:bg-[#C9883A] hover:text-white transition-all">
                          <Plus size={12} />
                        </button>
                        <button onClick={() => removeItem(item.id, item.selectedColor)}
                          className="w-7 h-7 rounded-lg bg-red-50 flex items-center justify-center text-red-400 hover:bg-red-100 transition-all ml-1">
                          <Trash2 size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="border-t border-[#EDE0CE] px-6 py-5 bg-[#F5EFE6]">
              {coupon && (
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-['DM_Sans'] text-[#4A7C59]">Coupon: {coupon.code}</span>
                  <span className="font-['DM_Sans'] font-semibold text-[#4A7C59]">-{formatPrice(discount)}</span>
                </div>
              )}
              {deliveryFee === 0 ? (
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-['DM_Sans'] text-[#7A6652]">Delivery</span>
                  <span className="font-['DM_Sans'] text-[#4A7C59] font-semibold">FREE</span>
                </div>
              ) : (
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-['DM_Sans'] text-[#7A6652]">Delivery</span>
                  <span className="font-['DM_Sans'] text-[#3B1F0A]">{formatPrice(deliveryFee)}</span>
                </div>
              )}
              <div className="flex justify-between items-center mb-4">
                <span className="font-['Playfair_Display'] font-semibold text-[#1C1008]">Total (incl. GST)</span>
                <span className="font-['Playfair_Display'] text-lg font-bold text-[#3B1F0A]">{formatPrice(total)}</span>
              </div>
              <button onClick={handleCheckout}
                className="w-full btn-amber text-white font-['DM_Sans'] font-semibold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all">
                Proceed to Checkout <ArrowRight size={16} />
              </button>
              <Link to="/cart" onClick={onClose}
                className="block text-center mt-3 text-sm font-['DM_Sans'] text-[#7A6652] hover:text-[#C9883A] transition-colors">
                View Full Cart →
              </Link>
            </div>
          </>
        )}
      </div>
    </>
  );
}

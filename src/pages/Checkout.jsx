import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Check, CreditCard, Smartphone, Building2, Clock, Truck, ChevronRight, Lock, CheckCircle } from 'lucide-react';
import { useCart } from '../contexts/CartContext';

function formatPrice(n) { return '₹' + n.toLocaleString('en-IN'); }

const STEPS = ['Delivery', 'Payment', 'Confirmation'];
const STATES = ['Andhra Pradesh','Delhi','Gujarat','Karnataka','Kerala','Maharashtra','Rajasthan','Tamil Nadu','Telangana','Uttar Pradesh','West Bengal'];

const PAYMENT_METHODS = [
  { id: 'card', label: 'Credit / Debit Card', icon: CreditCard },
  { id: 'upi', label: 'UPI', icon: Smartphone },
  { id: 'netbanking', label: 'Net Banking', icon: Building2 },
  { id: 'emi', label: 'EMI', icon: Clock },
  { id: 'cod', label: 'Cash on Delivery', icon: Truck },
];

const EMI_OPTIONS = [3, 6, 12, 24];

export default function Checkout() {
  const { items, subtotal, discount, gst, total, deliveryFee, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState(0);
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [emiMonths, setEmiMonths] = useState(12);
  const [processingPayment, setProcessingPayment] = useState(false);
  const [orderId] = useState('LWL-2024-' + Math.floor(Math.random() * 9000 + 1000));
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', address1: '', address2: '', city: '', state: STATES[5], pincode: '',
    cardNumber: '', cardName: '', expiry: '', cvv: '', upiId: '',
  });

  const upd = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleDeliverySubmit = (e) => {
    e.preventDefault();
    setStep(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePaymentSubmit = (e) => {
    e.preventDefault();
    setProcessingPayment(true);
    setTimeout(() => {
      setProcessingPayment(false);
      setStep(2);
      clearCart();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 2500);
  };

  const deliveryDate = (() => {
    const d = new Date(); d.setDate(d.getDate() + 5);
    return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
  })();

  const OrderSummaryCard = () => (
    <div className="bg-[#FDFAF6] rounded-2xl border border-[#EDE0CE] shadow-[var(--shadow-warm)] p-5 sticky top-24">
      <h3 className="font-['Playfair_Display'] text-lg font-bold text-[#1C1008] mb-4">Order Summary</h3>
      <div className="space-y-3 mb-4 max-h-48 overflow-y-auto">
        {items.map(item => (
          <div key={`${item.id}-${item.selectedColor}`} className="flex gap-3 items-center">
            <img src={item.images?.[0]} alt={item.name} className="w-12 h-12 object-cover rounded-lg flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-['DM_Sans'] text-xs font-medium text-[#1C1008] truncate">{item.name}</p>
              <p className="font-['DM_Sans'] text-xs text-[#7A6652]">×{item.qty}</p>
            </div>
            <p className="font-['DM_Sans'] text-sm font-semibold text-[#3B1F0A] flex-shrink-0">{formatPrice(item.price * item.qty)}</p>
          </div>
        ))}
      </div>
      {[
        ['Subtotal', formatPrice(subtotal)],
        ...(discount > 0 ? [['Discount', `-${formatPrice(discount)}`]] : []),
        ['GST (18%)', formatPrice(gst)],
        ['Delivery', deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)],
      ].map(([l, v]) => (
        <div key={l} className="flex justify-between font-['DM_Sans'] text-xs mb-2">
          <span className="text-[#7A6652]">{l}</span>
          <span className={v === 'FREE' ? 'text-[#4A7C59] font-semibold' : 'text-[#3B1F0A]'}>{v}</span>
        </div>
      ))}
      <div className="border-t border-[#EDE0CE] pt-3 mt-3 flex justify-between items-center">
        <span className="font-['Playfair_Display'] font-semibold text-[#1C1008]">Total</span>
        <span className="font-['Playfair_Display'] text-xl font-bold text-[#3B1F0A]">{formatPrice(total)}</span>
      </div>
    </div>
  );

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#F5EFE6]">
      <div className="bg-[#EDE0CE] border-b border-[#D4C4B0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 font-['DM_Sans'] text-xs text-[#7A6652]">
          <Link to="/" className="hover:text-[#C9883A]">Home</Link> <ChevronRight size={12} />
          <Link to="/cart" className="hover:text-[#C9883A]">Cart</Link> <ChevronRight size={12} />
          <span className="text-[#3B1F0A] font-medium">Checkout</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {/* Progress Bar */}
        {step < 2 && (
          <div className="flex items-center justify-center mb-10">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-['DM_Sans'] font-bold transition-all ${i < step ? 'bg-[#4A7C59] text-white' : i === step ? 'bg-[#C9883A] text-white shadow-[var(--shadow-amber)]' : 'bg-[#EDE0CE] text-[#7A6652]'}`}>
                    {i < step ? <Check size={16} /> : i + 1}
                  </div>
                  <span className={`mt-1.5 font-['DM_Sans'] text-xs ${i === step ? 'text-[#C9883A] font-semibold' : 'text-[#7A6652]'}`}>{s}</span>
                </div>
                {i < STEPS.length - 1 && <div className={`w-20 sm:w-32 h-0.5 mx-2 mb-5 transition-colors ${i < step ? 'bg-[#4A7C59]' : 'bg-[#EDE0CE]'}`} />}
              </div>
            ))}
          </div>
        )}

        {/* Step 1: Delivery */}
        {step === 0 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-[#FDFAF6] rounded-2xl border border-[#EDE0CE] shadow-[var(--shadow-warm)] p-6">
                <h2 className="font-['Playfair_Display'] text-xl font-bold text-[#1C1008] mb-6">Delivery Details</h2>
                <form onSubmit={handleDeliverySubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[['fullName', 'Full Name', 'text', true], ['email', 'Email Address', 'email', true], ['phone', 'Phone Number', 'tel', true]].map(([name, label, type, req]) => (
                      <div key={name} className={name === 'fullName' ? 'sm:col-span-2' : ''}>
                        <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">{label}</label>
                        <input type={type} required={req} value={form[name]} onChange={e => upd(name, e.target.value)}
                          className="w-full px-4 py-3 border border-[#EDE0CE] rounded-xl font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors bg-white" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">Address Line 1</label>
                    <input required value={form.address1} onChange={e => upd('address1', e.target.value)}
                      className="w-full px-4 py-3 border border-[#EDE0CE] rounded-xl font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors bg-white" />
                  </div>
                  <div>
                    <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">Address Line 2 <span className="normal-case font-normal">(optional)</span></label>
                    <input value={form.address2} onChange={e => upd('address2', e.target.value)}
                      className="w-full px-4 py-3 border border-[#EDE0CE] rounded-xl font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors bg-white" />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {[['city', 'City'], ['pincode', 'Pincode']].map(([name, label]) => (
                      <div key={name}>
                        <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">{label}</label>
                        <input required value={form[name]} onChange={e => upd(name, e.target.value)}
                          className="w-full px-4 py-3 border border-[#EDE0CE] rounded-xl font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors bg-white" />
                      </div>
                    ))}
                    <div>
                      <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">State</label>
                      <select value={form.state} onChange={e => upd('state', e.target.value)}
                        className="w-full px-4 py-3 border border-[#EDE0CE] rounded-xl font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors bg-white">
                        {STATES.map(s => <option key={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>
                  <button type="submit"
                    className="w-full btn-amber py-4 rounded-xl text-white font-['DM_Sans'] font-semibold flex items-center justify-center gap-2 mt-2">
                    Continue to Payment <ChevronRight size={18} />
                  </button>
                </form>
              </div>
            </div>
            <div><OrderSummaryCard /></div>
          </div>
        )}

        {/* Step 2: Payment */}
        {step === 1 && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="bg-[#FDFAF6] rounded-2xl border border-[#EDE0CE] shadow-[var(--shadow-warm)] p-6">
                <h2 className="font-['Playfair_Display'] text-xl font-bold text-[#1C1008] mb-6">Payment Method</h2>

                {/* Methods */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-6">
                  {PAYMENT_METHODS.map(m => (
                    <button key={m.id} onClick={() => setPaymentMethod(m.id)}
                      className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 transition-all ${paymentMethod === m.id ? 'border-[#C9883A] bg-[#C9883A]/5' : 'border-[#EDE0CE] hover:border-[#C9883A]/50'}`}>
                      <m.icon size={20} className={paymentMethod === m.id ? 'text-[#C9883A]' : 'text-[#7A6652]'} />
                      <span className={`font-['DM_Sans'] text-[10px] font-medium text-center leading-tight ${paymentMethod === m.id ? 'text-[#C9883A]' : 'text-[#7A6652]'}`}>{m.label}</span>
                    </button>
                  ))}
                </div>

                <form onSubmit={handlePaymentSubmit}>
                  {paymentMethod === 'card' && (
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-br from-[#3B1F0A] to-[#7C4A1E] rounded-2xl mb-4">
                        <div className="flex justify-between items-start mb-6">
                          <div className="w-10 h-7 bg-[#C9883A]/40 rounded" />
                          <p className="font-['Josefin_Sans'] text-xs text-[#EDE0CE]/60 tracking-widest uppercase">Secure Payment</p>
                        </div>
                        <p className="font-['Josefin_Sans'] text-lg tracking-[0.2em] text-[#EDE0CE] mb-3">{form.cardNumber || '•••• •••• •••• ••••'}</p>
                        <div className="flex justify-between">
                          <p className="font-['DM_Sans'] text-sm text-[#EDE0CE]/80">{form.cardName || 'YOUR NAME'}</p>
                          <p className="font-['DM_Sans'] text-sm text-[#EDE0CE]/80">{form.expiry || 'MM/YY'}</p>
                        </div>
                      </div>
                      <div>
                        <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">Card Number</label>
                        <input required value={form.cardNumber} onChange={e => upd('cardNumber', e.target.value.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim())}
                          placeholder="1234 5678 9012 3456"
                          className="w-full px-4 py-3 border border-[#EDE0CE] rounded-xl font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors" />
                      </div>
                      <div>
                        <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">Name on Card</label>
                        <input required value={form.cardName} onChange={e => upd('cardName', e.target.value)}
                          placeholder="As printed on card"
                          className="w-full px-4 py-3 border border-[#EDE0CE] rounded-xl font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors" />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        {[['expiry', 'Expiry (MM/YY)', 'MM/YY'], ['cvv', 'CVV', '•••']].map(([k, l, ph]) => (
                          <div key={k}>
                            <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">{l}</label>
                            <input required value={form[k]} onChange={e => upd(k, e.target.value)} placeholder={ph}
                              className="w-full px-4 py-3 border border-[#EDE0CE] rounded-xl font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors" />
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  {paymentMethod === 'upi' && (
                    <div>
                      <label className="block font-['DM_Sans'] text-xs font-semibold text-[#7A6652] mb-1.5 uppercase tracking-wide">UPI ID</label>
                      <input required value={form.upiId} onChange={e => upd('upiId', e.target.value)} placeholder="name@upi"
                        className="w-full px-4 py-3 border border-[#EDE0CE] rounded-xl font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] transition-colors" />
                    </div>
                  )}
                  {paymentMethod === 'emi' && (
                    <div>
                      <p className="font-['DM_Sans'] text-sm text-[#7A6652] mb-4">Select EMI plan:</p>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                        {EMI_OPTIONS.map(m => (
                          <button key={m} type="button" onClick={() => setEmiMonths(m)}
                            className={`p-4 rounded-xl border-2 text-center transition-all ${emiMonths === m ? 'border-[#C9883A] bg-[#C9883A]/5' : 'border-[#EDE0CE] hover:border-[#C9883A]/50'}`}>
                            <p className={`font-['Playfair_Display'] text-xl font-bold ${emiMonths === m ? 'text-[#C9883A]' : 'text-[#1C1008]'}`}>{m}</p>
                            <p className="font-['DM_Sans'] text-xs text-[#7A6652]">months</p>
                            <p className={`font-['DM_Sans'] text-sm font-semibold mt-1 ${emiMonths === m ? 'text-[#C9883A]' : 'text-[#3B1F0A]'}`}>{formatPrice(Math.round(total / m))}/mo</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                  {paymentMethod === 'cod' && (
                    <div className="p-5 bg-[#EDE0CE]/50 rounded-xl border border-[#EDE0CE]">
                      <p className="font-['DM_Sans'] text-sm text-[#3B1F0A]">Pay <strong>{formatPrice(total)}</strong> in cash when your order is delivered. Please keep exact change ready.</p>
                      <p className="font-['DM_Sans'] text-xs text-[#7A6652] mt-2">Note: COD is available for orders up to ₹1,00,000.</p>
                    </div>
                  )}
                  {paymentMethod === 'netbanking' && (
                    <div className="grid grid-cols-3 gap-3">
                      {['SBI', 'HDFC', 'ICICI', 'Axis', 'Kotak', 'Yes Bank'].map(bank => (
                        <button key={bank} type="button" className="p-3 rounded-xl border-2 border-[#EDE0CE] font-['DM_Sans'] text-sm text-[#3B1F0A] hover:border-[#C9883A] hover:text-[#C9883A] transition-all">{bank}</button>
                      ))}
                    </div>
                  )}

                  <div className="flex gap-3 mt-6">
                    <button type="button" onClick={() => setStep(0)}
                      className="px-6 py-3.5 rounded-xl border border-[#EDE0CE] font-['DM_Sans'] text-sm text-[#7A6652] hover:border-[#C9883A] hover:text-[#C9883A] transition-all">
                      ← Back
                    </button>
                    <button type="submit" disabled={processingPayment}
                      className="flex-1 btn-amber py-3.5 rounded-xl text-white font-['DM_Sans'] font-semibold flex items-center justify-center gap-2">
                      {processingPayment ? (
                        <><div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Processing…</>
                      ) : (
                        <><Lock size={16} /> Pay {formatPrice(total)}</>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div><OrderSummaryCard /></div>
          </div>
        )}

        {/* Step 3: Success */}
        {step === 2 && (
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-[#FDFAF6] rounded-3xl border border-[#EDE0CE] shadow-[var(--shadow-warm-lg)] p-10">
              <div className="w-24 h-24 rounded-full bg-[#4A7C59]/10 flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="text-[#4A7C59]" />
              </div>
              <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#1C1008] mb-2">Order Placed! 🎉</h2>
              <p className="font-['Cormorant_Garamond'] text-xl text-[#7A6652] mb-6">Your furniture is on its way to becoming part of your home.</p>
              <div className="bg-[#F5EFE6] rounded-2xl p-5 mb-6 text-left">
                <div className="flex justify-between mb-3">
                  <span className="font-['DM_Sans'] text-sm text-[#7A6652]">Order ID</span>
                  <span className="font-['DM_Sans'] text-sm font-bold text-[#C9883A]">{orderId}</span>
                </div>
                <div className="flex justify-between mb-3">
                  <span className="font-['DM_Sans'] text-sm text-[#7A6652]">Estimated Delivery</span>
                  <span className="font-['DM_Sans'] text-sm font-semibold text-[#3B1F0A]">{deliveryDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-['DM_Sans'] text-sm text-[#7A6652]">Amount Paid</span>
                  <span className="font-['DM_Sans'] text-sm font-bold text-[#3B1F0A]">{formatPrice(total)}</span>
                </div>
              </div>
              <div className="flex gap-3">
                <Link to="/account/orders"
                  className="flex-1 py-3.5 rounded-xl border-2 border-[#3B1F0A] text-[#3B1F0A] font-['DM_Sans'] font-semibold text-sm hover:bg-[#3B1F0A] hover:text-white transition-all text-center">
                  Track Order
                </Link>
                <Link to="/shop"
                  className="flex-1 btn-amber py-3.5 rounded-xl text-white font-['DM_Sans'] font-semibold text-sm text-center">
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate, Navigate } from 'react-router-dom';
import { User, Package, Heart, MapPin, CreditCard, LogOut, Settings, ChevronRight } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { PRODUCTS, ORDERS } from '../../data/mockData';
import ProductCard from '../../components/ui/ProductCard';

function formatPrice(n) { return '₹' + n.toLocaleString('en-IN'); }

// Profile Tab
function Profile() {
  const { user } = useAuth();
  return (
    <div>
      <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#1C1008] mb-6">Personal Details</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        {[
          ['Full Name', user?.name || 'Priya Sharma'],
          ['Email Address', user?.email || 'priya@example.com'],
          ['Phone Number', '+91 98765 43210'],
          ['Date of Birth', '12 May 1990']
        ].map(([label, val]) => (
          <div key={label} className="p-4 bg-white rounded-xl border border-[#EDE0CE]">
            <p className="font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652] mb-1">{label}</p>
            <p className="font-['DM_Sans'] text-sm font-semibold text-[#1C1008]">{val}</p>
          </div>
        ))}
      </div>
      <button className="px-6 py-2.5 btn-amber rounded-xl text-white font-['DM_Sans'] text-sm font-medium">Edit Profile</button>
    </div>
  );
}

// Orders Tab
function OrderHistory() {
  const myOrders = ORDERS.filter(o => o.customerId === 'user_1');
  return (
    <div>
      <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#1C1008] mb-6">Order History</h2>
      {myOrders.length === 0 ? (
        <p className="font-['DM_Sans'] text-sm text-[#7A6652]">No orders found.</p>
      ) : (
        <div className="space-y-6">
          {myOrders.map(order => (
            <div key={order.id} className="bg-white rounded-xl border border-[#EDE0CE] overflow-hidden shadow-sm">
              <div className="flex items-center justify-between p-4 border-b border-[#EDE0CE] bg-[#FDFAF6]">
                <div>
                  <p className="font-['DM_Sans'] text-sm font-bold text-[#3B1F0A]">Order {order.id}</p>
                  <p className="font-['DM_Sans'] text-xs text-[#7A6652] mt-0.5">{order.date}</p>
                </div>
                <div className="text-right">
                  <p className="font-['Playfair_Display'] text-lg font-bold text-[#3B1F0A]">{formatPrice(order.total)}</p>
                  <span className={`inline-block px-2 py-0.5 rounded-full font-['DM_Sans'] text-[10px] font-semibold mt-1 ${
                    order.status === 'Delivered' ? 'bg-[#4A7C59]/10 text-[#4A7C59]' :
                    order.status === 'Processing' ? 'bg-[#C9883A]/10 text-[#C9883A]' : 'bg-gray-100 text-gray-600'
                  }`}>{order.status}</span>
                </div>
              </div>
              <div className="p-4 space-y-3">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-[#EDE0CE] flex items-center justify-center font-['DM_Sans'] text-xs text-[#7A6652]">Img</div>
                    <div className="flex-1">
                      <p className="font-['DM_Sans'] text-sm font-medium text-[#1C1008]">{item.name}</p>
                      <p className="font-['DM_Sans'] text-xs text-[#7A6652]">Qty: {item.qty}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4 border-t border-[#EDE0CE] flex justify-end">
                <button className="text-[#C9883A] font-['DM_Sans'] text-sm font-medium hover:underline flex items-center gap-1">View Details <ChevronRight size={14}/></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// Wishlist Tab
function WishlistGrid() {
  const { items } = useWishlist();
  if (items.length === 0) return <p className="font-['DM_Sans'] text-sm text-[#7A6652]">Your wishlist is empty.</p>;
  return (
    <div>
      <h2 className="font-['Playfair_Display'] text-2xl font-bold text-[#1C1008] mb-6">My Wishlist</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {items.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

const TABS = [
  { id: '/account', label: 'My Profile', icon: User },
  { id: '/account/orders', label: 'Order History', icon: Package },
  { id: '/account/wishlist', label: 'Wishlist', icon: Heart },
  { id: '/account/addresses', label: 'Addresses', icon: MapPin },
  { id: '/account/payment', label: 'Payment Methods', icon: CreditCard },
  { id: '/account/settings', label: 'Settings', icon: Settings },
];

export default function MyAccount() {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!isAuthenticated) return <Navigate to="/login" />;
  if (user?.role === 'admin') return <Navigate to="/admin" />;

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#F5EFE6]">
      <div className="bg-[#EDE0CE] border-b border-[#D4C4B0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 font-['DM_Sans'] text-xs text-[#7A6652]">
          <Link to="/" className="hover:text-[#C9883A]">Home</Link> <ChevronRight size={12} />
          <span className="text-[#3B1F0A] font-medium">My Account</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Sidebar */}
          <aside className="w-full md:w-64 flex-shrink-0">
            <div className="bg-[#FDFAF6] rounded-2xl border border-[#EDE0CE] shadow-[var(--shadow-warm)] p-4 md:sticky top-24">
              <div className="flex items-center gap-3 p-3 mb-4 rounded-xl bg-[#EDE0CE]/30">
                <div className="w-10 h-10 rounded-full bg-[#C9883A] text-white flex items-center justify-center font-['Playfair_Display'] font-bold text-lg">
                  {user?.name?.charAt(0) || 'P'}
                </div>
                <div>
                  <p className="font-['DM_Sans'] text-sm font-bold text-[#1C1008]">{user?.name || 'Priya Sharma'}</p>
                  <p className="font-['DM_Sans'] text-xs text-[#7A6652] truncate">{user?.email || 'priya@example.com'}</p>
                </div>
              </div>

              <nav className="space-y-1">
                {TABS.map(t => {
                  const active = location.pathname === t.id;
                  return (
                    <Link key={t.id} to={t.id}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl font-['DM_Sans'] text-sm transition-all ${
                        active ? 'bg-[#C9883A]/10 text-[#C9883A] font-semibold' : 'text-[#7A6652] hover:bg-[#EDE0CE]/50 hover:text-[#3B1F0A]'
                      }`}>
                      <t.icon size={18} className={active ? 'text-[#C9883A]' : 'text-[#7A6652]'} /> {t.label}
                    </Link>
                  )
                })}
                <button onClick={() => { logout(); navigate('/'); }}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-['DM_Sans'] text-sm text-red-500 hover:bg-red-50 transition-all mt-4">
                  <LogOut size={18} /> Sign Out
                </button>
              </nav>
            </div>
          </aside>

          {/* Content */}
          <main className="flex-1 bg-[#FDFAF6] rounded-2xl border border-[#EDE0CE] shadow-[var(--shadow-warm)] p-6 md:p-8">
            <Routes>
              <Route path="/" element={<Profile />} />
              <Route path="/orders" element={<OrderHistory />} />
              <Route path="/wishlist" element={<WishlistGrid />} />
              <Route path="*" element={<p className="text-[#7A6652] font-['DM_Sans']">Content coming soon...</p>} />
            </Routes>
          </main>
        </div>
      </div>
    </div>
  );
}

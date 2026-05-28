import { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ShoppingBag, Heart, Search, User, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { useAuth } from '../../contexts/AuthContext';
import CartDrawer from './CartDrawer';
import SearchModal from '../ui/SearchModal';

const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'Shop', path: '/shop', sub: [
    { label: 'Living Room', path: '/shop/living-room' },
    { label: 'Bedroom', path: '/shop/bedroom' },
    { label: 'Dining', path: '/shop/dining' },
    { label: 'Office', path: '/shop/office' },
    { label: 'Outdoor', path: '/shop/outdoor' },
    { label: 'Storage', path: '/shop/storage' },
  ]},
  { label: 'Collections', path: '/shop' },
  { label: 'About', path: '/about' },
  { label: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const { count: wishlistCount } = useWishlist();
  const { user, isAdmin } = useAuth();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [location]);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[#FDFAF6]/95 backdrop-blur-md shadow-[0_2px_20px_rgba(59,31,10,0.1)]' : 'bg-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 rounded-full bg-[#3B1F0A] flex items-center justify-center shadow-[0_2px_12px_rgba(59,31,10,0.4)]">
                <svg viewBox="0 0 24 24" fill="none" className="w-5 h-5 text-[#C9883A]" stroke="currentColor" strokeWidth="1.5">
                  <path d="M3 17V10a2 2 0 012-2h14a2 2 0 012 2v7" strokeLinecap="round"/>
                  <path d="M1 17h22" strokeLinecap="round"/>
                  <path d="M4 8V6a2 2 0 012-2h12a2 2 0 012 2v2" strokeLinecap="round"/>
                  <path d="M3 17v2m18-2v2" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <span className="font-['Playfair_Display'] text-lg font-bold text-[#1C1008] leading-none">LivingWith</span>
                <span className="font-['Playfair_Display'] text-lg font-bold text-[#C9883A] leading-none">Luxe</span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1" ref={dropdownRef}>
              {NAV_LINKS.map(link => (
                <div key={link.label} className="relative"
                  onMouseEnter={() => link.sub && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}>
                  <Link
                    to={link.path}
                    className={`flex items-center gap-1 px-3 py-2 rounded-lg font-['DM_Sans'] text-sm font-medium transition-all duration-200
                      ${isActive(link.path)
                        ? 'text-[#C9883A] bg-[#C9883A]/10'
                        : 'text-[#3B1F0A] hover:text-[#C9883A] hover:bg-[#C9883A]/8'
                      }`}
                  >
                    {link.label}
                    {link.sub && <ChevronDown size={14} className={`transition-transform ${activeDropdown === link.label ? 'rotate-180' : ''}`} />}
                  </Link>
                  {link.sub && activeDropdown === link.label && (
                    <div className="absolute top-full left-0 mt-1 w-48 bg-[#FDFAF6] rounded-xl shadow-[0_8px_40px_rgba(59,31,10,0.15)] border border-[#EDE0CE] overflow-hidden animate-in fade-in slide-in-from-top-2 duration-150">
                      {link.sub.map(sub => (
                        <Link key={sub.label} to={sub.path}
                          className="block px-4 py-2.5 text-sm font-['DM_Sans'] text-[#3B1F0A] hover:bg-[#C9883A]/10 hover:text-[#C9883A] transition-colors">
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-1 md:gap-2">
              <button onClick={() => setSearchOpen(true)}
                className="p-2 rounded-lg text-[#3B1F0A] hover:bg-[#C9883A]/10 hover:text-[#C9883A] transition-all" aria-label="Search">
                <Search size={20} />
              </button>

              <Link to="/account/wishlist" className="relative p-2 rounded-lg text-[#3B1F0A] hover:bg-[#C9883A]/10 hover:text-[#C9883A] transition-all" aria-label="Wishlist">
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#C9883A] text-white text-[10px] font-bold rounded-full flex items-center justify-center">{wishlistCount}</span>
                )}
              </Link>

              <button onClick={() => setCartOpen(true)}
                className="relative p-2 rounded-lg text-[#3B1F0A] hover:bg-[#C9883A]/10 hover:text-[#C9883A] transition-all" aria-label="Cart">
                <ShoppingBag size={20} />
                {itemCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-[#C9883A] text-white text-[10px] font-bold rounded-full flex items-center justify-center">{itemCount}</span>
                )}
              </button>

              <Link to={user ? (isAdmin ? '/admin' : '/account') : '/login'}
                className="hidden md:flex items-center gap-1.5 p-2 rounded-lg text-[#3B1F0A] hover:bg-[#C9883A]/10 hover:text-[#C9883A] transition-all" aria-label="Account">
                <User size={20} />
                {user && <span className="text-xs font-['DM_Sans'] font-medium max-w-[80px] truncate">{user.name.split(' ')[0]}</span>}
              </Link>

              <button onClick={() => setMobileOpen(!mobileOpen)}
                className="md:hidden p-2 rounded-lg text-[#3B1F0A] hover:bg-[#C9883A]/10 transition-all" aria-label="Menu">
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileOpen && (
          <div className="md:hidden bg-[#FDFAF6] border-t border-[#EDE0CE] shadow-lg">
            <div className="px-4 py-4 space-y-1">
              {NAV_LINKS.map(link => (
                <Link key={link.label} to={link.path}
                  className="block px-4 py-3 rounded-lg font-['DM_Sans'] text-sm font-medium text-[#3B1F0A] hover:bg-[#C9883A]/10 hover:text-[#C9883A] transition-colors">
                  {link.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-[#EDE0CE]">
                <Link to={user ? (isAdmin ? '/admin' : '/account') : '/login'}
                  className="block px-4 py-3 rounded-lg font-['DM_Sans'] text-sm font-medium text-[#3B1F0A] hover:bg-[#C9883A]/10 hover:text-[#C9883A] transition-colors">
                  {user ? `My Account (${user.name.split(' ')[0]})` : 'Login / Register'}
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}

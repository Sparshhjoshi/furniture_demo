import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Heart, ShoppingBag, Star, Eye, Zap } from 'lucide-react';
import { useCart } from '../../contexts/CartContext';
import { useWishlist } from '../../contexts/WishlistContext';
import { useToast } from '../../contexts/ToastContext';

function formatPrice(n) { return '₹' + n.toLocaleString('en-IN'); }

export default function ProductCard({ product, className = '' }) {
  const [hovered, setHovered] = useState(false);
  const { addItem } = useCart();
  const { toggleItem, isWishlisted } = useWishlist();
  const { toast } = useToast();
  const navigate = useNavigate();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addItem(product);
    toast.success(`${product.name} added to cart ✓`);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleItem(product);
    toast.success(isWishlisted(product.id) ? 'Removed from wishlist' : `${product.name} added to wishlist ♥`);
  };

  const discount = product.isSale && product.originalPrice > product.price
    ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

  return (
    <div
      className={`group relative bg-[#FDFAF6] rounded-2xl overflow-hidden border border-[#EDE0CE] shadow-[var(--shadow-warm)] hover:shadow-[var(--shadow-warm-lg)] transition-all duration-400 hover:-translate-y-1 cursor-pointer ${className}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => navigate(`/product/${product.id}`)}
    >
      {/* Image Container */}
      <div className="relative h-56 sm:h-64 overflow-hidden bg-[#EDE0CE]">
        <img
          src={product.images?.[0] || 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80'}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-700 ${hovered ? 'scale-110' : 'scale-100'}`}
        />

        {/* Overlay on Hover */}
        <div className={`absolute inset-0 bg-[#1C1008]/40 flex items-center justify-center gap-3 transition-opacity duration-300 ${hovered ? 'opacity-100' : 'opacity-0'}`}>
          <button
            onClick={(e) => { e.stopPropagation(); e.preventDefault(); navigate(`/product/${product.id}`); }}
            className="w-10 h-10 rounded-full bg-white flex items-center justify-center text-[#3B1F0A] hover:bg-[#C9883A] hover:text-white transition-all shadow-lg"
            title="Quick View"
          >
            <Eye size={16} />
          </button>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#C9883A] text-white font-['DM_Sans'] text-sm font-semibold hover:bg-[#3B1F0A] transition-all shadow-lg"
          >
            <ShoppingBag size={14} /> Add to Cart
          </button>
        </div>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <span className="px-2.5 py-1 bg-[#4A7C59] text-white text-[10px] font-['Josefin_Sans'] font-semibold tracking-wider uppercase rounded-full">NEW</span>
          )}
          {discount > 0 && (
            <span className="px-2.5 py-1 bg-[#C9883A] text-white text-[10px] font-['Josefin_Sans'] font-semibold tracking-wider uppercase rounded-full">{discount}% OFF</span>
          )}
          {product.stock <= 5 && product.stock > 0 && (
            <span className="px-2.5 py-1 bg-red-500 text-white text-[10px] font-['Josefin_Sans'] font-semibold tracking-wider uppercase rounded-full">Low Stock</span>
          )}
        </div>

        {/* Wishlist */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-200 ${
            wishlisted ? 'bg-red-500 text-white' : 'bg-white/90 text-[#7A6652] hover:bg-red-500 hover:text-white'
          }`}
          title={wishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        >
          <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Info */}
      <div className="p-4">
        <p className="font-['Josefin_Sans'] text-[10px] font-semibold tracking-widest uppercase text-[#C9883A] mb-1">{product.category}</p>
        <h3 className="font-['Playfair_Display'] text-base font-semibold text-[#1C1008] mb-1 leading-snug line-clamp-1">{product.name}</h3>
        <p className="font-['DM_Sans'] text-xs text-[#7A6652] mb-2.5 line-clamp-1">{product.description}</p>

        {/* Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex">
            {[1,2,3,4,5].map(s => (
              <Star key={s} size={12} className={s <= Math.round(product.rating) ? 'star-filled fill-current' : 'star-empty'} />
            ))}
          </div>
          <span className="font-['DM_Sans'] text-[11px] text-[#7A6652]">({product.reviews})</span>
        </div>

        {/* Price */}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="font-['Playfair_Display'] text-lg font-bold text-[#3B1F0A]">{formatPrice(product.price)}</span>
            {product.originalPrice > product.price && (
              <span className="font-['DM_Sans'] text-xs text-[#7A6652] line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>
          {product.stock === 0 && (
            <span className="text-xs font-['DM_Sans'] text-red-500 font-medium">Out of Stock</span>
          )}
        </div>
      </div>
    </div>
  );
}

import { useState, useEffect, useRef } from 'react';
import { X, Search, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { PRODUCTS } from '../../data/mockData';

const POPULAR = ['Sofa', 'Bed Frame', 'Dining Table', 'Office Chair', 'Wardrobe'];

export default function SearchModal({ open, onClose }) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
      document.body.style.overflow = 'hidden';
    } else {
      setQuery('');
      setResults([]);
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  useEffect(() => {
    if (!query.trim()) { setResults([]); return; }
    const q = query.toLowerCase();
    const found = PRODUCTS.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q) ||
      p.tags?.some(t => t.includes(q))
    ).slice(0, 8);
    setResults(found);
  }, [query]);

  const handleSelect = (product) => {
    onClose();
    navigate(`/product/${product.id}`);
  };

  const handlePopular = (term) => {
    setQuery(term);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center pt-20 px-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#1C1008]/60 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative w-full max-w-2xl bg-[#FDFAF6] rounded-2xl shadow-[0_20px_60px_rgba(28,16,8,0.3)] overflow-hidden animate-in fade-in slide-in-from-top-4 duration-200">
        {/* Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#EDE0CE]">
          <Search size={20} className="text-[#C9883A] flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search furniture, categories, materials…"
            className="flex-1 bg-transparent font-['DM_Sans'] text-base text-[#1C1008] placeholder:text-[#7A6652] outline-none"
          />
          {query && <button onClick={() => setQuery('')} className="text-[#7A6652] hover:text-[#1C1008] transition-colors"><X size={18} /></button>}
          <button onClick={onClose} className="ml-2 text-[#7A6652] hover:text-[#1C1008] transition-colors font-['DM_Sans'] text-sm">ESC</button>
        </div>

        {/* Results / Popular */}
        <div className="max-h-[60vh] overflow-y-auto">
          {results.length > 0 ? (
            <div className="py-2">
              <p className="px-5 py-2 font-['Josefin_Sans'] text-[10px] font-semibold tracking-widest uppercase text-[#7A6652]">Results ({results.length})</p>
              {results.map(p => (
                <button key={p.id} onClick={() => handleSelect(p)}
                  className="w-full flex items-center gap-4 px-5 py-3 hover:bg-[#EDE0CE]/60 transition-colors text-left">
                  <img src={p.images?.[0]} alt={p.name}
                    className="w-12 h-12 rounded-lg object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-['Playfair_Display'] text-sm font-semibold text-[#1C1008] truncate">{p.name}</p>
                    <p className="font-['DM_Sans'] text-xs text-[#7A6652]">{p.category} · {p.material}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="font-['DM_Sans'] text-sm font-bold text-[#3B1F0A]">₹{p.price.toLocaleString('en-IN')}</p>
                    {p.isSale && <p className="font-['Josefin_Sans'] text-[10px] text-[#C9883A] font-semibold">SALE</p>}
                  </div>
                </button>
              ))}
            </div>
          ) : (
            <div className="py-6 px-5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp size={14} className="text-[#C9883A]" />
                <p className="font-['Josefin_Sans'] text-[10px] font-semibold tracking-widest uppercase text-[#7A6652]">Popular Searches</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {POPULAR.map(term => (
                  <button key={term} onClick={() => handlePopular(term)}
                    className="px-3 py-1.5 rounded-full bg-[#EDE0CE] text-sm font-['DM_Sans'] text-[#3B1F0A] hover:bg-[#C9883A] hover:text-white transition-all">
                    {term}
                  </button>
                ))}
              </div>
              {query && results.length === 0 && (
                <p className="mt-6 text-center font-['DM_Sans'] text-sm text-[#7A6652]">No results for "{query}". Try a different term.</p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

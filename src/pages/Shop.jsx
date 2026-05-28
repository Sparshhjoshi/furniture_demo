import { useState, useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { SlidersHorizontal, Grid3X3, List, X, ChevronRight } from 'lucide-react';
import ProductCard from '../components/ui/ProductCard';
import { PRODUCTS, CATEGORIES } from '../data/mockData';

const CATEGORIES_LIST = ['All', 'Living Room', 'Bedroom', 'Dining', 'Office', 'Outdoor', 'Storage'];
const MATERIALS = ['All', 'Wood', 'Metal', 'Fabric', 'Leather', 'Marble', 'Rattan'];
const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low → High' },
  { value: 'price-desc', label: 'Price: High → Low' },
  { value: 'newest', label: 'Newest' },
  { value: 'rating', label: 'Best Rated' },
];
const PAGE_SIZE = 12;

function categoryFromSlug(slug) {
  if (!slug) return 'All';
  const map = { 'living-room': 'Living Room', 'bedroom': 'Bedroom', 'dining': 'Dining', 'office': 'Office', 'outdoor': 'Outdoor', 'storage': 'Storage' };
  return map[slug] || 'All';
}

export default function Shop() {
  const { category: catSlug } = useParams();
  const defaultCat = categoryFromSlug(catSlug);

  const [selectedCat, setSelectedCat] = useState(defaultCat);
  const [priceRange, setPriceRange] = useState([5000, 200000]);
  const [selectedMat, setSelectedMat] = useState('All');
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState('featured');
  const [viewMode, setViewMode] = useState('grid');
  const [page, setPage] = useState(1);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filteredAndSorted = useMemo(() => {
    let list = [...PRODUCTS];
    if (selectedCat !== 'All') list = list.filter(p => p.category === selectedCat);
    list = list.filter(p => p.price >= priceRange[0] && p.price <= priceRange[1]);
    if (selectedMat !== 'All') list = list.filter(p => p.material.toLowerCase().includes(selectedMat.toLowerCase()));
    if (minRating > 0) list = list.filter(p => p.rating >= minRating);
    if (inStockOnly) list = list.filter(p => p.stock > 0);
    switch (sort) {
      case 'price-asc': list.sort((a, b) => a.price - b.price); break;
      case 'price-desc': list.sort((a, b) => b.price - a.price); break;
      case 'newest': list.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0)); break;
      case 'rating': list.sort((a, b) => b.rating - a.rating); break;
      default: list.sort((a, b) => (b.tags?.includes('bestseller') ? 1 : 0) - (a.tags?.includes('bestseller') ? 1 : 0));
    }
    return list;
  }, [selectedCat, priceRange, selectedMat, minRating, inStockOnly, sort]);

  const totalPages = Math.ceil(filteredAndSorted.length / PAGE_SIZE);
  const paginated = filteredAndSorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const clearFilters = () => {
    setSelectedCat('All'); setPriceRange([5000, 200000]); setSelectedMat('All'); setMinRating(0); setInStockOnly(false);
  };

  const Sidebar = () => (
    <aside className="w-full">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-['Playfair_Display'] text-lg font-semibold text-[#1C1008]">Filters</h3>
        <button onClick={clearFilters} className="font-['DM_Sans'] text-xs text-[#C9883A] underline hover:text-[#3B1F0A] transition-colors">Clear All</button>
      </div>

      {/* Category */}
      <div className="mb-7">
        <h4 className="font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652] mb-3">Category</h4>
        <div className="space-y-2">
          {CATEGORIES_LIST.map(cat => (
            <label key={cat} className="flex items-center gap-2.5 cursor-pointer group">
              <input type="radio" name="category" checked={selectedCat === cat} onChange={() => { setSelectedCat(cat); setPage(1); }}
                className="accent-[#C9883A] w-4 h-4" />
              <span className={`font-['DM_Sans'] text-sm transition-colors ${selectedCat === cat ? 'text-[#C9883A] font-medium' : 'text-[#3B1F0A] group-hover:text-[#C9883A]'}`}>{cat}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="mb-7">
        <h4 className="font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652] mb-3">Price Range</h4>
        <input type="range" min={5000} max={200000} step={1000}
          value={priceRange[1]} onChange={e => { setPriceRange([priceRange[0], +e.target.value]); setPage(1); }}
          className="w-full accent-[#C9883A]" />
        <div className="flex justify-between mt-2 font-['DM_Sans'] text-xs text-[#7A6652]">
          <span>₹{priceRange[0].toLocaleString('en-IN')}</span>
          <span>₹{priceRange[1].toLocaleString('en-IN')}</span>
        </div>
      </div>

      {/* Material */}
      <div className="mb-7">
        <h4 className="font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652] mb-3">Material</h4>
        <div className="flex flex-wrap gap-2">
          {MATERIALS.map(m => (
            <button key={m} onClick={() => { setSelectedMat(m); setPage(1); }}
              className={`px-3 py-1 rounded-full border font-['DM_Sans'] text-xs transition-all ${selectedMat === m ? 'bg-[#C9883A] border-[#C9883A] text-white' : 'border-[#EDE0CE] text-[#7A6652] hover:border-[#C9883A] hover:text-[#C9883A]'}`}>
              {m}
            </button>
          ))}
        </div>
      </div>

      {/* Rating */}
      <div className="mb-7">
        <h4 className="font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652] mb-3">Min Rating</h4>
        <div className="flex gap-2">
          {[0, 3, 4, 4.5].map(r => (
            <button key={r} onClick={() => { setMinRating(r); setPage(1); }}
              className={`px-3 py-1 rounded-full border font-['DM_Sans'] text-xs transition-all ${minRating === r ? 'bg-[#C9883A] border-[#C9883A] text-white' : 'border-[#EDE0CE] text-[#7A6652] hover:border-[#C9883A]'}`}>
              {r === 0 ? 'All' : `${r}★+`}
            </button>
          ))}
        </div>
      </div>

      {/* In Stock */}
      <div className="mb-4">
        <label className="flex items-center gap-3 cursor-pointer">
          <div className={`w-10 h-6 rounded-full transition-colors ${inStockOnly ? 'bg-[#C9883A]' : 'bg-[#EDE0CE]'}`}
            onClick={() => { setInStockOnly(!inStockOnly); setPage(1); }}>
            <div className={`w-5 h-5 bg-white rounded-full shadow-sm transition-transform mt-0.5 ${inStockOnly ? 'translate-x-4.5 ml-0.5' : 'ml-0.5'}`} />
          </div>
          <span className="font-['DM_Sans'] text-sm text-[#3B1F0A]">In Stock Only</span>
        </label>
      </div>
    </aside>
  );

  return (
    <div className="pt-16 md:pt-20 min-h-screen bg-[#F5EFE6]">
      {/* Breadcrumb */}
      <div className="bg-[#EDE0CE] border-b border-[#D4C4B0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex items-center gap-2 font-['DM_Sans'] text-xs text-[#7A6652]">
          <Link to="/" className="hover:text-[#C9883A] transition-colors">Home</Link>
          <ChevronRight size={12} />
          <span className="text-[#3B1F0A] font-medium">Shop {selectedCat !== 'All' ? `/ ${selectedCat}` : ''}</span>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6 flex-wrap gap-4">
          <div>
            <h1 className="font-['Playfair_Display'] text-2xl md:text-3xl font-bold text-[#1C1008]">
              {selectedCat === 'All' ? 'All Furniture' : selectedCat}
            </h1>
            <p className="font-['DM_Sans'] text-sm text-[#7A6652] mt-0.5">{filteredAndSorted.length} products</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-[#EDE0CE] rounded-xl bg-white text-sm font-['DM_Sans'] text-[#3B1F0A] hover:border-[#C9883A] transition-all">
              <SlidersHorizontal size={16} /> Filters
            </button>
            <select value={sort} onChange={e => { setSort(e.target.value); setPage(1); }}
              className="px-3 py-2 border border-[#EDE0CE] rounded-xl bg-white font-['DM_Sans'] text-sm text-[#3B1F0A] outline-none focus:border-[#C9883A] cursor-pointer">
              {SORT_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <div className="flex border border-[#EDE0CE] rounded-xl overflow-hidden bg-white">
              <button onClick={() => setViewMode('grid')} className={`p-2 transition-colors ${viewMode === 'grid' ? 'bg-[#C9883A] text-white' : 'text-[#7A6652] hover:text-[#C9883A]'}`}><Grid3X3 size={16} /></button>
              <button onClick={() => setViewMode('list')} className={`p-2 transition-colors ${viewMode === 'list' ? 'bg-[#C9883A] text-white' : 'text-[#7A6652] hover:text-[#C9883A]'}`}><List size={16} /></button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Desktop */}
          <div className="hidden lg:block w-64 flex-shrink-0 bg-[#FDFAF6] rounded-2xl border border-[#EDE0CE] p-6 shadow-[var(--shadow-warm)] h-fit sticky top-24">
            <Sidebar />
          </div>

          {/* Mobile Sidebar Overlay */}
          {sidebarOpen && (
            <div className="lg:hidden fixed inset-0 z-50 flex">
              <div className="absolute inset-0 bg-black/40" onClick={() => setSidebarOpen(false)} />
              <div className="relative w-72 bg-[#FDFAF6] h-full overflow-y-auto p-6 shadow-xl ml-auto">
                <div className="flex justify-between items-center mb-4">
                  <h3 className="font-['Playfair_Display'] text-lg font-semibold">Filters</h3>
                  <button onClick={() => setSidebarOpen(false)}><X size={20} /></button>
                </div>
                <Sidebar />
              </div>
            </div>
          )}

          {/* Products */}
          <div className="flex-1 min-w-0">
            {paginated.length === 0 ? (
              <div className="text-center py-20">
                <p className="font-['Playfair_Display'] text-xl font-semibold text-[#3B1F0A] mb-2">No products found</p>
                <p className="font-['DM_Sans'] text-sm text-[#7A6652] mb-6">Try adjusting your filters</p>
                <button onClick={clearFilters} className="btn-amber px-6 py-2.5 rounded-xl text-white font-['DM_Sans'] text-sm font-medium">Clear Filters</button>
              </div>
            ) : (
              <div className={`grid gap-5 ${viewMode === 'grid' ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-3' : 'grid-cols-1'}`}>
                {paginated.map(p => <ProductCard key={p.id} product={p} />)}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-10">
                <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                  className="px-4 py-2 rounded-xl border border-[#EDE0CE] bg-white font-['DM_Sans'] text-sm text-[#3B1F0A] disabled:opacity-40 hover:border-[#C9883A] transition-all">
                  Prev
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button key={p} onClick={() => setPage(p)}
                    className={`w-9 h-9 rounded-xl border font-['DM_Sans'] text-sm transition-all ${page === p ? 'bg-[#C9883A] border-[#C9883A] text-white' : 'border-[#EDE0CE] bg-white text-[#3B1F0A] hover:border-[#C9883A]'}`}>
                    {p}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                  className="px-4 py-2 rounded-xl border border-[#EDE0CE] bg-white font-['DM_Sans'] text-sm text-[#3B1F0A] disabled:opacity-40 hover:border-[#C9883A] transition-all">
                  Next
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

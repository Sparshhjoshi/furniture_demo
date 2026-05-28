import { useState } from 'react';
import { Plus, Search, Edit2, Trash2, X, Upload } from 'lucide-react';
import { useAdmin } from '../../contexts/AdminContext';
import { useToast } from '../../contexts/ToastContext';

export default function ProductsManager() {
  const { getProducts, addProduct, updateProduct, deleteProduct } = useAdmin();
  const { toast } = useToast();
  const products = getProducts();

  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form State
  const [form, setForm] = useState({ name: '', sku: '', category: 'Living Room', price: '', originalPrice: '', stock: '', isNew: false, isSale: false, material: '', dimensions: '', tags: '' });

  const resetForm = () => setForm({ name: '', sku: '', category: 'Living Room', price: '', originalPrice: '', stock: '', isNew: false, isSale: false, material: '', dimensions: '', tags: '' });

  const handleEdit = (p) => {
    setEditingId(p.id);
    setForm({ ...p, tags: p.tags?.join(', ') || '' });
    setModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
      toast.success('Product deleted.');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const payload = {
      ...form,
      price: +form.price,
      originalPrice: +form.originalPrice,
      stock: +form.stock,
      tags: form.tags.split(',').map(s => s.trim()).filter(Boolean),
    };

    if (editingId) {
      updateProduct(editingId, payload);
      toast.success('Product updated.');
    } else {
      addProduct({ ...payload, images: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400'], rating: 0, reviews: 0 });
      toast.success('Product added successfully!');
    }
    setModalOpen(false);
    resetForm();
    setEditingId(null);
  };

  const filtered = products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()) || p.sku.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <h1 className="font-['Playfair_Display'] text-2xl font-bold text-[#1C1008]">Products Management</h1>
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7A6652]" />
            <input type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search products..."
              className="w-full pl-10 pr-4 py-2 border border-[#EDE0CE] rounded-xl font-['DM_Sans'] text-sm outline-none focus:border-[#C9883A] bg-white" />
          </div>
          <button onClick={() => { resetForm(); setEditingId(null); setModalOpen(true); }}
            className="flex-shrink-0 flex items-center justify-center gap-2 bg-[#3B1F0A] hover:bg-[#C9883A] text-white px-4 py-2 rounded-xl transition-colors font-['DM_Sans'] text-sm font-semibold">
            <Plus size={16} /> <span className="hidden sm:inline">Add Product</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-[#EDE0CE] shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse min-w-[800px]">
            <thead>
              <tr className="bg-[#F5EFE6]">
                <th className="px-6 py-4 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652]">Product</th>
                <th className="px-6 py-4 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652]">SKU / Cat</th>
                <th className="px-6 py-4 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652]">Price</th>
                <th className="px-6 py-4 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652]">Stock</th>
                <th className="px-6 py-4 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652] text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="border-b border-[#EDE0CE] hover:bg-[#FDFAF6]">
                  <td className="px-6 py-4 flex items-center gap-4">
                    <img src={p.images?.[0]} className="w-12 h-12 rounded object-cover shadow-sm bg-[#EDE0CE]" />
                    <p className="font-['DM_Sans'] text-sm font-bold text-[#1C1008] max-w-[200px] truncate">{p.name}</p>
                  </td>
                  <td className="px-6 py-4">
                    <p className="font-['DM_Sans'] text-sm text-[#3B1F0A]">{p.sku}</p>
                    <p className="font-['DM_Sans'] text-xs text-[#7A6652] mt-0.5">{p.category}</p>
                  </td>
                  <td className="px-6 py-4 font-['DM_Sans'] text-sm font-bold text-[#3B1F0A]">₹{p.price.toLocaleString('en-IN')}</td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${p.stock <= 5 ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>{p.stock}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end gap-2">
                      <button onClick={() => handleEdit(p)} className="p-2 text-[#7A6652] hover:bg-[#C9883A]/10 hover:text-[#C9883A] rounded-lg transition-colors"><Edit2 size={16} /></button>
                      <button onClick={() => handleDelete(p.id)} className="p-2 text-[#7A6652] hover:bg-red-50 hover:text-red-500 rounded-lg transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setModalOpen(false)} />
          <div className="relative bg-white w-full max-w-2xl rounded-2xl shadow-xl max-h-[90vh] flex flex-col">
            <div className="flex justify-between items-center p-6 border-b border-[#EDE0CE]">
              <h2 className="font-['Playfair_Display'] text-xl font-bold">{editingId ? 'Edit Product' : 'Add New Product'}</h2>
              <button onClick={() => setModalOpen(false)} className="text-[#7A6652] hover:text-[#1C1008]"><X size={20}/></button>
            </div>
            <div className="p-6 overflow-y-auto flex-1">
              <form id="productForm" onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#7A6652] uppercase mb-1">Name</label>
                    <input required value={form.name} onChange={e => setForm({...form, name: e.target.value})} className="w-full p-2.5 border rounded-lg text-sm outline-none focus:border-[#C9883A]" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#7A6652] uppercase mb-1">SKU</label>
                    <input required value={form.sku} onChange={e => setForm({...form, sku: e.target.value})} className="w-full p-2.5 border rounded-lg text-sm outline-none focus:border-[#C9883A]" />
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#7A6652] uppercase mb-1">Category</label>
                    <select value={form.category} onChange={e => setForm({...form, category: e.target.value})} className="w-full p-2.5 border rounded-lg text-sm outline-none focus:border-[#C9883A]">
                      {['Living Room', 'Bedroom', 'Dining', 'Office', 'Outdoor', 'Storage'].map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#7A6652] uppercase mb-1">Price (₹)</label>
                    <input type="number" required value={form.price} onChange={e => setForm({...form, price: e.target.value})} className="w-full p-2.5 border rounded-lg text-sm outline-none focus:border-[#C9883A]" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#7A6652] uppercase mb-1">Stock</label>
                    <input type="number" required value={form.stock} onChange={e => setForm({...form, stock: e.target.value})} className="w-full p-2.5 border rounded-lg text-sm outline-none focus:border-[#C9883A]" />
                  </div>
                </div>
              </form>
            </div>
            <div className="p-6 border-t border-[#EDE0CE] flex justify-end gap-3 bg-[#FDFAF6] rounded-b-2xl">
              <button onClick={() => setModalOpen(false)} className="px-5 py-2.5 border border-[#EDE0CE] rounded-xl text-sm font-semibold hover:bg-white transition-colors">Cancel</button>
              <button type="submit" form="productForm" className="px-5 py-2.5 bg-[#C9883A] text-white rounded-xl text-sm font-semibold hover:bg-[#3B1F0A] transition-colors">{editingId ? 'Save Changes' : 'Create Product'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

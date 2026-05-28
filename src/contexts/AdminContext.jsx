import { createContext, useContext, useState } from 'react';
import { PRODUCTS, ORDERS, USERS, COUPONS, OFFERS } from '../data/mockData';

const AdminContext = createContext();

export function AdminProvider({ children }) {
  const [products, setProducts] = useState(PRODUCTS);
  const [orders, setOrders] = useState(ORDERS);
  const [users, setUsers] = useState(USERS);
  const [coupons, setCoupons] = useState(COUPONS);
  const [offers, setOffers] = useState(OFFERS);

  // Products CRUD
  const addProduct = (data) => {
    const newProduct = { ...data, id: Date.now(), rating: 0, reviews: 0, isNew: true };
    setProducts(prev => [newProduct, ...prev]);
    return newProduct;
  };
  const updateProduct = (id, data) =>
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...data } : p));
  const deleteProduct = (id) => setProducts(prev => prev.filter(p => p.id !== id));

  // Orders
  const updateOrderStatus = (id, status) =>
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  const addTracking = (id, trackingNo) =>
    setOrders(prev => prev.map(o => o.id === id ? { ...o, trackingNo } : o));

  // Users
  const toggleUserStatus = (id) =>
    setUsers(prev => prev.map(u => u.id === id ? { ...u, status: u.status === 'active' ? 'blocked' : 'active' } : u));

  // Coupons
  const addCoupon = (data) => setCoupons(prev => [...prev, { ...data, id: Date.now(), usedCount: 0 }]);
  const updateCoupon = (id, data) => setCoupons(prev => prev.map(c => c.id === id ? { ...c, ...data } : c));
  const deleteCoupon = (id) => setCoupons(prev => prev.filter(c => c.id !== id));

  // Offers
  const addOffer = (data) => setOffers(prev => [...prev, { ...data, id: Date.now() }]);
  const updateOffer = (id, data) => setOffers(prev => prev.map(o => o.id === id ? { ...o, ...data } : o));
  const deleteOffer = (id) => setOffers(prev => prev.filter(o => o.id !== id));

  const stats = {
    totalRevenue: orders.filter(o => o.paymentStatus === 'Paid').reduce((s, o) => s + o.total, 0),
    totalOrders: orders.length,
    newUsers: users.filter(u => u.role === 'customer').length,
    totalProducts: products.length,
    lowStock: products.filter(p => p.stock <= 5).length,
    pendingOrders: orders.filter(o => o.status === 'Pending').length,
  };

  return (
    <AdminContext.Provider value={{
      products, orders, users, coupons, offers, stats,
      addProduct, updateProduct, deleteProduct,
      updateOrderStatus, addTracking,
      toggleUserStatus,
      addCoupon, updateCoupon, deleteCoupon,
      addOffer, updateOffer, deleteOffer,
    }}>
      {children}
    </AdminContext.Provider>
  );
}

export const useAdmin = () => {
  const ctx = useContext(AdminContext);
  if (!ctx) throw new Error('useAdmin must be used within AdminProvider');
  return ctx;
};

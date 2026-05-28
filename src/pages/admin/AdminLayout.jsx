import { Navigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, PackageSearch, ShoppingCart, Users, Tag, Settings, LogOut, Menu, X, Bell } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import AdminDashboard from './AdminDashboard';
import ProductsManager from './ProductsManager';

const NAV_ITEMS = [
  { path: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/admin/products', label: 'Products', icon: PackageSearch },
  { path: '/admin/orders', label: 'Orders', icon: ShoppingCart },
  { path: '/admin/customers', label: 'Customers', icon: Users },
  { path: '/admin/offers', label: 'Offers & Coupons', icon: Tag },
  { path: '/admin/settings', label: 'Settings', icon: Settings },
];

export default function AdminLayout() {
  const { user, isAuthenticated, logout, loading } = useAuth();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const location = useLocation();

  if (loading) return null;
  if (!isAuthenticated || user?.role !== 'admin') return <Navigate to="/login" replace />;

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="flex h-screen bg-[#F5EFE6] overflow-hidden">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 bg-black/50 lg:hidden" onClick={toggleSidebar} />
      )}

      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#1C1008] text-white flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center justify-between p-6 border-b border-[#3B1F0A]">
          <span className="font-['Playfair_Display'] text-xl font-bold text-[#FDFAF6]">Luxe<span className="text-[#C9883A]">Admin</span></span>
          <button onClick={toggleSidebar} className="lg:hidden text-[#EDE0CE]"><X size={20}/></button>
        </div>

        <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1.5">
          {NAV_ITEMS.map(item => {
            const active = location.pathname === item.path;
            return (
              <Link key={item.path} to={item.path} onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl font-['DM_Sans'] text-sm transition-all ${
                  active ? 'bg-[#C9883A] text-white shadow-lg' : 'text-[#EDE0CE] hover:bg-[#3B1F0A]'
                }`}>
                <item.icon size={18} className={active ? 'text-white' : 'text-[#C9883A]'} /> {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-[#3B1F0A]">
          <button onClick={logout} className="w-full flex items-center gap-3 px-4 py-3 border border-[#3B1F0A] rounded-xl text-[#EDE0CE] font-['DM_Sans'] text-sm hover:bg-[#3B1F0A] hover:text-white transition-all">
            <LogOut size={18} /> Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        {/* Topbar */}
        <header className="h-16 flex items-center justify-between px-6 bg-[#FDFAF6] border-b border-[#EDE0CE] z-10">
          <button onClick={toggleSidebar} className="lg:hidden text-[#1C1008]"><Menu size={20}/></button>
          <div className="flex-1" />
          <div className="flex items-center gap-4">
            <button className="relative p-2 text-[#7A6652] hover:text-[#1C1008] transition-colors">
              <Bell size={20} />
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full box-content border-2 border-[#FDFAF6]" />
            </button>
            <div className="w-8 h-8 rounded-full bg-[#3B1F0A] flex items-center justify-center text-white font-['Playfair_Display'] font-bold text-sm">
              A
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="flex-1 overflow-auto p-4 lg:p-8">
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="products" element={<ProductsManager />} />
            <Route path="*" element={
              <div className="flex items-center justify-center h-full text-[#7A6652] font-['DM_Sans']">
                Module in development...
              </div>
            } />
          </Routes>
        </div>
      </main>
    </div>
  );
}

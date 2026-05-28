import { Link } from 'react-router-dom';
import { DollarSign, ShoppingCart, Users, AlertTriangle, TrendingUp, ArrowRight } from 'lucide-react';
import { useAdmin } from '../../contexts/AdminContext';
import { REVENUE_DATA } from '../../data/mockData';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function formatPrice(n) { return '₹' + n.toLocaleString('en-IN'); }

export default function AdminDashboard() {
  const { stats, orders, products } = useAdmin();
  const recentOrders = orders.slice(0, 5);
  const lowStockProducts = products.filter(p => p.stock <= 5);

  const kpis = [
    { label: 'Total Revenue', value: formatPrice(stats.totalRevenue), icon: DollarSign, color: 'text-green-600', bg: 'bg-green-100' },
    { label: 'Total Orders', value: stats.totalOrders, icon: ShoppingCart, color: 'text-blue-600', bg: 'bg-blue-100' },
    { label: 'Total Customers', value: stats.newUsers, icon: Users, color: 'text-purple-600', bg: 'bg-purple-100' },
    { label: 'Pending Orders', value: stats.pendingOrders, icon: AlertTriangle, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="font-['Playfair_Display'] text-2xl font-bold text-[#1C1008]">Overview</h1>
        <p className="font-['DM_Sans'] text-sm text-[#7A6652]">Last 30 Days</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpis.map((kpi, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-[#EDE0CE] shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${kpi.bg}`}>
                <kpi.icon size={24} className={kpi.color} />
              </div>
              <span className="flex items-center gap-1 text-xs font-semibold text-green-600 bg-green-50 px-2 py-1 rounded-full"><TrendingUp size={12}/> +12%</span>
            </div>
            <p className="font-['DM_Sans'] text-sm text-[#7A6652] mb-1">{kpi.label}</p>
            <p className="font-['Playfair_Display'] text-3xl font-bold text-[#1C1008]">{kpi.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-[#EDE0CE] shadow-sm">
          <h2 className="font-['Playfair_Display'] text-lg font-bold text-[#1C1008] mb-6">Revenue Trend</h2>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={REVENUE_DATA} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#EDE0CE" />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#7A6652', fontFamily: 'DM Sans' }} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: '#7A6652', fontFamily: 'DM Sans' }} tickFormatter={v => `₹${v/1000}k`} />
                <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} formatter={(val) => formatPrice(val)} />
                <Line type="monotone" dataKey="revenue" stroke="#C9883A" strokeWidth={3} dot={false} activeDot={{ r: 6, fill: '#C9883A', stroke: 'white', strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white p-6 rounded-2xl border border-[#EDE0CE] shadow-sm flex flex-col">
          <h2 className="font-['Playfair_Display'] text-lg font-bold text-[#1C1008] mb-4">Low Stock Alerts</h2>
          {lowStockProducts.length === 0 ? (
            <div className="flex-1 flex items-center justify-center text-[#7A6652] font-['DM_Sans'] text-sm">All products adequately stocked.</div>
          ) : (
            <div className="space-y-4 overflow-y-auto flex-1">
              {lowStockProducts.map(p => (
                <div key={p.id} className="flex items-center justify-between p-3 border border-red-100 bg-red-50/50 rounded-xl">
                  <div className="flex items-center gap-3">
                    <img src={p.images?.[0]} className="w-10 h-10 rounded shadow-sm object-cover" />
                    <div>
                      <p className="font-['DM_Sans'] text-xs font-bold text-[#1C1008] truncate max-w-[120px]">{p.name}</p>
                      <p className="font-['DM_Sans'] text-[10px] text-[#7A6652] truncate max-w-[120px]">SKU: {p.sku}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-['DM_Sans'] text-lg font-bold text-red-600">{p.stock}</p>
                    <p className="font-['DM_Sans'] text-[9px] uppercase tracking-wider text-red-500">Left</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          <Link to="/admin/products" className="mt-4 text-center font-['DM_Sans'] text-sm text-[#C9883A] font-semibold hover:underline">Manage Inventory</Link>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="bg-white rounded-2xl border border-[#EDE0CE] shadow-sm overflow-hidden">
        <div className="p-6 border-b border-[#EDE0CE] flex justify-between items-center">
          <h2 className="font-['Playfair_Display'] text-lg font-bold text-[#1C1008]">Recent Orders</h2>
          <button className="flex items-center gap-1 font-['DM_Sans'] text-sm text-[#C9883A] hover:text-[#3B1F0A] transition-colors">View All <ArrowRight size={14}/></button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#F5EFE6]">
                <th className="px-6 py-4 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652]">Order ID</th>
                <th className="px-6 py-4 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652]">Customer</th>
                <th className="px-6 py-4 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652]">Date</th>
                <th className="px-6 py-4 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652]">Amount</th>
                <th className="px-6 py-4 font-['Josefin_Sans'] text-[10px] tracking-widest uppercase text-[#7A6652]">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentOrders.map(order => (
                <tr key={order.id} className="border-b border-[#EDE0CE] hover:bg-[#FDFAF6] transition-colors">
                  <td className="px-6 py-4 font-['DM_Sans'] text-sm font-semibold text-[#1C1008]">{order.id}</td>
                  <td className="px-6 py-4 font-['DM_Sans'] text-sm text-[#3B1F0A]">{order.customerName}</td>
                  <td className="px-6 py-4 font-['DM_Sans'] text-sm text-[#7A6652]">{order.date}</td>
                  <td className="px-6 py-4 font-['DM_Sans'] text-sm font-semibold text-[#3B1F0A]">{formatPrice(order.total)}</td>
                  <td className="px-6 py-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      order.status === 'Delivered' ? 'bg-green-100 text-green-700' :
                      order.status === 'Processing' ? 'bg-[#C9883A]/10 text-[#C9883A]' : 'bg-gray-100 text-gray-700'
                    }`}>{order.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

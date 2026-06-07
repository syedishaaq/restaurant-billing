import React from 'react';
import { useData } from '../../contexts/DataContext';
import {
  DollarSign, ShoppingBag, FileText, TrendingDown, TrendingUp,
  Calendar, Wallet, PiggyBank
} from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, LineChart, Line,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';
import {
  getTodayRevenue, getTodayExpenses, getMonthlyRevenue, getMonthlyExpenses,
  getTodayOrderCount, getDailyProfitData, getTopSellingItems, getPeakHoursData,
  formatCurrency
} from '../../utils/calculations';

export default function Dashboard() {
  const { orders, expenses } = useData();

  const todayRev = getTodayRevenue(orders);
  const todayExp = getTodayExpenses(expenses);
  const todayOrders = getTodayOrderCount(orders);
  const monthlyRev = getMonthlyRevenue(orders);
  const monthlyExp = getMonthlyExpenses(expenses);
  const profitData = getDailyProfitData(orders, expenses, 14);
  const topSelling = getTopSellingItems(orders, 6);
  const peakHours = getPeakHoursData(orders);

  const stats = [
    { label: "Today's Revenue", value: formatCurrency(todayRev), icon: DollarSign, color: 'from-green-400 to-emerald-600', bg: 'bg-green-50 dark:bg-green-900/20' },
    { label: 'Total Orders', value: todayOrders.toString(), icon: ShoppingBag, color: 'from-blue-400 to-blue-600', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { label: 'Bills Generated', value: orders.filter(o => o.status === 'delivered').length.toString(), icon: FileText, color: 'from-purple-400 to-purple-600', bg: 'bg-purple-50 dark:bg-purple-900/20' },
    { label: "Today's Expenses", value: formatCurrency(todayExp), icon: TrendingDown, color: 'from-red-400 to-red-600', bg: 'bg-red-50 dark:bg-red-900/20' },
    { label: 'Net Profit', value: formatCurrency(todayRev - todayExp), icon: todayRev - todayExp >= 0 ? TrendingUp : TrendingDown, color: todayRev - todayExp >= 0 ? 'from-emerald-400 to-green-600' : 'from-red-400 to-red-600', bg: todayRev - todayExp >= 0 ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-red-50 dark:bg-red-900/20' },
    { label: 'Monthly Revenue', value: formatCurrency(monthlyRev), icon: Calendar, color: 'from-brand-400 to-brand-600', bg: 'bg-brand-50 dark:bg-brand-900/20' },
    { label: 'Monthly Expenses', value: formatCurrency(monthlyExp), icon: Wallet, color: 'from-amber-400 to-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20' },
    { label: 'Monthly Profit', value: formatCurrency(monthlyRev - monthlyExp), icon: PiggyBank, color: 'from-teal-400 to-teal-600', bg: 'bg-teal-50 dark:bg-teal-900/20' },
  ];

  const barColors = ['#f97316', '#fb923c', '#fdba74', '#fed7aa', '#ffedd5', '#fff7ed'];

  return (
    <div className="space-y-8 animate-fade-in">
      <div>
        <h1 className="page-title">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Overview of your restaurant performance</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, i) => (
          <div key={stat.label} className={`stat-card animate-slide-up`} style={{ animationDelay: `${i * 60}ms` }}>
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-xl ${stat.bg}`}>
                <stat.icon size={22} className={`bg-gradient-to-r ${stat.color} bg-clip-text`} style={{ color: stat.color.includes('green') || stat.color.includes('emerald') ? '#10b981' : stat.color.includes('blue') ? '#3b82f6' : stat.color.includes('purple') ? '#8b5cf6' : stat.color.includes('red') ? '#ef4444' : stat.color.includes('brand') || stat.color.includes('amber') ? '#f97316' : '#14b8a6' }} />
              </div>
            </div>
            <p className="text-2xl font-bold font-poppins text-gray-900 dark:text-white">{stat.value}</p>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue & Expense Chart */}
        <div className="glass-card-solid p-6">
          <h3 className="section-title mb-6">Revenue vs Expenses (14 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={profitData}>
              <defs>
                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorExpenses" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.3} />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                formatter={(value: number) => [`₹${value.toLocaleString()}`, '']}
              />
              <Area type="monotone" dataKey="revenue" stroke="#10b981" fill="url(#colorRevenue)" strokeWidth={2.5} name="Revenue" />
              <Area type="monotone" dataKey="expenses" stroke="#ef4444" fill="url(#colorExpenses)" strokeWidth={2.5} name="Expenses" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Profit/Loss Chart */}
        <div className="glass-card-solid p-6">
          <h3 className="section-title mb-6">Profit / Loss (14 Days)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={profitData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.3} />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                formatter={(value: number) => [`₹${value.toLocaleString()}`, '']}
              />
              <Bar dataKey="profit" radius={[6, 6, 0, 0]} name="Profit">
                {profitData.map((entry, index) => (
                  <Cell key={index} fill={entry.profit >= 0 ? '#10b981' : '#ef4444'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top Selling Foods */}
        <div className="glass-card-solid p-6">
          <h3 className="section-title mb-6">Top Selling Items</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={topSelling} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.3} />
              <XAxis type="number" tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} stroke="#9ca3af" width={120} />
              <Tooltip
                contentStyle={{ background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
              />
              <Bar dataKey="count" radius={[0, 6, 6, 0]} name="Orders">
                {topSelling.map((_, index) => (
                  <Cell key={index} fill={barColors[index % barColors.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Peak Sales Hours */}
        <div className="glass-card-solid p-6">
          <h3 className="section-title mb-6">Peak Sales Hours</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={peakHours}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.3} />
              <XAxis dataKey="hour" tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <Tooltip
                contentStyle={{ background: 'rgba(255,255,255,0.95)', border: 'none', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
              />
              <Line type="monotone" dataKey="orders" stroke="#f97316" strokeWidth={3} dot={{ fill: '#f97316', r: 5 }} activeDot={{ r: 7 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="glass-card-solid p-6">
        <h3 className="section-title mb-6">Recent Orders</h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="table-header">
                <th className="text-left px-4 py-3">Order #</th>
                <th className="text-left px-4 py-3">Items</th>
                <th className="text-left px-4 py-3">Total</th>
                <th className="text-left px-4 py-3">Payment</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Time</th>
              </tr>
            </thead>
            <tbody>
              {orders.slice(0, 8).map(order => (
                <tr key={order.id} className="table-row">
                  <td className="px-4 py-3 font-semibold text-gray-900 dark:text-white">#{order.orderNumber}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400">
                    {order.items.map(i => `${i.name} x${i.quantity}`).join(', ').substring(0, 40)}...
                  </td>
                  <td className="px-4 py-3 font-semibold">{formatCurrency(order.total)}</td>
                  <td className="px-4 py-3">
                    <span className="badge bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 capitalize">{order.paymentMethod}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`badge badge-${order.status}`}>{order.status}</span>
                  </td>
                  <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">
                    {new Date(order.createdAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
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

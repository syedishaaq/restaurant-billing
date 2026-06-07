import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Search, Eye, X } from 'lucide-react';
import { formatCurrency } from '../../utils/calculations';
import type { Order } from '../../types';

export default function OrderHistory() {
  const { orders } = useData();
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [viewOrder, setViewOrder] = useState<Order | null>(null);

  const statuses = ['All', 'new', 'preparing', 'ready', 'delivered'];

  const filtered = orders.filter(o => {
    const matchSearch = o.orderNumber.toString().includes(search) || o.items.some(i => i.name.toLowerCase().includes(search.toLowerCase()));
    const matchStatus = statusFilter === 'All' || o.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="page-title">Order History</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">{orders.length} total orders</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search by order # or item name..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" />
        </div>
        <div className="flex gap-2">
          {statuses.map(s => (
            <button key={s} onClick={() => setStatusFilter(s)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition ${statusFilter === s ? 'bg-brand-500 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
              {s}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-card-solid overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="table-header">
                <th className="text-left px-4 py-3">Order #</th>
                <th className="text-left px-4 py-3">Table</th>
                <th className="text-left px-4 py-3">Items</th>
                <th className="text-left px-4 py-3">Total</th>
                <th className="text-left px-4 py-3">Payment</th>
                <th className="text-left px-4 py-3">Status</th>
                <th className="text-left px-4 py-3">Date</th>
                <th className="text-right px-4 py-3">View</th>
              </tr>
            </thead>
            <tbody>
              {filtered.slice(0, 30).map(order => (
                <tr key={order.id} className="table-row">
                  <td className="px-4 py-3 font-semibold">#{order.orderNumber}</td>
                  <td className="px-4 py-3">T-{order.tableNumber}</td>
                  <td className="px-4 py-3 text-sm text-gray-600 dark:text-gray-400 max-w-[200px] truncate">
                    {order.items.map(i => i.name).join(', ')}
                  </td>
                  <td className="px-4 py-3 font-semibold">{formatCurrency(order.total)}</td>
                  <td className="px-4 py-3"><span className="badge bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 capitalize">{order.paymentMethod}</span></td>
                  <td className="px-4 py-3"><span className={`badge badge-${order.status}`}>{order.status}</span></td>
                  <td className="px-4 py-3 text-sm text-gray-500">{new Date(order.createdAt).toLocaleDateString('en-IN')}</td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => setViewOrder(order)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-brand-500">
                      <Eye size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Order Detail Modal */}
      {viewOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setViewOrder(null)} />
          <div className="relative glass-card-solid w-full max-w-lg p-6 animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold font-poppins">Order #{viewOrder.orderNumber}</h3>
              <button onClick={() => setViewOrder(null)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400">
                <span>Table {viewOrder.tableNumber}</span>
                <span>{new Date(viewOrder.createdAt).toLocaleString('en-IN')}</span>
              </div>
              {viewOrder.customerName && <p className="text-sm">Customer: <span className="font-medium">{viewOrder.customerName}</span></p>}
              <div className="border-t border-b border-gray-100 dark:border-gray-700 py-3 space-y-2">
                {viewOrder.items.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm">
                    <span>{item.name} × {item.quantity}</span>
                    <span className="font-medium">{formatCurrency(item.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-brand-600">{formatCurrency(viewOrder.total)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-500">Payment: <span className="capitalize font-medium">{viewOrder.paymentMethod}</span></span>
                <span className={`badge badge-${viewOrder.status}`}>{viewOrder.status}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { LogOut, ChefHat, Clock, Volume2, VolumeX, RefreshCw } from 'lucide-react';
import type { Order } from '../../types';

export default function KitchenDisplay() {
  const { orders, updateOrderStatus } = useData();
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [lastOrderCount, setLastOrderCount] = useState(0);

  // Filter active orders (not delivered)
  const activeOrders = orders.filter(o => o.status !== 'delivered');
  const newOrders = activeOrders.filter(o => o.status === 'new');
  const preparing = activeOrders.filter(o => o.status === 'preparing');
  const ready = activeOrders.filter(o => o.status === 'ready');

  // Play sound on new order
  useEffect(() => {
    if (newOrders.length > lastOrderCount && soundEnabled && lastOrderCount > 0) {
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const oscillator = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        oscillator.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        gainNode.gain.value = 0.3;
        oscillator.start();
        setTimeout(() => { oscillator.frequency.value = 1000; }, 150);
        setTimeout(() => { oscillator.frequency.value = 1200; }, 300);
        setTimeout(() => { oscillator.stop(); audioCtx.close(); }, 500);
      } catch (e) { /* silent fail */ }
    }
    setLastOrderCount(newOrders.length);
  }, [newOrders.length]);

  // Listen for custom order events
  useEffect(() => {
    const handler = () => {
      // Data context already updates via state, this just triggers a re-check
    };
    window.addEventListener('newOrder', handler);
    window.addEventListener('orderUpdate', handler);
    return () => {
      window.removeEventListener('newOrder', handler);
      window.removeEventListener('orderUpdate', handler);
    };
  }, []);

  // Auto-refresh
  useEffect(() => {
    const interval = setInterval(() => {
      // Force re-render for timers
      setLastOrderCount(prev => prev);
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  const getTimeSince = (dateStr: string) => {
    const diff = Date.now() - new Date(dateStr).getTime();
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'Just now';
    if (mins < 60) return `${mins}m ago`;
    return `${Math.floor(mins / 60)}h ${mins % 60}m ago`;
  };

  const getNextStatus = (status: Order['status']): Order['status'] | null => {
    if (status === 'new') return 'preparing';
    if (status === 'preparing') return 'ready';
    if (status === 'ready') return 'delivered';
    return null;
  };

  const statusColors = {
    new: 'border-blue-500 bg-blue-500/10',
    preparing: 'border-yellow-500 bg-yellow-500/10',
    ready: 'border-green-500 bg-green-500/10',
  };

  const statusBtnColors = {
    new: 'bg-blue-600 hover:bg-blue-700',
    preparing: 'bg-yellow-600 hover:bg-yellow-700',
    ready: 'bg-green-600 hover:bg-green-700',
  };

  const statusLabels = {
    new: '🔵 Start Preparing',
    preparing: '🟡 Mark Ready',
    ready: '🟢 Mark Delivered',
  };

  const renderColumn = (title: string, color: string, columnOrders: Order[]) => (
    <div className="flex-1 min-w-[300px]">
      <div className={`flex items-center gap-2 mb-4 pb-3 border-b border-gray-700`}>
        <div className={`w-3 h-3 rounded-full ${color}`} />
        <h2 className="text-xl font-bold font-poppins text-white">{title}</h2>
        <span className="ml-auto bg-gray-700 text-gray-300 px-2.5 py-0.5 rounded-full text-sm font-bold">
          {columnOrders.length}
        </span>
      </div>
      <div className="space-y-3">
        {columnOrders.map(order => {
          const next = getNextStatus(order.status);
          return (
            <div key={order.id}
              className={`rounded-2xl border-l-4 ${statusColors[order.status]} bg-gray-800 p-5 animate-scale-in transition-all hover:bg-gray-750`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-white font-poppins">#{order.orderNumber}</span>
                  <span className="badge bg-gray-700 text-gray-300 text-xs">Table {order.tableNumber}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-400 text-xs">
                  <Clock size={12} />
                  {getTimeSince(order.createdAt)}
                </div>
              </div>

              {/* Items */}
              <div className="space-y-1.5 mb-4">
                {order.items.map((item, i) => (
                  <div key={i} className="flex items-center justify-between text-gray-200">
                    <span className="text-lg">{item.name}</span>
                    <span className="text-xl font-bold text-brand-400 bg-brand-500/10 px-3 py-0.5 rounded-lg">×{item.quantity}</span>
                  </div>
                ))}
              </div>

              {/* Action */}
              {next && (
                <button
                  onClick={() => updateOrderStatus(order.id, next)}
                  className={`w-full py-3 rounded-xl text-white font-bold text-sm transition-all active:scale-95 ${statusBtnColors[order.status]}`}>
                  {statusLabels[order.status]}
                </button>
              )}
            </div>
          );
        })}
        {columnOrders.length === 0 && (
          <div className="text-center py-12 text-gray-600">
            <p className="text-lg">No orders</p>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="bg-gray-900 border-b border-gray-800 px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <ChefHat size={28} className="text-brand-500" />
            <div>
              <h1 className="text-xl font-bold font-poppins">Kitchen Display</h1>
              <p className="text-xs text-gray-400">AL-RAHIM BIRIYANI</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right text-sm text-gray-400 hidden sm:block">
              <p>{new Date().toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' })}</p>
              <p className="font-medium text-gray-200">{user?.name}</p>
            </div>
            <button onClick={() => setSoundEnabled(!soundEnabled)}
              className={`p-2.5 rounded-xl transition ${soundEnabled ? 'bg-green-900/50 text-green-400' : 'bg-gray-800 text-gray-500'}`}>
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            <button onClick={() => { logout(); navigate('/login'); }}
              className="p-2.5 rounded-xl bg-gray-800 text-red-400 hover:bg-red-900/30 transition">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>

      {/* Order Columns */}
      <div className="p-6">
        <div className="flex gap-6 overflow-x-auto">
          {renderColumn('New Orders', 'bg-blue-500', newOrders)}
          {renderColumn('Preparing', 'bg-yellow-500', preparing)}
          {renderColumn('Ready to Serve', 'bg-green-500', ready)}
        </div>
      </div>
    </div>
  );
}

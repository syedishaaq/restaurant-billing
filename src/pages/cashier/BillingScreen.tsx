import React, { useState, useRef } from 'react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { Search, Plus, Minus, Trash2, ShoppingCart, Printer, CreditCard, Smartphone, Banknote, X, Check } from 'lucide-react';
import { toast } from 'sonner';
import { formatCurrency } from '../../utils/calculations';
import type { CartItem, MenuItem } from '../../types';
import ThermalReceipt from '../../components/billing/ThermalReceipt';
import type { Order } from '../../types';

const categories = ['All', 'Starters', 'Main Course', 'Rice', 'Noodles', 'Shawarma', 'Juice', 'Desserts'];

export default function BillingScreen() {
  const { menuItems, addOrder, nextOrderNumber, tables, updateTable } = useData();
  const { user } = useAuth();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [tableNumber, setTableNumber] = useState<number>(1);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'upi' | 'card'>('cash');
  const [showReceipt, setShowReceipt] = useState(false);
  const [showMobileCart, setShowMobileCart] = useState(false);
  const [lastOrder, setLastOrder] = useState<Order | null>(null);
  const receiptRef = useRef<HTMLDivElement>(null);

  const filtered = menuItems.filter(item => {
    if (!item.available) return false;
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || item.category === category;
    return matchSearch && matchCat;
  });

  const addToCart = (item: MenuItem) => {
    setCart(prev => {
      const existing = prev.find(c => c.id === item.id);
      if (existing) {
        return prev.map(c => c.id === item.id ? { ...c, quantity: c.quantity + 1 } : c);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    toast.success(`${item.name} added`, { duration: 1000 });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(c => {
      if (c.id === id) {
        const newQty = c.quantity + delta;
        return newQty <= 0 ? c : { ...c, quantity: newQty };
      }
      return c;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(c => c.id !== id));
  };

  const subtotal = cart.reduce((s, c) => s + c.price * c.quantity, 0);
  const total = subtotal; // No tax as requested

  const handleGenerateBill = () => {
    if (cart.length === 0) { toast.error('Cart is empty!'); return; }
    
    const orderNum = nextOrderNumber();
    const order: Omit<Order, 'id'> = {
      orderNumber: orderNum,
      items: cart.map(c => ({ id: c.id, name: c.name, price: c.price, quantity: c.quantity })),
      subtotal,
      total,
      status: 'new',
      paymentMethod,
      customerName: customerName || undefined,
      customerPhone: customerPhone || undefined,
      tableNumber,
      cashierName: user?.name || 'Cashier',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addOrder(order);
    updateTable(tableNumber, { status: 'occupied' });

    setLastOrder({ ...order, id: 'temp' });
    setShowReceipt(true);
    toast.success(`Bill #${orderNum} generated!`);
    
    // Reset
    setCart([]);
    setCustomerName('');
    setCustomerPhone('');
  };

  const handlePrint = () => {
    const printContent = receiptRef.current;
    if (!printContent) return;
    const printWindow = window.open('', '_blank', 'width=350,height=600');
    if (printWindow) {
      printWindow.document.write(`
        <html><head><title>Receipt</title>
        <style>
          body { font-family: 'Courier New', monospace; font-size: 12px; line-height: 1.4; color: #000; margin: 0; padding: 10px; width: 80mm; }
          .divider { border-top: 1px dashed #000; margin: 8px 0; }
          table { width: 100%; border-collapse: collapse; }
          td { padding: 2px 0; }
          .right { text-align: right; }
          .center { text-align: center; }
          .bold { font-weight: bold; }
        </style></head>
        <body>${printContent.innerHTML}</body></html>
      `);
      printWindow.document.close();
      printWindow.print();
    }
  };

  const cartItemCount = cart.reduce((s, c) => s + c.quantity, 0);

  const CartContent = () => (
    <>
      {/* Cart Header */}
      <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-800">
        <div className="flex items-center justify-between">
          <h3 className="font-bold font-poppins text-lg flex items-center gap-2">
            <ShoppingCart size={20} className="text-brand-500" />
            Cart ({cartItemCount})
          </h3>
          <div className="flex items-center gap-2">
            {cart.length > 0 && (
              <button onClick={() => setCart([])} className="text-xs text-red-500 hover:text-red-600 font-medium">
                Clear All
              </button>
            )}
            <button onClick={() => setShowMobileCart(false)} className="lg:hidden p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
              <X size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Cart Items */}
      <div className="flex-1 overflow-y-auto px-4 py-2">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-8 text-gray-400">
            <ShoppingCart size={40} className="mb-2 opacity-30" />
            <p className="text-sm">Cart is empty</p>
          </div>
        ) : (
          <div className="space-y-2">
            {cart.map(item => (
              <div key={item.id} className="flex items-center gap-2 p-2.5 rounded-xl bg-gray-50 dark:bg-gray-800/50 animate-scale-in">
                <span className="text-xl flex-shrink-0">{item.image}</span>
                <div className="flex-1 min-w-0">
                  <h4 className="font-medium text-sm text-gray-900 dark:text-white truncate">{item.name}</h4>
                  <p className="text-xs text-gray-500">₹{item.price}</p>
                </div>
                <div className="flex items-center gap-1">
                  <button onClick={() => updateQuantity(item.id, -1)}
                    className="w-7 h-7 rounded-lg bg-gray-200 dark:bg-gray-700 flex items-center justify-center hover:bg-gray-300 dark:hover:bg-gray-600 transition">
                    <Minus size={12} />
                  </button>
                  <span className="w-6 text-center font-bold text-sm">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)}
                    className="w-7 h-7 rounded-lg bg-brand-500 text-white flex items-center justify-center hover:bg-brand-600 transition">
                    <Plus size={12} />
                  </button>
                </div>
                <p className="font-bold text-sm w-14 text-right flex-shrink-0">₹{item.price * item.quantity}</p>
                <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-500 p-0.5 flex-shrink-0">
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Cart Footer */}
      <div className="border-t border-gray-100 dark:border-gray-800 px-4 py-3 space-y-2.5">
        {/* Customer Details — stack on mobile */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <input placeholder="Customer Name (optional)" value={customerName} onChange={e => setCustomerName(e.target.value)}
            className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm outline-none focus:ring-1 focus:ring-brand-500" />
          <input placeholder="Mobile Number (optional)" value={customerPhone} onChange={e => setCustomerPhone(e.target.value)}
            className="px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm outline-none focus:ring-1 focus:ring-brand-500" />
        </div>

        {/* Table */}
        <div className="flex items-center gap-2">
          <label className="text-sm font-medium text-gray-600 dark:text-gray-400 whitespace-nowrap">Table:</label>
          <select value={tableNumber} onChange={e => setTableNumber(Number(e.target.value))}
            className="flex-1 px-3 py-2 rounded-lg bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-sm outline-none">
            {Array.from({ length: 20 }, (_, i) => (
              <option key={i + 1} value={i + 1}>Table {i + 1}</option>
            ))}
          </select>
        </div>

        {/* Payment Method */}
        <div className="flex gap-2">
          {([
            { value: 'cash', icon: Banknote, label: 'Cash' },
            { value: 'upi', icon: Smartphone, label: 'UPI' },
            { value: 'card', icon: CreditCard, label: 'Card' },
          ] as const).map(pm => (
            <button key={pm.value} onClick={() => setPaymentMethod(pm.value)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                paymentMethod === pm.value
                  ? 'bg-brand-500 text-white shadow-lg'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200'
              }`}>
              <pm.icon size={16} /> {pm.label}
            </button>
          ))}
        </div>

        {/* Totals */}
        <div className="flex justify-between font-bold text-lg text-gray-900 dark:text-white pt-2 border-t border-gray-100 dark:border-gray-700">
          <span>Total</span>
          <span className="text-brand-600 dark:text-brand-400">{formatCurrency(total)}</span>
        </div>

        {/* Action Button */}
        <button onClick={handleGenerateBill}
          className="w-full btn-primary flex items-center justify-center gap-2 py-3">
          <Check size={18} /> Generate Bill
        </button>
      </div>
    </>
  );

  return (
    <div className="flex flex-col lg:flex-row h-[calc(100vh-57px)]">
      {/* Left: Menu — full screen on mobile */}
      <div className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6 pb-24 lg:pb-6">
        {/* Search & Categories */}
        <div className="mb-3 space-y-2">
          <div className="relative">
            <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Search food items..." value={search} onChange={e => setSearch(e.target.value)}
              className="input-field pl-10" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
            {categories.map(cat => (
              <button key={cat} onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${category === cat ? 'bg-brand-500 text-white shadow-lg' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100'}`}>
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Food Grid */}
        <div className="grid grid-cols-3 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5 gap-2 sm:gap-3">
          {filtered.map(item => (
            <button key={item.id} onClick={() => addToCart(item)}
              className="food-card p-2 sm:p-3 text-center hover:border-brand-300 dark:hover:border-brand-600 transition-all active:scale-95">
              <div className="text-3xl sm:text-4xl mb-1">{item.image}</div>
              <h4 className="font-medium text-xs sm:text-sm text-gray-900 dark:text-white leading-tight truncate">{item.name}</h4>
              <p className="text-brand-600 dark:text-brand-400 font-bold text-sm mt-0.5">₹{item.price}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Cart — hidden on mobile */}
      <div className="hidden lg:flex w-[400px] xl:w-[420px] bg-white dark:bg-gray-900 border-l border-gray-100 dark:border-gray-800 flex-col">
        <CartContent />
      </div>

      {/* Mobile Floating Cart Button */}
      {!showMobileCart && (
        <button
          onClick={() => setShowMobileCart(true)}
          className="lg:hidden fixed bottom-5 right-5 z-40 bg-brand-500 hover:bg-brand-600 text-white rounded-2xl px-5 py-3.5 shadow-xl shadow-brand-500/30 flex items-center gap-2 font-semibold transition-all active:scale-95"
        >
          <ShoppingCart size={20} />
          Cart
          {cartItemCount > 0 && (
            <span className="bg-white text-brand-600 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
              {cartItemCount}
            </span>
          )}
          {cartItemCount > 0 && (
            <span className="text-sm font-bold">• {formatCurrency(total)}</span>
          )}
        </button>
      )}

      {/* Mobile Cart Drawer — slides up from bottom */}
      {showMobileCart && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setShowMobileCart(false)} />
          <div className="absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-900 rounded-t-3xl shadow-2xl flex flex-col max-h-[85vh] animate-slide-up">
            {/* Drag handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
            </div>
            <CartContent />
          </div>
        </div>
      )}

      {/* Receipt Modal */}
      {showReceipt && lastOrder && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowReceipt(false)} />
          <div className="relative glass-card-solid w-full max-w-sm p-6 animate-scale-in max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold font-poppins">Receipt Preview</h3>
              <button onClick={() => setShowReceipt(false)} className="p-1 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                <X size={18} />
              </button>
            </div>
            
            <div ref={receiptRef}>
              <ThermalReceipt order={lastOrder} />
            </div>

            <div className="flex gap-2 mt-4">
              <button onClick={handlePrint} className="flex-1 btn-primary flex items-center justify-center gap-2">
                <Printer size={16} /> Print Bill
              </button>
              <button onClick={() => setShowReceipt(false)} className="btn-secondary">Close</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

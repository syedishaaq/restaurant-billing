import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Plus, Search, Edit2, Trash2, X, ToggleLeft, ToggleRight } from 'lucide-react';
import { toast } from 'sonner';
import type { MenuItem } from '../../types';

const categories = ['All', 'Starters', 'Main Course', 'Rice', 'Noodles', 'Shawarma', 'Juice', 'Desserts'];
const emojis = ['🍗', '🍛', '🍚', '🍜', '🌯', '🍋', '🍩', '🥩', '🐟', '🧀', '🍖', '🥚', '🍳', '🥗', '🍱', '✨', '🍝', '🥢', '🍽️', '🥭', '🍉', '🥛', '🍨', '🍮'];

export default function MenuManagement() {
  const { menuItems, addMenuItem, updateMenuItem, deleteMenuItem } = useData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<MenuItem | null>(null);
  const [form, setForm] = useState({ name: '', category: 'Starters', price: '', image: '🍛', description: '', available: true });

  const filtered = menuItems.filter(item => {
    const matchSearch = item.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || item.category === category;
    return matchSearch && matchCat;
  });

  const openAdd = () => {
    setEditItem(null);
    setForm({ name: '', category: 'Starters', price: '', image: '🍛', description: '', available: true });
    setShowModal(true);
  };

  const openEdit = (item: MenuItem) => {
    setEditItem(item);
    setForm({ name: item.name, category: item.category, price: item.price.toString(), image: item.image, description: item.description || '', available: item.available });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.price) { toast.error('Please fill all required fields'); return; }
    if (editItem) {
      updateMenuItem(editItem.id, { ...form, price: parseFloat(form.price) });
      toast.success('Menu item updated');
    } else {
      addMenuItem({ ...form, price: parseFloat(form.price) });
      toast.success('Menu item added');
    }
    setShowModal(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Delete "${name}"?`)) {
      deleteMenuItem(id);
      toast.success('Item deleted');
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Menu Management</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">{menuItems.length} items in menu</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2">
          <Plus size={18} /> Add Item
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search menu items..." value={search} onChange={e => setSearch(e.target.value)}
            className="input-field pl-10" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${category === cat ? 'bg-brand-500 text-white shadow-lg' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {filtered.map(item => (
          <div key={item.id} className={`food-card ${!item.available ? 'opacity-50' : ''}`}>
            <div className="p-4">
              <div className="text-5xl mb-3 text-center">{item.image}</div>
              <div className="text-center">
                <h3 className="font-semibold text-gray-900 dark:text-white">{item.name}</h3>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{item.category}</p>
                <p className="text-lg font-bold text-brand-600 dark:text-brand-400 mt-1">₹{item.price}</p>
              </div>
              <div className="flex items-center justify-between mt-4">
                <button onClick={() => updateMenuItem(item.id, { available: !item.available })}
                  className={`text-sm flex items-center gap-1 ${item.available ? 'text-green-600' : 'text-gray-400'}`}>
                  {item.available ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
                  {item.available ? 'Available' : 'Unavailable'}
                </button>
                <div className="flex gap-1">
                  <button onClick={() => openEdit(item)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500">
                    <Edit2 size={15} />
                  </button>
                  <button onClick={() => handleDelete(item.id, item.name)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative glass-card-solid w-full max-w-md p-6 animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold font-poppins">{editItem ? 'Edit Item' : 'Add New Item'}</h3>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700">
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Icon</label>
                <div className="flex flex-wrap gap-2">
                  {emojis.map(e => (
                    <button key={e} onClick={() => setForm(p => ({ ...p, image: e }))}
                      className={`text-2xl p-1.5 rounded-lg transition ${form.image === e ? 'bg-brand-100 dark:bg-brand-900/30 ring-2 ring-brand-500' : 'hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
                      {e}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Food Name *</label>
                <input className="input-field" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Chicken Biriyani" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Category *</label>
                  <select className="input-field" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                    {categories.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Price (₹) *</label>
                  <input type="number" className="input-field" value={form.price} onChange={e => setForm(p => ({ ...p, price: e.target.value }))} placeholder="250" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Description</label>
                <input className="input-field" value={form.description} onChange={e => setForm(p => ({ ...p, description: e.target.value }))} placeholder="Short description" />
              </div>
              <button onClick={handleSave} className="btn-primary w-full">
                {editItem ? 'Update Item' : 'Add Item'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

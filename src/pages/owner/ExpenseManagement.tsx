import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Plus, Edit2, Trash2, X, Search } from 'lucide-react';
import { toast } from 'sonner';
import { formatCurrency } from '../../utils/calculations';
import type { Expense } from '../../types';

const expCategories = ['All', 'Vegetables', 'Chicken', 'Fish', 'Gas', 'Staff Salary', 'Electricity', 'Rent', 'Other'];

export default function ExpenseManagement() {
  const { expenses, addExpense, updateExpense, deleteExpense } = useData();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Expense | null>(null);
  const [form, setForm] = useState({ name: '', category: 'Vegetables', amount: '', date: new Date().toISOString().split('T')[0], notes: '' });

  const filtered = expenses.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || e.category === category;
    return matchSearch && matchCat;
  });

  const totalExpense = filtered.reduce((s, e) => s + e.amount, 0);

  const openAdd = () => {
    setEditItem(null);
    setForm({ name: '', category: 'Vegetables', amount: '', date: new Date().toISOString().split('T')[0], notes: '' });
    setShowModal(true);
  };

  const openEdit = (exp: Expense) => {
    setEditItem(exp);
    setForm({ name: exp.name, category: exp.category, amount: exp.amount.toString(), date: exp.date, notes: exp.notes || '' });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.amount) { toast.error('Please fill required fields'); return; }
    if (editItem) {
      updateExpense(editItem.id, { ...form, amount: parseFloat(form.amount) });
      toast.success('Expense updated');
    } else {
      addExpense({ ...form, amount: parseFloat(form.amount) });
      toast.success('Expense added');
    }
    setShowModal(false);
  };

  const handleDelete = (id: string) => {
    if (confirm('Delete this expense?')) { deleteExpense(id); toast.success('Deleted'); }
  };

  const catColors: Record<string, string> = {
    Vegetables: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    Chicken: 'bg-orange-100 text-orange-800 dark:bg-orange-900/30 dark:text-orange-400',
    Fish: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    Gas: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    'Staff Salary': 'bg-purple-100 text-purple-800 dark:bg-purple-900/30 dark:text-purple-400',
    Electricity: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    Rent: 'bg-indigo-100 text-indigo-800 dark:bg-indigo-900/30 dark:text-indigo-400',
    Other: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Expense Management</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Total: {formatCurrency(totalExpense)} ({filtered.length} entries)</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus size={18} /> Add Expense</button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search expenses..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {expCategories.map(cat => (
            <button key={cat} onClick={() => setCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${category === cat ? 'bg-brand-500 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'}`}>
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="glass-card-solid overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="table-header">
                <th className="text-left px-4 py-3">Name</th>
                <th className="text-left px-4 py-3">Category</th>
                <th className="text-left px-4 py-3">Amount</th>
                <th className="text-left px-4 py-3">Date</th>
                <th className="text-left px-4 py-3">Notes</th>
                <th className="text-right px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(exp => (
                <tr key={exp.id} className="table-row">
                  <td className="px-4 py-3 font-medium text-gray-900 dark:text-white">{exp.name}</td>
                  <td className="px-4 py-3"><span className={`badge ${catColors[exp.category] || catColors.Other}`}>{exp.category}</span></td>
                  <td className="px-4 py-3 font-semibold text-red-600 dark:text-red-400">{formatCurrency(exp.amount)}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{new Date(exp.date).toLocaleDateString('en-IN')}</td>
                  <td className="px-4 py-3 text-sm text-gray-500 dark:text-gray-400">{exp.notes || '-'}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex justify-end gap-1">
                      <button onClick={() => openEdit(exp)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500"><Edit2 size={15} /></button>
                      <button onClick={() => handleDelete(exp.id)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500"><Trash2 size={15} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setShowModal(false)} />
          <div className="relative glass-card-solid w-full max-w-md p-6 animate-scale-in">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold font-poppins">{editItem ? 'Edit Expense' : 'Add Expense'}</h3>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div><label className="block text-sm font-medium mb-1">Expense Name *</label>
                <input className="input-field" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} placeholder="e.g. Vegetables" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Category</label>
                  <select className="input-field" value={form.category} onChange={e => setForm(p => ({ ...p, category: e.target.value }))}>
                    {expCategories.filter(c => c !== 'All').map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div><label className="block text-sm font-medium mb-1">Amount (₹) *</label>
                  <input type="number" className="input-field" value={form.amount} onChange={e => setForm(p => ({ ...p, amount: e.target.value }))} placeholder="3500" />
                </div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Date</label>
                <input type="date" className="input-field" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} />
              </div>
              <div><label className="block text-sm font-medium mb-1">Notes</label>
                <input className="input-field" value={form.notes} onChange={e => setForm(p => ({ ...p, notes: e.target.value }))} placeholder="Optional notes" />
              </div>
              <button onClick={handleSave} className="btn-primary w-full">{editItem ? 'Update' : 'Add Expense'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

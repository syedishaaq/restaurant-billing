import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { Plus, Edit2, Trash2, X, Search, Phone, Calendar } from 'lucide-react';
import { toast } from 'sonner';
import { formatCurrency } from '../../utils/calculations';
import type { Employee } from '../../types';

const roles = ['All', 'Owner', 'Head Chef', 'Cashier', 'Kitchen Helper', 'Waiter', 'Delivery'];

export default function EmployeeManagement() {
  const { employees, addEmployee, updateEmployee, deleteEmployee } = useData();
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('All');
  const [showModal, setShowModal] = useState(false);
  const [editItem, setEditItem] = useState<Employee | null>(null);
  const [form, setForm] = useState({ name: '', role: 'Waiter', salary: '', contactNumber: '', joiningDate: new Date().toISOString().split('T')[0], status: 'active' as const });

  const filtered = employees.filter(e => {
    const matchSearch = e.name.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'All' || e.role === roleFilter;
    return matchSearch && matchRole;
  });

  const totalSalary = employees.filter(e => e.status === 'active').reduce((s, e) => s + e.salary, 0);

  const openAdd = () => {
    setEditItem(null);
    setForm({ name: '', role: 'Waiter', salary: '', contactNumber: '', joiningDate: new Date().toISOString().split('T')[0], status: 'active' });
    setShowModal(true);
  };

  const openEdit = (emp: Employee) => {
    setEditItem(emp);
    setForm({ name: emp.name, role: emp.role, salary: emp.salary.toString(), contactNumber: emp.contactNumber, joiningDate: emp.joiningDate, status: emp.status });
    setShowModal(true);
  };

  const handleSave = () => {
    if (!form.name || !form.contactNumber) { toast.error('Fill required fields'); return; }
    if (editItem) {
      updateEmployee(editItem.id, { ...form, salary: parseFloat(form.salary || '0') });
      toast.success('Employee updated');
    } else {
      addEmployee({ ...form, salary: parseFloat(form.salary || '0') });
      toast.success('Employee added');
    }
    setShowModal(false);
  };

  const handleDelete = (id: string, name: string) => {
    if (confirm(`Remove "${name}"?`)) { deleteEmployee(id); toast.success('Removed'); }
  };

  const roleColors: Record<string, string> = {
    Owner: 'from-amber-400 to-amber-600',
    'Head Chef': 'from-red-400 to-red-600',
    Cashier: 'from-blue-400 to-blue-600',
    'Kitchen Helper': 'from-green-400 to-green-600',
    Waiter: 'from-purple-400 to-purple-600',
    Delivery: 'from-teal-400 to-teal-600',
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Employee Management</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Total monthly salary: {formatCurrency(totalSalary)}</p>
        </div>
        <button onClick={openAdd} className="btn-primary flex items-center gap-2"><Plus size={18} /> Add Employee</button>
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <input type="text" placeholder="Search employees..." value={search} onChange={e => setSearch(e.target.value)} className="input-field pl-10" />
        </div>
        <div className="flex gap-2 flex-wrap">
          {roles.map(r => (
            <button key={r} onClick={() => setRoleFilter(r)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition ${roleFilter === r ? 'bg-brand-500 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400'}`}>
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Employee Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map(emp => (
          <div key={emp.id} className="glass-card-solid p-5 hover:shadow-card-hover transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${roleColors[emp.role] || 'from-gray-400 to-gray-600'} flex items-center justify-center text-white font-bold text-lg`}>
                  {emp.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{emp.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{emp.role}</p>
                </div>
              </div>
              <span className={`badge ${emp.status === 'active' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400'}`}>
                {emp.status}
              </span>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Phone size={14} /> {emp.contactNumber}
              </div>
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Calendar size={14} /> Joined {new Date(emp.joiningDate).toLocaleDateString('en-IN')}
              </div>
              <div className="font-semibold text-gray-900 dark:text-white">
                Salary: {formatCurrency(emp.salary)}/month
              </div>
            </div>
            <div className="flex justify-end gap-1 mt-4 pt-3 border-t border-gray-100 dark:border-gray-700/50">
              <button onClick={() => openEdit(emp)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-500"><Edit2 size={15} /></button>
              <button onClick={() => handleDelete(emp.id, emp.name)} className="p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500"><Trash2 size={15} /></button>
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
              <h3 className="text-xl font-bold font-poppins">{editItem ? 'Edit Employee' : 'Add Employee'}</h3>
              <button onClick={() => setShowModal(false)} className="p-1.5 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <div><label className="block text-sm font-medium mb-1">Name *</label>
                <input className="input-field" value={form.name} onChange={e => setForm(p => ({ ...p, name: e.target.value }))} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div><label className="block text-sm font-medium mb-1">Role</label>
                  <select className="input-field" value={form.role} onChange={e => setForm(p => ({ ...p, role: e.target.value }))}>
                    {roles.filter(r => r !== 'All').map(r => <option key={r}>{r}</option>)}
                  </select>
                </div>
                <div><label className="block text-sm font-medium mb-1">Salary (₹)</label>
                  <input type="number" className="input-field" value={form.salary} onChange={e => setForm(p => ({ ...p, salary: e.target.value }))} />
                </div>
              </div>
              <div><label className="block text-sm font-medium mb-1">Contact Number *</label>
                <input className="input-field" value={form.contactNumber} onChange={e => setForm(p => ({ ...p, contactNumber: e.target.value }))} />
              </div>
              <div><label className="block text-sm font-medium mb-1">Joining Date</label>
                <input type="date" className="input-field" value={form.joiningDate} onChange={e => setForm(p => ({ ...p, joiningDate: e.target.value }))} />
              </div>
              <button onClick={handleSave} className="btn-primary w-full">{editItem ? 'Update' : 'Add Employee'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import React from 'react';
import { useData } from '../../contexts/DataContext';
import { Users, Coffee, Clock } from 'lucide-react';

export default function TableManagement() {
  const { tables, updateTable } = useData();

  const statusColors = {
    available: 'bg-green-100 dark:bg-green-900/30 border-green-300 dark:border-green-700 text-green-700 dark:text-green-400',
    occupied: 'bg-red-100 dark:bg-red-900/30 border-red-300 dark:border-red-700 text-red-700 dark:text-red-400',
    reserved: 'bg-yellow-100 dark:bg-yellow-900/30 border-yellow-300 dark:border-yellow-700 text-yellow-700 dark:text-yellow-400',
  };

  const statusIcons = {
    available: Coffee,
    occupied: Users,
    reserved: Clock,
  };

  const cycleStatus = (id: number, current: string) => {
    const next = current === 'available' ? 'occupied' : current === 'occupied' ? 'reserved' : 'available';
    updateTable(id, { status: next as any });
  };

  const counts = {
    available: tables.filter(t => t.status === 'available').length,
    occupied: tables.filter(t => t.status === 'occupied').length,
    reserved: tables.filter(t => t.status === 'reserved').length,
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="page-title">Table Management</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Click on a table to change its status</p>
      </div>

      {/* Summary */}
      <div className="flex gap-4 flex-wrap">
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-green-100 dark:bg-green-900/20 text-green-700 dark:text-green-400 font-medium text-sm">
          <div className="w-3 h-3 rounded-full bg-green-500" /> Available: {counts.available}
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-red-100 dark:bg-red-900/20 text-red-700 dark:text-red-400 font-medium text-sm">
          <div className="w-3 h-3 rounded-full bg-red-500" /> Occupied: {counts.occupied}
        </div>
        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-yellow-100 dark:bg-yellow-900/20 text-yellow-700 dark:text-yellow-400 font-medium text-sm">
          <div className="w-3 h-3 rounded-full bg-yellow-500" /> Reserved: {counts.reserved}
        </div>
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {tables.map(table => {
          const Icon = statusIcons[table.status];
          return (
            <button key={table.id} onClick={() => cycleStatus(table.id, table.status)}
              className={`p-6 rounded-2xl border-2 ${statusColors[table.status]} transition-all duration-300 hover:shadow-lg hover:-translate-y-1 text-center`}>
              <Icon size={28} className="mx-auto mb-2" />
              <h3 className="text-xl font-bold font-poppins">T-{table.number}</h3>
              <p className="text-sm capitalize mt-1 font-medium">{table.status}</p>
              <p className="text-xs mt-1 opacity-70">{table.capacity} seats</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}

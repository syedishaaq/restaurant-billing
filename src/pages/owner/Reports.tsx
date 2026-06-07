import React, { useState } from 'react';
import { useData } from '../../contexts/DataContext';
import { FileText, Download } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { getDailyProfitData, formatCurrency, calculateRevenue, calculateExpenses } from '../../utils/calculations';
import { startOfMonth, endOfMonth, format, subMonths } from 'date-fns';
import { toast } from 'sonner';

type ReportType = 'daily_sales' | 'monthly_sales' | 'expense' | 'profit_loss';

export default function Reports() {
  const { orders, expenses } = useData();
  const [reportType, setReportType] = useState<ReportType>('daily_sales');

  const reports: { key: ReportType; label: string; description: string }[] = [
    { key: 'daily_sales', label: 'Daily Sales Report', description: 'Sales breakdown by day' },
    { key: 'monthly_sales', label: 'Monthly Sales Report', description: 'Monthly revenue summary' },
    { key: 'expense', label: 'Expense Report', description: 'Expense breakdown by category' },
    { key: 'profit_loss', label: 'Profit & Loss', description: 'Revenue vs expenses analysis' },
  ];

  // Daily sales last 14 days
  const dailySalesData = getDailyProfitData(orders, expenses, 14);

  // Monthly sales last 6 months
  const monthlySalesData = Array.from({ length: 6 }, (_, i) => {
    const date = subMonths(new Date(), 5 - i);
    const start = startOfMonth(date);
    const end = endOfMonth(date);
    return {
      month: format(date, 'MMM yyyy'),
      revenue: calculateRevenue(orders, start, end),
      expenses: calculateExpenses(expenses, start, end),
    };
  });

  // Expense by category
  const expByCat: Record<string, number> = {};
  expenses.forEach(e => { expByCat[e.category] = (expByCat[e.category] || 0) + e.amount; });
  const expCatData = Object.entries(expByCat).map(([name, amount]) => ({ name, amount })).sort((a, b) => b.amount - a.amount);

  const catColors = ['#f97316', '#ef4444', '#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#6366f1', '#ec4899'];

  const handleExportPDF = () => {
    toast.info('PDF export — feature ready for integration');
  };

  const handleExportExcel = () => {
    toast.info('Excel export — feature ready for integration');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="page-title">Reports & Analytics</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Generate and export detailed reports</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExportPDF} className="btn-secondary flex items-center gap-2 text-sm"><Download size={16} /> PDF</button>
          <button onClick={handleExportExcel} className="btn-secondary flex items-center gap-2 text-sm"><Download size={16} /> Excel</button>
        </div>
      </div>

      {/* Report Type Selector */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {reports.map(r => (
          <button key={r.key} onClick={() => setReportType(r.key)}
            className={`p-4 rounded-xl text-left transition-all ${reportType === r.key ? 'bg-brand-500 text-white shadow-lg shadow-brand-500/25' : 'glass-card-solid hover:shadow-card-hover'}`}>
            <FileText size={20} className="mb-2" />
            <h4 className="font-semibold text-sm">{r.label}</h4>
            <p className={`text-xs mt-1 ${reportType === r.key ? 'text-white/70' : 'text-gray-500 dark:text-gray-400'}`}>{r.description}</p>
          </button>
        ))}
      </div>

      {/* Chart */}
      <div className="glass-card-solid p-6">
        <h3 className="section-title mb-6">{reports.find(r => r.key === reportType)?.label}</h3>
        <ResponsiveContainer width="100%" height={400}>
          {reportType === 'daily_sales' ? (
            <BarChart data={dailySalesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.3} />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} formatter={(v: number) => [`₹${v.toLocaleString()}`]} />
              <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} name="Revenue" />
            </BarChart>
          ) : reportType === 'monthly_sales' ? (
            <BarChart data={monthlySalesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.3} />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} formatter={(v: number) => [`₹${v.toLocaleString()}`]} />
              <Bar dataKey="revenue" fill="#3b82f6" radius={[6, 6, 0, 0]} name="Revenue" />
              <Bar dataKey="expenses" fill="#ef4444" radius={[6, 6, 0, 0]} name="Expenses" />
            </BarChart>
          ) : reportType === 'expense' ? (
            <BarChart data={expCatData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.3} />
              <XAxis type="number" tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} stroke="#9ca3af" width={100} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} formatter={(v: number) => [`₹${v.toLocaleString()}`]} />
              <Bar dataKey="amount" radius={[0, 6, 6, 0]} name="Amount">
                {expCatData.map((_, i) => <Cell key={i} fill={catColors[i % catColors.length]} />)}
              </Bar>
            </BarChart>
          ) : (
            <BarChart data={dailySalesData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" strokeOpacity={0.3} />
              <XAxis dataKey="date" tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <YAxis tick={{ fontSize: 12 }} stroke="#9ca3af" />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }} formatter={(v: number) => [`₹${v.toLocaleString()}`]} />
              <Bar dataKey="revenue" fill="#10b981" radius={[6, 6, 0, 0]} name="Revenue" />
              <Bar dataKey="expenses" fill="#ef4444" radius={[6, 6, 0, 0]} name="Expenses" />
              <Bar dataKey="profit" radius={[6, 6, 0, 0]} name="Profit">
                {dailySalesData.map((d, i) => <Cell key={i} fill={d.profit >= 0 ? '#3b82f6' : '#f97316'} />)}
              </Bar>
            </BarChart>
          )}
        </ResponsiveContainer>
      </div>

      {/* Summary Table */}
      {reportType === 'profit_loss' && (
        <div className="glass-card-solid p-6">
          <h3 className="section-title mb-4">Profit & Loss Summary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-green-50 dark:bg-green-900/20">
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Revenue</p>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">{formatCurrency(dailySalesData.reduce((s, d) => s + d.revenue, 0))}</p>
            </div>
            <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/20">
              <p className="text-sm text-gray-500 dark:text-gray-400">Total Expenses</p>
              <p className="text-2xl font-bold text-red-600 dark:text-red-400">{formatCurrency(dailySalesData.reduce((s, d) => s + d.expenses, 0))}</p>
            </div>
            <div className="p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20">
              <p className="text-sm text-gray-500 dark:text-gray-400">Net Profit</p>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{formatCurrency(dailySalesData.reduce((s, d) => s + d.profit, 0))}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

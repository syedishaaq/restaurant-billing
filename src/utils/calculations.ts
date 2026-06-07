import type { Order, Expense } from '../types';
import { format, startOfDay, startOfWeek, startOfMonth, startOfYear, isWithinInterval, endOfDay, subDays } from 'date-fns';

export function calculateRevenue(orders: Order[], startDate?: Date, endDate?: Date): number {
  let filtered = orders.filter(o => o.status === 'delivered' || o.status === 'ready');
  if (startDate && endDate) {
    filtered = filtered.filter(o => {
      const d = new Date(o.createdAt);
      return isWithinInterval(d, { start: startOfDay(startDate), end: endOfDay(endDate) });
    });
  }
  return filtered.reduce((sum, o) => sum + o.total, 0);
}

export function calculateExpenses(expenses: Expense[], startDate?: Date, endDate?: Date): number {
  let filtered = expenses;
  if (startDate && endDate) {
    filtered = filtered.filter(e => {
      const d = new Date(e.date);
      return isWithinInterval(d, { start: startOfDay(startDate), end: endOfDay(endDate) });
    });
  }
  return filtered.reduce((sum, e) => sum + e.amount, 0);
}

export function getTodayRevenue(orders: Order[]): number {
  const today = new Date();
  return calculateRevenue(orders, today, today);
}

export function getTodayExpenses(expenses: Expense[]): number {
  const today = new Date();
  return calculateExpenses(expenses, today, today);
}

export function getMonthlyRevenue(orders: Order[]): number {
  const now = new Date();
  return calculateRevenue(orders, startOfMonth(now), now);
}

export function getMonthlyExpenses(expenses: Expense[]): number {
  const now = new Date();
  return calculateExpenses(expenses, startOfMonth(now), now);
}

export function getWeeklyRevenue(orders: Order[]): number {
  const now = new Date();
  return calculateRevenue(orders, startOfWeek(now), now);
}

export function getYearlyRevenue(orders: Order[]): number {
  const now = new Date();
  return calculateRevenue(orders, startOfYear(now), now);
}

export function getYearlyExpenses(expenses: Expense[]): number {
  const now = new Date();
  return calculateExpenses(expenses, startOfYear(now), now);
}

export function getDailyRevenueData(orders: Order[], days: number = 7) {
  const data = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = subDays(new Date(), i);
    const revenue = calculateRevenue(orders, date, date);
    data.push({
      date: format(date, 'MMM dd'),
      revenue,
    });
  }
  return data;
}

export function getDailyExpenseData(expenses: Expense[], days: number = 7) {
  const data = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = subDays(new Date(), i);
    const amount = calculateExpenses(expenses, date, date);
    data.push({
      date: format(date, 'MMM dd'),
      expenses: amount,
    });
  }
  return data;
}

export function getDailyProfitData(orders: Order[], expenses: Expense[], days: number = 7) {
  const data = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = subDays(new Date(), i);
    const revenue = calculateRevenue(orders, date, date);
    const expense = calculateExpenses(expenses, date, date);
    data.push({
      date: format(date, 'MMM dd'),
      revenue,
      expenses: expense,
      profit: revenue - expense,
    });
  }
  return data;
}

export function getTopSellingItems(orders: Order[], limit: number = 5) {
  const itemCounts: Record<string, { name: string; count: number; revenue: number }> = {};
  
  orders.filter(o => o.status === 'delivered' || o.status === 'ready').forEach(order => {
    order.items.forEach(item => {
      if (!itemCounts[item.name]) {
        itemCounts[item.name] = { name: item.name, count: 0, revenue: 0 };
      }
      itemCounts[item.name].count += item.quantity;
      itemCounts[item.name].revenue += item.price * item.quantity;
    });
  });
  
  return Object.values(itemCounts)
    .sort((a, b) => b.count - a.count)
    .slice(0, limit);
}

export function getPeakHoursData(orders: Order[]) {
  const hourCounts: number[] = new Array(24).fill(0);
  
  orders.forEach(order => {
    const hour = new Date(order.createdAt).getHours();
    hourCounts[hour]++;
  });
  
  return hourCounts.map((count, hour) => ({
    hour: `${hour.toString().padStart(2, '0')}:00`,
    orders: count,
  })).filter(h => h.orders > 0);
}

export function getTodayOrderCount(orders: Order[]): number {
  const today = format(new Date(), 'yyyy-MM-dd');
  return orders.filter(o => o.createdAt.startsWith(today)).length;
}

export function formatCurrency(amount: number): string {
  return `₹${amount.toLocaleString('en-IN')}`;
}

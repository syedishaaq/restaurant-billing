import React, { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { MenuItem, Order, Expense, Employee, TableInfo } from '../types';
import { getItem, setItem, generateId, dispatchCustomEvent } from '../utils/storage';
import { defaultMenuItems, defaultExpenses, defaultEmployees, generateSeedOrders, generateDefaultTables } from '../data/seedData';

interface DataContextType {
  // Menu
  menuItems: MenuItem[];
  addMenuItem: (item: Omit<MenuItem, 'id'>) => void;
  updateMenuItem: (id: string, item: Partial<MenuItem>) => void;
  deleteMenuItem: (id: string) => void;
  
  // Orders
  orders: Order[];
  addOrder: (order: Omit<Order, 'id'>) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;
  
  // Expenses
  expenses: Expense[];
  addExpense: (expense: Omit<Expense, 'id'>) => void;
  updateExpense: (id: string, expense: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
  
  // Employees
  employees: Employee[];
  addEmployee: (employee: Omit<Employee, 'id'>) => void;
  updateEmployee: (id: string, employee: Partial<Employee>) => void;
  deleteEmployee: (id: string) => void;
  
  // Tables
  tables: TableInfo[];
  updateTable: (id: number, table: Partial<TableInfo>) => void;
  
  // Counter
  nextOrderNumber: () => number;
}

const DataContext = createContext<DataContextType | null>(null);

export function DataProvider({ children }: { children: ReactNode }) {
  const [menuItems, setMenuItems] = useState<MenuItem[]>(() => {
    return getItem<MenuItem[]>('menuItems') || defaultMenuItems;
  });
  
  const [orders, setOrders] = useState<Order[]>(() => {
    return getItem<Order[]>('orders') || generateSeedOrders();
  });
  
  const [expenses, setExpenses] = useState<Expense[]>(() => {
    return getItem<Expense[]>('expenses') || defaultExpenses;
  });
  
  const [employees, setEmployees] = useState<Employee[]>(() => {
    return getItem<Employee[]>('employees') || defaultEmployees;
  });
  
  const [tables, setTables] = useState<TableInfo[]>(() => {
    return getItem<TableInfo[]>('tables') || generateDefaultTables();
  });

  // Persist all data
  useEffect(() => { setItem('menuItems', menuItems); }, [menuItems]);
  useEffect(() => { setItem('orders', orders); }, [orders]);
  useEffect(() => { setItem('expenses', expenses); }, [expenses]);
  useEffect(() => { setItem('employees', employees); }, [employees]);
  useEffect(() => { setItem('tables', tables); }, [tables]);

  // Menu CRUD
  const addMenuItem = (item: Omit<MenuItem, 'id'>) => {
    setMenuItems(prev => [...prev, { ...item, id: generateId() }]);
  };
  const updateMenuItem = (id: string, updates: Partial<MenuItem>) => {
    setMenuItems(prev => prev.map(m => m.id === id ? { ...m, ...updates } : m));
  };
  const deleteMenuItem = (id: string) => {
    setMenuItems(prev => prev.filter(m => m.id !== id));
  };

  // Orders
  const addOrder = (order: Omit<Order, 'id'>) => {
    const newOrder = { ...order, id: generateId() };
    setOrders(prev => [newOrder, ...prev]);
    dispatchCustomEvent('newOrder', newOrder);
  };
  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status, updatedAt: new Date().toISOString() } : o));
    dispatchCustomEvent('orderUpdate', { id, status });
  };

  // Expenses CRUD
  const addExpense = (expense: Omit<Expense, 'id'>) => {
    setExpenses(prev => [...prev, { ...expense, id: generateId() }]);
  };
  const updateExpense = (id: string, updates: Partial<Expense>) => {
    setExpenses(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  };
  const deleteExpense = (id: string) => {
    setExpenses(prev => prev.filter(e => e.id !== id));
  };

  // Employees CRUD
  const addEmployee = (employee: Omit<Employee, 'id'>) => {
    setEmployees(prev => [...prev, { ...employee, id: generateId() }]);
  };
  const updateEmployee = (id: string, updates: Partial<Employee>) => {
    setEmployees(prev => prev.map(e => e.id === id ? { ...e, ...updates } : e));
  };
  const deleteEmployee = (id: string) => {
    setEmployees(prev => prev.filter(e => e.id !== id));
  };

  // Tables
  const updateTable = (id: number, updates: Partial<TableInfo>) => {
    setTables(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  // Order number
  const nextOrderNumber = () => {
    const max = orders.reduce((m, o) => Math.max(m, o.orderNumber), 1000);
    return max + 1;
  };

  return (
    <DataContext.Provider value={{
      menuItems, addMenuItem, updateMenuItem, deleteMenuItem,
      orders, addOrder, updateOrderStatus,
      expenses, addExpense, updateExpense, deleteExpense,
      employees, addEmployee, updateEmployee, deleteEmployee,
      tables, updateTable,
      nextOrderNumber,
    }}>
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const ctx = useContext(DataContext);
  if (!ctx) throw new Error('useData must be used within DataProvider');
  return ctx;
}

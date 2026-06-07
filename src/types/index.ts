export interface User {
  id: string;
  username: string;
  password: string;
  role: 'owner' | 'cashier' | 'kitchen';
  name: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  available: boolean;
  description?: string;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface OrderItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export interface Order {
  id: string;
  orderNumber: number;
  items: OrderItem[];
  subtotal: number;
  total: number;
  status: 'new' | 'preparing' | 'ready' | 'delivered';
  paymentMethod: 'cash' | 'upi' | 'card';
  customerName?: string;
  customerPhone?: string;
  tableNumber?: number;
  cashierName: string;
  createdAt: string;
  updatedAt: string;
}

export interface Expense {
  id: string;
  name: string;
  category: string;
  amount: number;
  date: string;
  notes?: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  salary: number;
  contactNumber: string;
  joiningDate: string;
  status: 'active' | 'inactive';
}

export interface DashboardStats {
  todayRevenue: number;
  totalOrders: number;
  totalBills: number;
  totalExpenses: number;
  netProfit: number;
  monthlyRevenue: number;
  monthlyExpenses: number;
  monthlyProfit: number;
}

export interface TableInfo {
  id: number;
  number: number;
  status: 'available' | 'occupied' | 'reserved';
  capacity: number;
  currentOrderId?: string;
}

export type ExpenseCategory = 
  | 'Vegetables'
  | 'Chicken'
  | 'Fish'
  | 'Gas'
  | 'Staff Salary'
  | 'Electricity'
  | 'Rent'
  | 'Other';

export type FoodCategory =
  | 'Starters'
  | 'Main Course'
  | 'Rice'
  | 'Juice'
  | 'Desserts'
  | 'Shawarma'
  | 'Noodles';

import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import { Toaster } from 'sonner';
import Login from './pages/Login';
import OwnerLayout from './pages/owner/OwnerLayout';
import Dashboard from './pages/owner/Dashboard';
import MenuManagement from './pages/owner/MenuManagement';
import ExpenseManagement from './pages/owner/ExpenseManagement';
import EmployeeManagement from './pages/owner/EmployeeManagement';
import Reports from './pages/owner/Reports';
import OrderHistory from './pages/owner/OrderHistory';
import TableManagement from './pages/owner/TableManagement';
import CashierLayout from './pages/cashier/CashierLayout';
import BillingScreen from './pages/cashier/BillingScreen';
import KitchenDisplay from './pages/kitchen/KitchenDisplay';

function ProtectedRoute({ children, roles }: { children: React.ReactNode; roles: string[] }) {
  const { user, isAuthenticated } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (!roles.includes(user!.role)) return <Navigate to="/login" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <>
      <Toaster 
        position="top-right" 
        richColors 
        toastOptions={{
          style: { fontFamily: 'Inter, sans-serif' },
        }}
      />
      <Routes>
        <Route path="/login" element={<Login />} />
        
        {/* Owner Routes */}
        <Route path="/owner" element={
          <ProtectedRoute roles={['owner']}>
            <OwnerLayout />
          </ProtectedRoute>
        }>
          <Route index element={<Dashboard />} />
          <Route path="menu" element={<MenuManagement />} />
          <Route path="expenses" element={<ExpenseManagement />} />
          <Route path="employees" element={<EmployeeManagement />} />
          <Route path="reports" element={<Reports />} />
          <Route path="orders" element={<OrderHistory />} />
          <Route path="tables" element={<TableManagement />} />
        </Route>

        {/* Cashier Routes */}
        <Route path="/cashier" element={
          <ProtectedRoute roles={['cashier']}>
            <CashierLayout />
          </ProtectedRoute>
        }>
          <Route index element={<BillingScreen />} />
        </Route>

        {/* Kitchen Routes */}
        <Route path="/kitchen" element={
          <ProtectedRoute roles={['kitchen']}>
            <KitchenDisplay />
          </ProtectedRoute>
        } />

        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    </>
  );
}

import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import {
  LayoutDashboard, UtensilsCrossed, Receipt, Users, FileBarChart,
  ClipboardList, TableProperties, LogOut, Sun, Moon, Menu, X, ChevronLeft
} from 'lucide-react';

const navItems = [
  { to: '/owner', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/owner/menu', icon: UtensilsCrossed, label: 'Menu Management' },
  { to: '/owner/expenses', icon: Receipt, label: 'Expenses' },
  { to: '/owner/employees', icon: Users, label: 'Employees' },
  { to: '/owner/reports', icon: FileBarChart, label: 'Reports' },
  { to: '/owner/orders', icon: ClipboardList, label: 'Order History' },
  { to: '/owner/tables', icon: TableProperties, label: 'Tables' },
];

export default function OwnerLayout() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className={`flex items-center ${sidebarOpen ? 'px-6' : 'px-3 justify-center'} py-6 border-b border-gray-100 dark:border-gray-700/50`}>
        {sidebarOpen ? (
          <div className="flex items-center gap-3">
            <img src="/images/logo.svg" alt="Logo" className="h-10 w-auto" />
          </div>
        ) : (
          <img src="/images/logo.svg" alt="Logo" className="h-8 w-auto" />
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
        {navItems.map(item => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            onClick={() => setMobileOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl font-medium text-sm transition-all duration-200 group
              ${isActive
                ? 'bg-gradient-to-r from-brand-500 to-brand-600 text-white shadow-lg shadow-brand-500/25'
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 hover:text-gray-900 dark:hover:text-white'
              } ${!sidebarOpen ? 'justify-center' : ''}`
            }
          >
            <item.icon size={20} className="flex-shrink-0" />
            {sidebarOpen && <span>{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="px-3 py-4 border-t border-gray-100 dark:border-gray-700/50 space-y-2">
        <button onClick={toggleTheme}
          className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800/50 transition ${!sidebarOpen ? 'justify-center' : ''}`}>
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
          {sidebarOpen && <span>{isDark ? 'Light Mode' : 'Dark Mode'}</span>}
        </button>
        <button onClick={handleLogout}
          className={`flex items-center gap-3 w-full px-3 py-2.5 rounded-xl text-sm font-medium text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition ${!sidebarOpen ? 'justify-center' : ''}`}>
          <LogOut size={20} />
          {sidebarOpen && <span>Logout</span>}
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-restaurant-cream dark:bg-restaurant-warmBlack">
      {/* Desktop Sidebar */}
      <aside className={`hidden lg:block glass-sidebar ${sidebarOpen ? 'w-64' : 'w-20'} transition-all duration-300 relative flex-shrink-0`}>
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute -right-3 top-20 z-50 w-6 h-6 rounded-full bg-brand-500 text-white flex items-center justify-center shadow-lg hover:bg-brand-600 transition"
        >
          <ChevronLeft size={14} className={`transition-transform ${!sidebarOpen ? 'rotate-180' : ''}`} />
        </button>
        <SidebarContent />
      </aside>

      {/* Mobile Overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setMobileOpen(false)} />
          <aside className="absolute left-0 top-0 bottom-0 w-72 bg-white dark:bg-gray-900 shadow-2xl">
            <button onClick={() => setMobileOpen(false)} className="absolute right-3 top-3 p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800">
              <X size={20} />
            </button>
            <SidebarContent />
          </aside>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 min-h-screen overflow-auto">
        {/* Top Bar */}
        <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 px-4 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => setMobileOpen(true)} className="lg:hidden p-2 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800">
                <Menu size={20} />
              </button>
              <div>
                <h2 className="text-sm font-medium text-gray-500 dark:text-gray-400">Welcome back,</h2>
                <p className="text-lg font-semibold font-poppins text-gray-900 dark:text-white">{user?.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="hidden sm:block text-right">
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  {new Date().toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-brand-400 to-brand-600 flex items-center justify-center text-white font-bold">
                {user?.name.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-4 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

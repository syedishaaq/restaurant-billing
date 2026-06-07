import React from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useTheme } from '../../contexts/ThemeContext';
import { LogOut, Sun, Moon } from 'lucide-react';

export default function CashierLayout() {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-restaurant-cream dark:bg-restaurant-warmBlack">
      {/* Top Bar */}
      <header className="sticky top-0 z-40 bg-white/80 dark:bg-gray-900/80 backdrop-blur-xl border-b border-gray-100 dark:border-gray-800 px-4 lg:px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="/images/logo.svg" alt="Logo" className="h-10 w-auto" />
            <div className="hidden sm:block">
              <p className="text-xs text-gray-500 dark:text-gray-400">Cashier Portal</p>
              <p className="font-semibold text-sm text-gray-900 dark:text-white">{user?.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button onClick={toggleTheme} className="btn-ghost p-2">
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button onClick={() => { logout(); navigate('/login'); }} className="btn-ghost p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
              <LogOut size={18} />
            </button>
          </div>
        </div>
      </header>
      <Outlet />
    </div>
  );
}

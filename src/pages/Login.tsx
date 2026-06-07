import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { Eye, EyeOff, ChefHat, LogIn } from 'lucide-react';
import { toast } from 'sonner';

export default function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate loading
    await new Promise(r => setTimeout(r, 600));
    
    const success = login(username, password);
    if (success) {
      toast.success('Welcome back!', { description: 'Login successful' });
      const user = JSON.parse(localStorage.getItem('alrahim_currentUser') || '{}');
      if (user.role === 'owner') navigate('/owner');
      else if (user.role === 'cashier') navigate('/cashier');
      else if (user.role === 'kitchen') navigate('/kitchen');
    } else {
      toast.error('Login failed', { description: 'Invalid username or password' });
    }
    setIsLoading(false);
  };

  return (
    <div className="min-h-screen flex bg-gray-900">
      {/* Left Side - Login Form */}
      <div className="w-full lg:w-[45%] flex flex-col justify-center px-8 sm:px-12 lg:px-16 xl:px-24 bg-white dark:bg-gray-900 relative z-10">
        {/* Logo */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <img src="/images/logo.svg" alt="AL-RAHIM BIRIYANI" className="h-16 w-auto" />
          </div>
        </div>

        {/* Welcome Text */}
        <div className="mb-8">
          <h1 className="text-3xl lg:text-4xl font-bold font-poppins text-gray-900 dark:text-white mb-2">
            Welcome Back
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-base">
            Sign in with your username and password.
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              Username
            </label>
            <div className="relative">
              <input
                id="login-username"
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder="Enter username"
                className="input-field pr-10"
                required
              />
              {username && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  <div className="w-5 h-5 rounded-full bg-green-500 flex items-center justify-center">
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="Enter password"
                className="input-field pr-10"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <label className="flex items-center gap-2 cursor-pointer">
              <div className={`w-5 h-5 rounded border-2 flex items-center justify-center transition-all ${remember ? 'bg-green-500 border-green-500' : 'border-gray-300 dark:border-gray-600'}`}
                   onClick={() => setRemember(!remember)}>
                {remember && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Remember me</span>
            </label>
            <button type="button" className="text-sm text-brand-600 hover:text-brand-700 font-medium">
              Forgot Password?
            </button>
          </div>

          <button
            id="login-submit"
            type="submit"
            disabled={isLoading}
            className="w-full btn-primary py-3.5 text-base flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
              <>
                <LogIn size={18} />
                Sign In
              </>
            )}
          </button>
        </form>


      </div>

      {/* Right Side - Background Image */}
      <div className="hidden lg:block lg:w-[55%] relative overflow-hidden">
        <img
          src="/images/login-bg.png"
          alt="Fresh food and ingredients"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-l from-transparent via-black/20 to-black/50" />
        
        {/* Overlay Text */}
        <div className="absolute bottom-12 left-12 right-12">
          <div className="glass-card p-6 bg-black/40 backdrop-blur-md border-white/10">
            <h2 className="text-2xl font-bold font-poppins text-white mb-2">
              AL-RAHIM BIRIYANI
            </h2>
            <p className="text-white/80 text-sm">
              Professional Billing & Management System — Manage your restaurant, track orders, and grow your business.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

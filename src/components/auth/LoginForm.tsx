import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, Lock, ArrowRight, TrendingUp } from 'lucide-react';
import { useAuthStore } from '../../store';
import { Button, Card, CardContent } from '../ui';
import { motion } from 'motion/react';

export const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const login = useAuthStore((state) => state.login);
  const navigate = useNavigate();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Simulate API call
    setTimeout(() => {
      if (email && password) {
        login(email, email.split('@')[0]);
        navigate('/dashboard');
      } else {
        setError('Please fill in all fields');
      }
      setIsLoading(false);
    }, 1500);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-zinc-950 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="flex flex-col items-center mb-8">
          <div className="w-12 h-12 bg-zinc-900 dark:bg-zinc-100 rounded-2xl flex items-center justify-center mb-4 shadow-xl">
            <TrendingUp className="w-7 h-7 text-white dark:text-zinc-900" />
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">FinTrack</h1>
          <p className="text-zinc-500 dark:text-zinc-400 mt-2">Professional Wealth Analytics</p>
        </div>

        <Card className="border-none shadow-2xl bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl">
          <CardContent className="p-8">
            <div className="mb-8">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">Welcome Back 👋</h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mt-1">Enter your credentials to access your dashboard</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Email Address</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Password</label>
                  <a href="#" className="text-xs font-semibold text-zinc-900 dark:text-zinc-100 hover:underline">Forgot password?</a>
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 transition-all"
                    required
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input type="checkbox" id="remember" className="rounded border-zinc-300 text-zinc-900 focus:ring-zinc-900" />
                <label htmlFor="remember" className="text-xs text-zinc-500 dark:text-zinc-400">Remember me for 30 days</label>
              </div>

              {error && (
                <p className="text-xs font-medium text-red-500 bg-red-50 dark:bg-red-900/20 p-2 rounded-lg">{error}</p>
              )}

              <Button type="submit" className="w-full py-6 rounded-xl" isLoading={isLoading}>
                Sign In
                {!isLoading && <ArrowRight className="ml-2 w-4 h-4" />}
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800 text-center">
              <p className="text-sm text-zinc-500 dark:text-zinc-400">
                Don't have an account? <a href="#" className="font-bold text-zinc-900 dark:text-zinc-100 hover:underline">Create Account</a>
              </p>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
};

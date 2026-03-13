import React, { useState } from 'react';
import { Search, Bell, Moon, Sun, ChevronDown } from 'lucide-react';
import { useAuthStore, useFinanceStore } from '../../store';
import { useDarkMode, useClickOutside } from '../../hooks';

export const Navbar = () => {
  const user = useAuthStore((state) => state.user);
  const { isDark, toggle } = useDarkMode();
  const { dateRange, setDateRange, setSearchQuery } = useFinanceStore();
  const [isDateDropdownOpen, setIsDateDropdownOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);

  const dateRef = useClickOutside(() => setIsDateDropdownOpen(false));
  const notificationRef = useClickOutside(() => setIsNotificationOpen(false));

  return (
    <header className="sticky top-0 z-40 w-full bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
      <div className="px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-4 flex-1 max-w-xl">
          <div className="relative w-full">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-400" />
            <input
              type="text"
              placeholder="Search transactions, reports..."
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-zinc-100 dark:bg-zinc-900 border-none rounded-xl text-sm focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 transition-all"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative" ref={dateRef}>
            <div 
              onClick={() => setIsDateDropdownOpen(!isDateDropdownOpen)}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-zinc-100 dark:bg-zinc-900 rounded-lg cursor-pointer hover:bg-zinc-200 dark:hover:bg-zinc-800 transition-colors"
            >
              <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">{dateRange}</span>
              <ChevronDown className="w-4 h-4 text-zinc-400" />
            </div>
            
            {isDateDropdownOpen && (
              <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl z-50 overflow-hidden">
                {['Last 7 Days', 'Last 30 Days', 'Last 90 Days', 'This Year'].map((range) => (
                  <button
                    key={range}
                    onClick={() => {
                      setDateRange(range);
                      setIsDateDropdownOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-sm hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                  >
                    {range}
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
            >
              {isDark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
            <div className="relative" ref={notificationRef}>
              <button 
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors relative"
              >
                <Bell className="w-5 h-5" />
                <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white dark:border-zinc-950"></span>
              </button>

              {isNotificationOpen && (
                <div className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl shadow-xl z-50 overflow-hidden">
                  <div className="p-4 border-b border-zinc-100 dark:border-zinc-800">
                    <h4 className="font-bold">Notifications</h4>
                  </div>
                  <div className="p-2">
                    <div className="p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer transition-colors">
                      <p className="text-sm font-medium">Budget Alert</p>
                      <p className="text-xs text-zinc-500">You've reached 80% of your Food budget.</p>
                    </div>
                    <div className="p-3 hover:bg-zinc-50 dark:hover:bg-zinc-800 rounded-lg cursor-pointer transition-colors">
                      <p className="text-sm font-medium">New Feature</p>
                      <p className="text-xs text-zinc-500">Investment tracking is now available!</p>
                    </div>
                  </div>
                  <div className="p-3 text-center border-t border-zinc-100 dark:border-zinc-800">
                    <button className="text-xs font-bold text-zinc-500 hover:text-zinc-900 transition-colors">View All</button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="h-8 w-px bg-zinc-200 dark:border-zinc-800 mx-2"></div>

          <div className="flex items-center gap-3 pl-2 cursor-pointer group">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{user?.name}</p>
              <p className="text-xs text-zinc-500 dark:text-zinc-400">{user?.email}</p>
            </div>
            <img
              src={user?.avatar}
              alt={user?.name}
              className="w-9 h-9 rounded-full border border-zinc-200 dark:border-zinc-800 group-hover:ring-2 group-hover:ring-zinc-900 dark:group-hover:ring-zinc-100 transition-all"
            />
          </div>
        </div>
      </div>
    </header>
  );
};

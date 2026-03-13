import React from 'react';
import { Shield, Plane, Laptop, MoreHorizontal } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, ProgressBar } from '../ui';
import { formatCurrency } from '../../utils';
import { useFinanceStore } from '../../store';

const iconMap: Record<string, any> = {
  Shield,
  Plane,
  Laptop,
};

export const SavingsGoals = () => {
  const goals = useFinanceStore((state) => state.savingsGoals);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Savings Goals</CardTitle>
        <button 
          onClick={() => alert('Goal management options coming soon!')}
          className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
        >
          <MoreHorizontal className="w-5 h-5 text-zinc-400" />
        </button>
      </CardHeader>
      <CardContent className="space-y-6">
        {goals.map((goal) => {
          const Icon = iconMap[goal.icon] || Shield;
          const percentage = Math.round((goal.saved / goal.target) * 100);
          
          return (
            <div key={goal.id} className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
                    <Icon className="w-5 h-5 text-zinc-600 dark:text-zinc-400" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">{goal.name}</p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {formatCurrency(goal.saved)} of {formatCurrency(goal.target)}
                    </p>
                  </div>
                </div>
                <span className="text-sm font-bold text-zinc-900 dark:text-zinc-100">{percentage}%</span>
              </div>
              <ProgressBar value={goal.saved} max={goal.target} color="bg-zinc-900 dark:bg-zinc-100" />
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
};

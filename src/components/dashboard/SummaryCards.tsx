import React from 'react';
import { Wallet, TrendingUp, TrendingDown, Landmark, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Card, CardContent } from '../ui';
import { formatCurrency, formatPercent, cn } from '../../utils';
import { useFinanceStore } from '../../store';

export const SummaryCards = () => {
  const summary = useFinanceStore((state) => state.summary);

  const cards = [
    {
      title: 'Total Balance',
      value: summary.totalBalance,
      change: summary.balanceChange,
      icon: Wallet,
      color: 'text-blue-600 bg-blue-50 dark:bg-blue-900/20',
    },
    {
      title: 'Monthly Income',
      value: summary.monthlyIncome,
      change: summary.incomeChange,
      icon: TrendingUp,
      color: 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20',
    },
    {
      title: 'Monthly Expenses',
      value: summary.monthlyExpenses,
      change: summary.expensesChange,
      icon: TrendingDown,
      color: 'text-rose-600 bg-rose-50 dark:bg-rose-900/20',
    },
    {
      title: 'Investment Value',
      value: summary.investmentValue,
      change: summary.investmentChange,
      icon: Landmark,
      color: 'text-amber-600 bg-amber-50 dark:bg-amber-900/20',
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {cards.map((card) => (
        <Card key={card.title} className="hover:shadow-md transition-shadow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className={cn('p-2.5 rounded-xl', card.color)}>
                <card.icon className="w-6 h-6" />
              </div>
              <div className={cn(
                'flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full',
                card.change >= 0 
                  ? 'text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20' 
                  : 'text-rose-600 bg-rose-50 dark:bg-rose-900/20'
              )}>
                {card.change >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {formatPercent(card.change)}
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500 dark:text-zinc-400">{card.title}</p>
              <h3 className="text-2xl font-bold mt-1 text-zinc-900 dark:text-zinc-100">
                {formatCurrency(card.value)}
              </h3>
              <div className="mt-4 h-1 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                <div 
                  className={cn('h-full rounded-full', card.change >= 0 ? 'bg-emerald-500' : 'bg-rose-500')}
                  style={{ width: `${Math.abs(card.change) * 2}%` }}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

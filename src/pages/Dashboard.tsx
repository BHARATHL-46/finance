import React, { useState } from 'react';
import { DashboardLayout } from '../components/layout';
import { Modal, Button } from '../components/ui';
import { 
  SummaryCards, 
  SavingsGoals, 
  ExpensePieChart, 
  MonthlySpendingChart, 
  IncomeExpenseChart, 
  InvestmentGrowthChart 
} from '../components/dashboard';
import { TransactionsTable } from '../components/transactions';
import { useFinanceStore } from '../store';
import { motion } from 'motion/react';

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0 }
};

export const Dashboard = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const addTransaction = useFinanceStore((state) => state.addTransaction);

  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Food',
    type: 'expense'
  });

  const handleDownload = () => {
    setIsDownloading(true);
    setTimeout(() => {
      setIsDownloading(false);
      alert('Report downloaded successfully!');
    }, 2000);
  };

  const handleAddTransaction = (e: React.FormEvent) => {
    e.preventDefault();
    const newTransaction = {
      id: Math.random().toString(36).substr(2, 9),
      date: new Date().toISOString().split('T')[0],
      description: formData.description,
      amount: parseFloat(formData.amount),
      category: formData.category as any,
      type: formData.type as any,
      status: 'completed' as const
    };
    addTransaction(newTransaction);
    setIsAddModalOpen(false);
    setFormData({ description: '', amount: '', category: 'Food', type: 'expense' });
  };

  return (
    <DashboardLayout>
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="space-y-8"
      >
        <motion.div variants={item}>
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">Financial Overview</h1>
              <p className="text-zinc-500 dark:text-zinc-400 mt-1">Track your wealth and spending habits in real-time.</p>
            </div>
            <div className="flex items-center gap-3">
              <Button 
                variant="outline" 
                onClick={handleDownload}
                isLoading={isDownloading}
                className="rounded-xl"
              >
                Download Report
              </Button>
              <Button 
                onClick={() => setIsAddModalOpen(true)}
                className="rounded-xl"
              >
                Add Transaction
              </Button>
            </div>
          </div>
          <SummaryCards />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div variants={item} className="lg:col-span-2">
            <InvestmentGrowthChart />
          </motion.div>
          <motion.div variants={item}>
            <ExpensePieChart />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div variants={item}>
            <IncomeExpenseChart />
          </motion.div>
          <motion.div variants={item}>
            <MonthlySpendingChart />
          </motion.div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <motion.div variants={item} className="lg:col-span-2">
            <TransactionsTable />
          </motion.div>
          <motion.div variants={item}>
            <SavingsGoals />
          </motion.div>
        </div>
      </motion.div>

      <Modal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        title="Add New Transaction"
      >
        <form onSubmit={handleAddTransaction} className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <input
              type="text"
              required
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 transition-all"
              placeholder="e.g. Grocery Shopping"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Amount</label>
              <input
                type="number"
                required
                step="0.01"
                value={formData.amount}
                onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
                className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 transition-all"
                placeholder="0.00"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Type</label>
              <select
                value={formData.type}
                onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 transition-all"
              >
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium">Category</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-100 transition-all"
            >
              <option value="Food">Food</option>
              <option value="Rent">Rent</option>
              <option value="Transport">Transport</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Shopping">Shopping</option>
              <option value="Utilities">Utilities</option>
              <option value="Income">Income</option>
              <option value="Investment">Investment</option>
            </select>
          </div>
          <div className="pt-4">
            <Button type="submit" className="w-full rounded-xl">
              Save Transaction
            </Button>
          </div>
        </form>
      </Modal>
    </DashboardLayout>
  );
};

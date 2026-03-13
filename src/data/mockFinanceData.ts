import { Transaction, MonthlyData, InvestmentData, ExpenseCategory, SavingsGoal, FinanceSummary } from '../types/finance';

export const mockSummary: FinanceSummary = {
  totalBalance: 45231.89,
  monthlyIncome: 8400.00,
  monthlyExpenses: 3240.50,
  investmentValue: 12850.40,
  balanceChange: 12.5,
  incomeChange: 8.2,
  expensesChange: -4.3,
  investmentChange: 15.7,
};

export const mockMonthlyData: MonthlyData[] = [
  { month: 'Jan', income: 7200, expenses: 3100 },
  { month: 'Feb', income: 7500, expenses: 2800 },
  { month: 'Mar', income: 8100, expenses: 3400 },
  { month: 'Apr', income: 7800, expenses: 3000 },
  { month: 'May', income: 8400, expenses: 3200 },
  { month: 'Jun', income: 8200, expenses: 3500 },
  { month: 'Jul', income: 8900, expenses: 3100 },
  { month: 'Aug', income: 8500, expenses: 3300 },
  { month: 'Sep', income: 9100, expenses: 3600 },
  { month: 'Oct', income: 8800, expenses: 3200 },
  { month: 'Nov', income: 9400, expenses: 3400 },
  { month: 'Dec', income: 9800, expenses: 3800 },
];

export const mockInvestmentGrowth: InvestmentData[] = [
  { month: 'Jan', value: 5000 },
  { month: 'Feb', value: 5400 },
  { month: 'Mar', value: 5800 },
  { month: 'Apr', value: 6200 },
  { month: 'May', value: 7100 },
  { month: 'Jun', value: 7800 },
  { month: 'Jul', value: 8500 },
  { month: 'Aug', value: 9200 },
  { month: 'Sep', value: 10100 },
  { month: 'Oct', value: 11200 },
  { month: 'Nov', value: 12100 },
  { month: 'Dec', value: 12850 },
];

export const mockExpenseCategories: ExpenseCategory[] = [
  { name: 'Rent', value: 1500, color: '#6366f1' },
  { name: 'Food', value: 600, color: '#10b981' },
  { name: 'Transport', value: 300, color: '#f59e0b' },
  { name: 'Entertainment', value: 400, color: '#ec4899' },
  { name: 'Shopping', value: 250, color: '#8b5cf6' },
  { name: 'Utilities', value: 190, color: '#06b6d4' },
];

export const mockSavingsGoals: SavingsGoal[] = [
  { id: '1', name: 'Emergency Fund', target: 10000, saved: 6500, icon: 'Shield' },
  { id: '2', name: 'Vacation', target: 3000, saved: 1800, icon: 'Plane' },
  { id: '3', name: 'New Laptop', target: 2500, saved: 1200, icon: 'Laptop' },
];

export const mockTransactions: Transaction[] = [
  { id: '1', date: '2024-03-10', description: 'Apple Store', category: 'Shopping', type: 'expense', amount: 1299.00, status: 'completed' },
  { id: '2', date: '2024-03-09', description: 'Monthly Salary', category: 'Income', type: 'income', amount: 5400.00, status: 'completed' },
  { id: '3', date: '2024-03-08', description: 'Whole Foods', category: 'Food', type: 'expense', amount: 156.40, status: 'completed' },
  { id: '4', date: '2024-03-07', description: 'Uber Trip', category: 'Transport', type: 'expense', amount: 24.50, status: 'completed' },
  { id: '5', date: '2024-03-06', description: 'Netflix Subscription', category: 'Entertainment', type: 'expense', amount: 19.99, status: 'completed' },
  { id: '6', date: '2024-03-05', description: 'Rent Payment', category: 'Rent', type: 'expense', amount: 1500.00, status: 'completed' },
  { id: '7', date: '2024-03-04', description: 'Stock Dividend', category: 'Investment', type: 'income', amount: 125.50, status: 'completed' },
  { id: '8', date: '2024-03-03', description: 'Electric Bill', category: 'Utilities', type: 'expense', amount: 85.00, status: 'pending' },
  { id: '9', date: '2024-03-02', description: 'Starbucks', category: 'Food', type: 'expense', amount: 6.50, status: 'completed' },
  { id: '10', date: '2024-03-01', description: 'Gym Membership', category: 'Shopping', type: 'expense', amount: 50.00, status: 'completed' },
];

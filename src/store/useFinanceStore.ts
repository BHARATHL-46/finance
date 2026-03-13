import { create } from 'zustand';
import { mockSummary, mockMonthlyData, mockInvestmentGrowth, mockExpenseCategories, mockSavingsGoals, mockTransactions } from '../data/mockFinanceData';
import { Transaction, MonthlyData, InvestmentData, ExpenseCategory, SavingsGoal, FinanceSummary } from '../types/finance';

interface FinanceState {
  summary: FinanceSummary;
  monthlyData: MonthlyData[];
  investmentGrowth: InvestmentData[];
  expenseCategories: ExpenseCategory[];
  savingsGoals: SavingsGoal[];
  transactions: Transaction[];
  searchQuery: string;
  dateRange: string;
  setSearchQuery: (query: string) => void;
  setDateRange: (range: string) => void;
  addTransaction: (transaction: Transaction) => void;
}

export const useFinanceStore = create<FinanceState>((set) => ({
  summary: mockSummary,
  monthlyData: mockMonthlyData,
  investmentGrowth: mockInvestmentGrowth,
  expenseCategories: mockExpenseCategories,
  savingsGoals: mockSavingsGoals,
  transactions: mockTransactions,
  searchQuery: '',
  dateRange: 'Last 30 Days',
  setSearchQuery: (query) => set({ searchQuery: query }),
  setDateRange: (range) => set({ dateRange: range }),
  addTransaction: (transaction) => set((state) => ({ 
    transactions: [transaction, ...state.transactions] 
  })),
}));

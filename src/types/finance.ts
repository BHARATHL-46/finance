export interface Transaction {
  id: string;
  date: string;
  description: string;
  category: 'Food' | 'Rent' | 'Transport' | 'Entertainment' | 'Shopping' | 'Utilities' | 'Income' | 'Investment';
  type: 'income' | 'expense';
  amount: number;
  status: 'completed' | 'pending' | 'failed';
}

export interface MonthlyData {
  month: string;
  income: number;
  expenses: number;
}

export interface InvestmentData {
  month: string;
  value: number;
}

export interface ExpenseCategory {
  name: string;
  value: number;
  color: string;
}

export interface SavingsGoal {
  id: string;
  name: string;
  target: number;
  saved: number;
  icon: string;
}

export interface FinanceSummary {
  totalBalance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  investmentValue: number;
  balanceChange: number;
  incomeChange: number;
  expensesChange: number;
  investmentChange: number;
}

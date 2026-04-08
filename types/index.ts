export type TransactionType = 'Personal' | 'Co-op';

export interface Category {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export interface Transaction {
  id: string;
  amount: number;
  description: string;
  date: string;
  categoryId: string;
  type: TransactionType;
}

export interface Budget {
  total: number;
  spent: number;
}

export interface CategoryBudget {
  categoryId: string;
  limit: number;
  spent: number;
}

export interface SharedAccount {
  id: string;
  name: string;
  spent: number;
}

export interface NotificationItem {
  id: string;
  title: string;
  description: string;
  date: string;
  isRead: boolean;
  type: 'alert' | 'info';
}

export interface User {
  id: string;
  email: string;
  username: string;
  displayName?: string;
  partnerId?: string; // For shared budgets
}

import { Category, CategoryBudget, NotificationItem, SharedAccount, Transaction } from '../types';

export const mockCategories: Category[] = [
  { id: '1', name: 'Food', icon: 'fast-food-outline', color: '#FF9800' },
  { id: '2', name: 'Transport', icon: 'car-outline', color: '#2196F3' },
  { id: '3', name: 'Entertainment', icon: 'ticket-outline', color: '#E91E63' },
  { id: '4', name: 'Household', icon: 'home-outline', color: '#4CAF50' },
  { id: '5', name: 'Utilities', icon: 'flash-outline', color: '#FFC107' },
];

export const mockTransactions: Transaction[] = [
  { id: 't1', amount: 450.50, description: 'Grocery Shopping', date: 'Today', categoryId: '1', type: 'Co-op' },
  { id: 't2', amount: 120.00, description: 'Electricity Bill', date: 'Yesterday', categoryId: '5', type: 'Co-op' },
  { id: 't3', amount: 15.75, description: 'Uber Ride', date: 'Mar 24', categoryId: '2', type: 'Personal' },
  { id: 't4', amount: 85.00, description: 'Concert Tickets', date: 'Mar 22', categoryId: '3', type: 'Personal' },
];

export const mockPersonalBudget = {
  total: 2500, // Derived to make the math roughly align with Figma
  spent: 618.65,
};

export const mockCoopBudget = {
  total: 5000,
  spent: 602.90, // $5000 - $4397.10 remaining = $602.90 spent
  contribution: 2500
};

export const mockSharedAccounts: SharedAccount[] = [
  { id: 'sa1', name: 'Household', spent: 602.90 },
  { id: 'sa2', name: 'Vacation Fund', spent: 0 },
];

export const mockCategoryBudgets: CategoryBudget[] = [
  { categoryId: '1', limit: 600, spent: 302.73 },
  { categoryId: '2', limit: 150, spent: 15.75 },
  { categoryId: '3', limit: 100, spent: 85.00 },
];

export const mockAlerts: NotificationItem[] = [
  { id: 'a1', title: 'Partner spent $52.00', description: 'At Trader Joe\'s for Groceries', date: 'Today', isRead: false, type: 'info' },
  { id: 'a2', title: 'Household budget at 95%', description: 'You are close to your limit for Household this month.', date: 'Today', isRead: false, type: 'alert' },
  { id: 'a3', title: 'New Transaction Added', description: 'You added a manual transaction for $15.75.', date: 'Yesterday', isRead: true, type: 'info' },
];

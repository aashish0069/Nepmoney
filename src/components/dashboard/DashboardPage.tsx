import React from 'react';
import { useData } from '../../contexts/DataContext';
import { StatsCards } from './StatsCards';
import { ExpenseChart } from './ExpenseChart';
import { RecentTransactions } from './RecentTransactions';
import { QuickActions } from './QuickActions';
import { ExpenseInsights } from './ExpenseInsights';
import { LoadingSpinner } from '../ui/LoadingSpinner';

export function DashboardPage() {
  const { dashboardStats, expenses, loading } = useData();

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-6">Dashboard Overview</h2>
        <StatsCards stats={dashboardStats} />
      </div>

      <QuickActions />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <ExpenseChart expenses={expenses} />
        <RecentTransactions expenses={expenses} />
      </div>

      <ExpenseInsights expenses={expenses} />
    </div>
  );
}
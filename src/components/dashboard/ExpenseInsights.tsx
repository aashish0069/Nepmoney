import React from 'react';
import { Card } from '../ui/Card';
import { Expense } from '../../types';
import { formatCurrency } from '../../lib/utils';
import { TrendingUp, TrendingDown, AlertTriangle, CheckCircle } from 'lucide-react';
import { startOfMonth, endOfMonth, subMonths, isWithinInterval } from 'date-fns';

interface ExpenseInsightsProps {
  expenses: Expense[];
}

export function ExpenseInsights({ expenses }: ExpenseInsightsProps) {
  const currentMonth = new Date();
  const lastMonth = subMonths(currentMonth, 1);
  
  const currentMonthExpenses = expenses.filter(expense =>
    isWithinInterval(new Date(expense.date), {
      start: startOfMonth(currentMonth),
      end: endOfMonth(currentMonth)
    })
  );
  
  const lastMonthExpenses = expenses.filter(expense =>
    isWithinInterval(new Date(expense.date), {
      start: startOfMonth(lastMonth),
      end: endOfMonth(lastMonth)
    })
  );

  const currentTotal = currentMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const lastTotal = lastMonthExpenses.reduce((sum, exp) => sum + exp.amount, 0);
  const change = currentTotal - lastTotal;
  const changePercent = lastTotal > 0 ? (change / lastTotal) * 100 : 0;

  const topCategory = React.useMemo(() => {
    const categoryMap = new Map();
    currentMonthExpenses.forEach(expense => {
      const existing = categoryMap.get(expense.category) || 0;
      categoryMap.set(expense.category, existing + expense.amount);
    });
    
    let maxCategory = '';
    let maxAmount = 0;
    categoryMap.forEach((amount, category) => {
      if (amount > maxAmount) {
        maxAmount = amount;
        maxCategory = category;
      }
    });
    
    return { category: maxCategory, amount: maxAmount };
  }, [currentMonthExpenses]);

  const insights = [
    {
      title: 'Monthly Comparison',
      value: formatCurrency(Math.abs(change)),
      description: change >= 0 ? 'More than last month' : 'Less than last month',
      icon: change >= 0 ? TrendingUp : TrendingDown,
      color: change >= 0 ? 'text-red-600' : 'text-green-600',
      bgColor: change >= 0 ? 'bg-red-50 dark:bg-red-900/20' : 'bg-green-50 dark:bg-green-900/20',
      percentage: `${Math.abs(changePercent).toFixed(1)}%`,
    },
    {
      title: 'Top Category',
      value: topCategory.category || 'N/A',
      description: topCategory.amount > 0 ? formatCurrency(topCategory.amount) : 'No expenses',
      icon: AlertTriangle,
      color: 'text-orange-600',
      bgColor: 'bg-orange-50 dark:bg-orange-900/20',
    },
    {
      title: 'Transactions',
      value: currentMonthExpenses.length.toString(),
      description: 'This month',
      icon: CheckCircle,
      color: 'text-blue-600',
      bgColor: 'bg-blue-50 dark:bg-blue-900/20',
    },
  ];

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Expense Insights</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {insights.map((insight, index) => {
          const Icon = insight.icon;
          return (
            <div key={index} className="text-center">
              <div className={`inline-flex items-center justify-center w-12 h-12 ${insight.bgColor} ${insight.color} rounded-full mb-3`}>
                <Icon className="h-6 w-6" />
              </div>
              <h4 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{insight.title}</h4>
              <p className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-1">{insight.value}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{insight.description}</p>
              {insight.percentage && (
                <p className={`text-sm font-medium mt-1 ${insight.color}`}>{insight.percentage}</p>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
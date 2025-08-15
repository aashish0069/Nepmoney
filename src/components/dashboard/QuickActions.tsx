import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Plus, TrendingUp, Calculator, Download, CreditCard, PieChart } from 'lucide-react';

export function QuickActions() {
  const actions = [
    {
      title: 'Add Expense',
      description: 'Track your daily expenses',
      icon: Plus,
      color: 'bg-red-500',
      hoverColor: 'hover:bg-red-600',
    },
    {
      title: 'Add Investment',
      description: 'Record new investments',
      icon: TrendingUp,
      color: 'bg-green-500',
      hoverColor: 'hover:bg-green-600',
    },
    {
      title: 'Bill Payment',
      description: 'Pay your bills',
      icon: CreditCard,
      color: 'bg-blue-500',
      hoverColor: 'hover:bg-blue-600',
    },
    {
      title: 'Analytics',
      description: 'View detailed reports',
      icon: PieChart,
      color: 'bg-purple-500',
      hoverColor: 'hover:bg-purple-600',
    },
    {
      title: 'Calculator',
      description: 'Financial calculations',
      icon: Calculator,
      color: 'bg-orange-500',
      hoverColor: 'hover:bg-orange-600',
    },
    {
      title: 'Export Data',
      description: 'Download your data',
      icon: Download,
      color: 'bg-gray-500',
      hoverColor: 'hover:bg-gray-600',
    },
  ];

  return (
    <Card>
      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Quick Actions</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {actions.map((action, index) => {
          const Icon = action.icon;
          return (
            <Button
              key={index}
              variant="outline"
              className={`flex flex-col items-center p-6 h-auto space-y-2 ${action.hoverColor} hover:text-white border-2 hover:border-transparent transition-all duration-200`}
            >
              <div className={`p-3 rounded-full ${action.color} text-white`}>
                <Icon className="h-6 w-6" />
              </div>
              <div className="text-center">
                <p className="font-medium text-sm">{action.title}</p>
                <p className="text-xs text-gray-500 dark:text-gray-400">{action.description}</p>
              </div>
            </Button>
          );
        })}
      </div>
    </Card>
  );
}
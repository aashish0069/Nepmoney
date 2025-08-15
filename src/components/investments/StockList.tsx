import React from 'react';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { useData } from '../../contexts/DataContext';
import { formatCurrency, formatPercent } from '../../lib/utils';
import { RefreshCw, TrendingUp, TrendingDown, Plus } from 'lucide-react';

export function StockList() {
  const { stocks, refreshStockPrices } = useData();

  return (
    <Card>
      <div className="flex justify-between items-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">NPSE Stocks</h3>
        <Button onClick={refreshStockPrices} variant="outline" size="sm">
          <RefreshCw className="h-4 w-4 mr-2" />
          Refresh Prices
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {stocks.map((stock) => (
          <div
            key={stock.id}
            className="p-4 border border-gray-200 dark:border-gray-600 rounded-lg hover:border-blue-300 dark:hover:border-blue-500 transition-colors bg-white dark:bg-gray-800"
          >
            <div className="flex justify-between items-start mb-3">
              <div>
                <h4 className="font-semibold text-gray-900 dark:text-gray-100">{stock.symbol}</h4>
                <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{stock.name}</p>
              </div>
              <div className={`flex items-center ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {stock.change >= 0 ? (
                  <TrendingUp className="h-4 w-4 mr-1" />
                ) : (
                  <TrendingDown className="h-4 w-4 mr-1" />
                )}
                <span className="text-sm font-medium">
                  {formatPercent(stock.changePercent)}
                </span>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Current Price:</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">{formatCurrency(stock.currentPrice)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Change:</span>
                <span className={`font-medium ${stock.change >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                  {stock.change >= 0 ? '+' : ''}{formatCurrency(stock.change)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">Volume:</span>
                <span className="text-sm text-gray-900 dark:text-gray-100">{stock.volume.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-gray-600 dark:text-gray-400">52W Range:</span>
                <span className="text-sm text-gray-900 dark:text-gray-100">
                  {formatCurrency(stock.low52Week)} - {formatCurrency(stock.high52Week)}
                </span>
              </div>
            </div>

            <Button variant="outline" size="sm" className="w-full">
              <Plus className="h-4 w-4 mr-2" />
              Invest
            </Button>
          </div>
        ))}
      </div>
    </Card>
  );
}
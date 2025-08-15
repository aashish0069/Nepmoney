interface DataContextType {
  expenses: Expense[];
  stocks: Stock[];
  investments: Investment[];
  dashboardStats: DashboardStats;
  addExpense: (expense: Omit<Expense, 'id' | 'userId' | 'createdAt'>) => void;
  updateExpense: (id: string, expense: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
  addInvestment: (investment: Omit<Investment, 'id' | 'userId'>) => void;
  deleteInvestment: (id: string) => void;
  addInvestment: (investment: Omit<Investment, 'id' | 'userId'>) => void;
  deleteInvestment: (id: string) => void;
  refreshStockPrices: () => void;
  loading: boolean;
}

  const addInvestment = (investmentData: Omit<Investment, 'id' | 'userId'>) => {
    if (!user) return;

    const stock = stocks.find(s => s.symbol === investmentData.symbol);
    if (!stock) return;

    const newInvestment: Investment = {
      ...investmentData,
      id: Date.now().toString(),
      userId: user.id,
      stockId: stock.id,
      currentPrice: stock.currentPrice,
    };

    const updatedInvestments = [newInvestment, ...investments];
    setInvestments(updatedInvestments);
    
    const allInvestments = LocalStorage.getInvestments();
    const otherUsersInvestments = allInvestments.filter(i => i.userId !== user.id);
    LocalStorage.setInvestments([...otherUsersInvestments, ...updatedInvestments]);
  };

  const deleteInvestment = (id: string) => {
    if (!user) return;

    const updatedInvestments = investments.filter(investment => investment.id !== id);
    setInvestments(updatedInvestments);
    
    const allInvestments = LocalStorage.getInvestments();
    const filteredInvestments = allInvestments.filter(i => i.id !== id);
    LocalStorage.setInvestments(filteredInvestments);
  };

  const value = {
    expenses,
    stocks,
    investments,
    dashboardStats,
    addExpense,
    updateExpense,
    deleteExpense,
    addInvestment,
    deleteInvestment,
    addInvestment,
    deleteInvestment,
    refreshStockPrices,
    loading,
  };
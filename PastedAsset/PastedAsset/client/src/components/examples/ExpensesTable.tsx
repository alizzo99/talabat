import ExpensesTable from '../ExpensesTable';

export default function ExpensesTableExample() {
  const mockExpenses = [
    {
      id: '1',
      expenseDate: '2024-11-02',
      category: 'توصيل' as const,
      amount: 250,
      description: 'توصيل الطلبات للعملاء',
    },
    {
      id: '2',
      expenseDate: '2024-11-01',
      category: 'تغليف' as const,
      amount: 180,
      description: 'مواد التغليف',
    },
    {
      id: '3',
      expenseDate: '2024-10-31',
      category: 'تسويق' as const,
      amount: 500,
      description: 'إعلانات السوشيال ميديا',
    },
  ];

  return (
    <ExpensesTable
      expenses={mockExpenses}
      onEdit={(expense) => console.log('Edit expense:', expense)}
      onDelete={(id) => console.log('Delete expense:', id)}
    />
  );
}

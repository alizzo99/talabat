import ExpenseForm from '../ExpenseForm';

export default function ExpenseFormExample() {
  return (
    <div className="p-6">
      <ExpenseForm onSubmit={(data) => console.log('Expense submitted:', data)} />
    </div>
  );
}

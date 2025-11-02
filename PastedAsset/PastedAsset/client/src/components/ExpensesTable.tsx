import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Pencil, Trash2 } from "lucide-react";

export interface Expense {
  id: string;
  expenseDate: string;
  category: 'توصيل' | 'تغليف' | 'مواد خام' | 'إيجار' | 'رواتب' | 'تسويق' | 'أخرى';
  amount: string;
  description?: string | null;
  notes?: string | null;
}

interface ExpensesTableProps {
  expenses: Expense[];
  onEdit?: (expense: Expense) => void;
  onDelete?: (id: string) => void;
}

const categoryColors = {
  'توصيل': 'bg-primary/10 text-primary border-primary/20',
  'تغليف': 'bg-chart-3/10 text-chart-3 border-chart-3/20',
  'مواد خام': 'bg-chart-2/10 text-chart-2 border-chart-2/20',
  'إيجار': 'bg-chart-4/10 text-chart-4 border-chart-4/20',
  'رواتب': 'bg-chart-5/10 text-chart-5 border-chart-5/20',
  'تسويق': 'bg-destructive/10 text-destructive border-destructive/20',
  'أخرى': 'bg-muted text-muted-foreground border-muted',
};

export default function ExpensesTable({ expenses, onEdit, onDelete }: ExpensesTableProps) {
  return (
    <div className="rounded-md border" data-testid="table-expenses">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-right">التاريخ</TableHead>
            <TableHead className="text-right">الفئة</TableHead>
            <TableHead className="text-right">المبلغ</TableHead>
            <TableHead className="text-right">الوصف</TableHead>
            <TableHead className="text-right">الإجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {expenses.map((expense) => (
            <TableRow key={expense.id} data-testid={`row-expense-${expense.id}`}>
              <TableCell className="font-medium">{expense.expenseDate}</TableCell>
              <TableCell>
                <Badge variant="outline" className={categoryColors[expense.category]}>
                  {expense.category}
                </Badge>
              </TableCell>
              <TableCell className="text-destructive">{expense.amount.toFixed(2)} ر.س</TableCell>
              <TableCell className="text-muted-foreground">{expense.description || '-'}</TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onEdit?.(expense)}
                    data-testid={`button-edit-${expense.id}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onDelete?.(expense.id)}
                    data-testid={`button-delete-${expense.id}`}
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

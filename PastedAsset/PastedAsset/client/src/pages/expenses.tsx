import { useState } from 'react';
import { useQuery, useMutation } from "@tanstack/react-query";
import { Card, CardContent } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import ExpensesTable, { Expense } from "@/components/ExpensesTable";
import ExpenseForm from "@/components/ExpenseForm";
import EditExpenseDialog from "@/components/EditExpenseDialog";
import { Receipt } from "lucide-react";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

export default function Expenses() {
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const { toast } = useToast();

  const { data: expenses = [], isLoading } = useQuery<Expense[]>({
    queryKey: ['/api/expenses'],
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const response = await apiRequest('/api/expenses', {
        method: 'POST',
        body: JSON.stringify(data),
      });
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/expenses'] });
      queryClient.invalidateQueries({ queryKey: ['/api/stats'] });
      toast({
        title: "تم بنجاح",
        description: "تم إضافة المصروف بنجاح",
      });
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "فشل في إضافة المصروف",
        variant: "destructive",
      });
    },
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, data }: { id: string; data: any }) => {
      const response = await apiRequest(`/api/expenses/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/expenses'] });
      queryClient.invalidateQueries({ queryKey: ['/api/stats'] });
      toast({
        title: "تم بنجاح",
        description: "تم تحديث المصروف بنجاح",
      });
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "فشل في تحديث المصروف",
        variant: "destructive",
      });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const response = await apiRequest(`/api/expenses/${id}`, {
        method: 'DELETE',
      });
      return response;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/expenses'] });
      queryClient.invalidateQueries({ queryKey: ['/api/stats'] });
      toast({
        title: "تم بنجاح",
        description: "تم حذف المصروف بنجاح",
      });
    },
    onError: () => {
      toast({
        title: "خطأ",
        description: "فشل في حذف المصروف",
        variant: "destructive",
      });
    },
  });

  const filteredExpenses = expenses.filter(expense => {
    return categoryFilter === 'all' || expense.category === categoryFilter;
  });

  const monthlyTotal = expenses.reduce((sum, expense) => sum + parseFloat(expense.amount || '0'), 0);

  return (
    <div className="p-6 space-y-6" data-testid="page-expenses">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">إدارة المصاريف</h1>
          <p className="text-muted-foreground">تتبع جميع المصاريف والنفقات</p>
        </div>
        <ExpenseForm onSubmit={(data) => createMutation.mutate(data)} />
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-destructive/10 p-3 rounded-lg">
                <Receipt className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <p className="text-sm text-muted-foreground">إجمالي المصاريف الشهرية</p>
                <p className="text-3xl font-bold text-destructive">{monthlyTotal.toFixed(2)} ر.س</p>
              </div>
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-[200px]" data-testid="select-category-filter">
                <SelectValue placeholder="تصفية حسب الفئة" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">جميع الفئات</SelectItem>
                <SelectItem value="توصيل">توصيل</SelectItem>
                <SelectItem value="تغليف">تغليف</SelectItem>
                <SelectItem value="مواد خام">مواد خام</SelectItem>
                <SelectItem value="إيجار">إيجار</SelectItem>
                <SelectItem value="رواتب">رواتب</SelectItem>
                <SelectItem value="تسويق">تسويق</SelectItem>
                <SelectItem value="أخرى">أخرى</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {isLoading ? (
        <p className="text-center text-muted-foreground py-8">جاري التحميل...</p>
      ) : filteredExpenses.length === 0 ? (
        <p className="text-center text-muted-foreground py-8">لا توجد مصاريف</p>
      ) : (
        <ExpensesTable
          expenses={filteredExpenses}
          onEdit={(expense) => setEditingExpense(expense)}
          onDelete={(id) => deleteMutation.mutate(id)}
        />
      )}

      <div className="text-sm text-muted-foreground">
        عرض {filteredExpenses.length} من أصل {expenses.length} مصروف
      </div>

      {editingExpense && (
        <EditExpenseDialog
          expense={editingExpense}
          open={!!editingExpense}
          onOpenChange={(open) => !open && setEditingExpense(null)}
          onSubmit={(id, data) => updateMutation.mutate({ id, data })}
        />
      )}
    </div>
  );
}

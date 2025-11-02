import { useState } from 'react';
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileSpreadsheet, FileText } from "lucide-react";
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { Order } from "@/components/OrdersTable";
import { Expense } from "@/components/ExpensesTable";

interface Stats {
  todayOrders: number;
  monthSales: number;
  monthExpenses: number;
  netProfit: number;
}

export default function Reports() {
  const [selectedMonth, setSelectedMonth] = useState('2024-11');

  const { data: stats } = useQuery<Stats>({
    queryKey: ['/api/stats'],
  });

  const { data: orders = [] } = useQuery<Order[]>({
    queryKey: ['/api/orders'],
  });

  const { data: expenses = [] } = useQuery<Expense[]>({
    queryKey: ['/api/expenses'],
  });

  const summaryData = {
    totalSales: stats?.monthSales || 0,
    totalCosts: orders.reduce((sum, o) => sum + parseFloat(o.totalCost || '0'), 0),
    totalExpenses: stats?.monthExpenses || 0,
    netProfit: stats?.netProfit || 0,
  };

  const productSales = orders.reduce((acc, order) => {
    const name = order.productName;
    if (!acc[name]) {
      acc[name] = { sales: 0, profit: 0 };
    }
    acc[name].sales += parseFloat(order.totalPrice || '0');
    acc[name].profit += parseFloat(order.profit || '0');
    return acc;
  }, {} as Record<string, { sales: number; profit: number }>);

  const sortedProducts = Object.entries(productSales)
    .map(([name, data]) => ({ name, ...data }))
    .sort((a, b) => b.sales - a.sales);

  const topProducts = sortedProducts.slice(0, 3);
  const bottomProducts = sortedProducts.slice(-2).reverse();

  const handleExportExcel = () => {
    const wb = XLSX.utils.book_new();
    
    const summarySheet = XLSX.utils.json_to_sheet([
      { 'البيان': 'إجمالي المبيعات', 'المبلغ': summaryData.totalSales },
      { 'البيان': 'التكاليف', 'المبلغ': summaryData.totalCosts },
      { 'البيان': 'المصاريف', 'المبلغ': summaryData.totalExpenses },
      { 'البيان': 'صافي الربح', 'المبلغ': summaryData.netProfit },
    ]);
    
    const ordersSheet = XLSX.utils.json_to_sheet(orders.map(o => ({
      'التاريخ': o.orderDate,
      'العميل': o.customerName,
      'المنتج': o.productName,
      'الكمية': o.quantity,
      'الإجمالي': o.totalPrice,
      'الربح': o.profit,
      'الحالة': o.status,
    })));

    const expensesSheet = XLSX.utils.json_to_sheet(expenses.map(e => ({
      'التاريخ': e.expenseDate,
      'الفئة': e.category,
      'المبلغ': e.amount,
      'الوصف': e.description,
    })));
    
    XLSX.utils.book_append_sheet(wb, summarySheet, 'الملخص');
    XLSX.utils.book_append_sheet(wb, ordersSheet, 'الطلبات');
    XLSX.utils.book_append_sheet(wb, expensesSheet, 'المصاريف');
    XLSX.writeFile(wb, `تقرير_المبيعات_${selectedMonth}.xlsx`);
  };

  const handleExportPDF = () => {
    const doc = new jsPDF();
    
    doc.setFontSize(18);
    doc.text('تقرير المبيعات الشهري', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    doc.text(`الشهر: ${selectedMonth}`, 20, 40);
    
    (doc as any).autoTable({
      startY: 50,
      head: [['البيان', 'المبلغ (ر.س)']],
      body: [
        ['إجمالي المبيعات', summaryData.totalSales.toFixed(2)],
        ['التكاليف', summaryData.totalCosts.toFixed(2)],
        ['المصاريف', summaryData.totalExpenses.toFixed(2)],
        ['صافي الربح', summaryData.netProfit.toFixed(2)],
      ],
    });
    
    doc.save(`تقرير_المبيعات_${selectedMonth}.pdf`);
  };

  return (
    <div className="p-6 space-y-6" data-testid="page-reports">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">التقارير والإحصائيات</h1>
          <p className="text-muted-foreground">تحليل شامل للأداء المالي</p>
        </div>
        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
          <SelectTrigger className="w-[200px]" data-testid="select-month">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="2024-11">نوفمبر 2024</SelectItem>
            <SelectItem value="2024-10">أكتوبر 2024</SelectItem>
            <SelectItem value="2024-09">سبتمبر 2024</SelectItem>
            <SelectItem value="2024-08">أغسطس 2024</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>الملخص الشهري</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">إجمالي المبيعات</p>
              <p className="text-2xl font-bold text-chart-2">{summaryData.totalSales.toFixed(2)} ر.س</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">التكاليف</p>
              <p className="text-2xl font-bold text-chart-3">{summaryData.totalCosts.toFixed(2)} ر.س</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">المصاريف</p>
              <p className="text-2xl font-bold text-destructive">{summaryData.totalExpenses.toFixed(2)} ر.س</p>
            </div>
            <div className="space-y-1">
              <p className="text-sm text-muted-foreground">صافي الربح</p>
              <p className="text-2xl font-bold text-chart-4">{summaryData.netProfit.toFixed(2)} ر.س</p>
            </div>
          </div>

          <div className="mt-6 p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground">معادلة الربح</p>
            <p className="text-sm mt-1 font-mono">
              {summaryData.totalSales.toFixed(2)} (المبيعات) - {summaryData.totalCosts.toFixed(2)} (التكاليف) - {summaryData.totalExpenses.toFixed(2)} (المصاريف) = <span className="font-bold text-chart-4">{summaryData.netProfit.toFixed(2)} ر.س</span>
            </p>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>أفضل المنتجات</CardTitle>
          </CardHeader>
          <CardContent>
            {topProducts.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">لا توجد بيانات</p>
            ) : (
              <div className="space-y-3">
                {topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">الربح: {product.profit.toFixed(2)} ر.س</p>
                    </div>
                    <p className="text-lg font-bold text-chart-2">{product.sales.toFixed(2)} ر.س</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>المنتجات الأقل مبيعاً</CardTitle>
          </CardHeader>
          <CardContent>
            {bottomProducts.length === 0 ? (
              <p className="text-center text-muted-foreground py-4">لا توجد بيانات</p>
            ) : (
              <div className="space-y-3">
                {bottomProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-muted-foreground">الربح: {product.profit.toFixed(2)} ر.س</p>
                    </div>
                    <p className="text-lg font-bold text-muted-foreground">{product.sales.toFixed(2)} ر.س</p>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>تصدير التقارير</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <Button onClick={handleExportExcel} data-testid="button-export-excel">
              <FileSpreadsheet className="ml-2 h-4 w-4" />
              تصدير إلى Excel
            </Button>
            <Button variant="outline" onClick={handleExportPDF} data-testid="button-export-pdf">
              <FileText className="ml-2 h-4 w-4" />
              تصدير إلى PDF
            </Button>
          </div>
          <p className="text-sm text-muted-foreground mt-3">
            سيتم تحميل التقرير للشهر المحدد ({selectedMonth}) في ملف منفصل
          </p>
        </CardContent>
      </Card>
    </div>
  );
}

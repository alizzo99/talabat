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

export interface Order {
  id: string;
  orderDate: string;
  customerName: string;
  customerPhone?: string | null;
  productName: string;
  quantity: number;
  unitPrice: string;
  unitCost: string;
  totalPrice: string;
  totalCost?: string | null;
  profit: string;
  status: 'جديد' | 'قيد التجهيز' | 'تم التوصيل' | 'ملغى';
  paymentMethod?: string | null;
  notes?: string | null;
}

interface OrdersTableProps {
  orders: Order[];
  onEdit?: (order: Order) => void;
  onDelete?: (id: string) => void;
}

const statusColors = {
  'جديد': 'bg-primary/10 text-primary border-primary/20',
  'قيد التجهيز': 'bg-chart-3/10 text-chart-3 border-chart-3/20',
  'تم التوصيل': 'bg-chart-2/10 text-chart-2 border-chart-2/20',
  'ملغى': 'bg-destructive/10 text-destructive border-destructive/20',
};

export default function OrdersTable({ orders, onEdit, onDelete }: OrdersTableProps) {
  return (
    <div className="rounded-md border" data-testid="table-orders">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="text-right">التاريخ</TableHead>
            <TableHead className="text-right">اسم العميل</TableHead>
            <TableHead className="text-right">المنتج</TableHead>
            <TableHead className="text-right">الكمية</TableHead>
            <TableHead className="text-right">الإجمالي</TableHead>
            <TableHead className="text-right">الربح</TableHead>
            <TableHead className="text-right">الحالة</TableHead>
            <TableHead className="text-right">الإجراءات</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {orders.map((order) => (
            <TableRow key={order.id} data-testid={`row-order-${order.id}`}>
              <TableCell className="font-medium">{order.orderDate}</TableCell>
              <TableCell>{order.customerName}</TableCell>
              <TableCell>{order.productName}</TableCell>
              <TableCell>{order.quantity}</TableCell>
              <TableCell>{parseFloat(order.totalPrice).toFixed(2)} ر.س</TableCell>
              <TableCell className={parseFloat(order.profit) >= 0 ? 'text-chart-2' : 'text-destructive'}>
                {parseFloat(order.profit).toFixed(2)} ر.س
              </TableCell>
              <TableCell>
                <Badge variant="outline" className={statusColors[order.status]}>
                  {order.status}
                </Badge>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onEdit?.(order)}
                    data-testid={`button-edit-${order.id}`}
                  >
                    <Pencil className="h-4 w-4" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    onClick={() => onDelete?.(order.id)}
                    data-testid={`button-delete-${order.id}`}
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

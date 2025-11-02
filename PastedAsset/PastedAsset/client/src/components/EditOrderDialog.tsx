import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Order } from "./OrdersTable";

interface EditOrderDialogProps {
  order: Order;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSubmit: (id: string, data: any) => void;
}

export default function EditOrderDialog({ order, open, onOpenChange, onSubmit }: EditOrderDialogProps) {
  const [formData, setFormData] = useState({
    customerName: order.customerName,
    customerPhone: order.customerPhone || '',
    productName: order.productName,
    quantity: order.quantity.toString(),
    unitPrice: parseFloat(order.unitPrice).toString(),
    unitCost: parseFloat(order.unitCost).toString(),
    status: order.status,
    paymentMethod: order.paymentMethod || '',
    notes: order.notes || '',
  });

  useEffect(() => {
    setFormData({
      customerName: order.customerName,
      customerPhone: order.customerPhone || '',
      productName: order.productName,
      quantity: order.quantity.toString(),
      unitPrice: parseFloat(order.unitPrice).toString(),
      unitCost: parseFloat(order.unitCost).toString(),
      status: order.status,
      paymentMethod: order.paymentMethod || '',
      notes: order.notes || '',
    });
  }, [order]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(order.id, formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>تعديل الطلب</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-customerName">اسم العميل *</Label>
              <Input
                id="edit-customerName"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                required
                data-testid="input-edit-customerName"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-customerPhone">رقم الجوال</Label>
              <Input
                id="edit-customerPhone"
                value={formData.customerPhone}
                onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                data-testid="input-edit-customerPhone"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-productName">اسم المنتج *</Label>
            <Input
              id="edit-productName"
              value={formData.productName}
              onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
              required
              data-testid="input-edit-productName"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="edit-quantity">الكمية *</Label>
              <Input
                id="edit-quantity"
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
                data-testid="input-edit-quantity"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-unitPrice">سعر الوحدة *</Label>
              <Input
                id="edit-unitPrice"
                type="number"
                step="0.01"
                min="0"
                value={formData.unitPrice}
                onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
                required
                data-testid="input-edit-unitPrice"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="edit-unitCost">تكلفة الوحدة *</Label>
              <Input
                id="edit-unitCost"
                type="number"
                step="0.01"
                min="0"
                value={formData.unitCost}
                onChange={(e) => setFormData({ ...formData, unitCost: e.target.value })}
                required
                data-testid="input-edit-unitCost"
              />
            </div>
          </div>

          {formData.quantity && formData.unitPrice && (
            <div className="bg-muted p-3 rounded-md">
              <p className="text-sm text-muted-foreground">الإجمالي: <span className="font-semibold text-foreground">{(parseFloat(formData.quantity) * parseFloat(formData.unitPrice)).toFixed(2)} ر.س</span></p>
              {formData.unitCost && (
                <p className="text-sm text-muted-foreground">الربح المتوقع: <span className="font-semibold text-chart-2">{((parseFloat(formData.quantity) * parseFloat(formData.unitPrice)) - (parseFloat(formData.quantity) * parseFloat(formData.unitCost))).toFixed(2)} ر.س</span></p>
              )}
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="edit-status">الحالة</Label>
            <Select value={formData.status} onValueChange={(value: any) => setFormData({ ...formData, status: value })}>
              <SelectTrigger data-testid="select-edit-status">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="جديد">جديد</SelectItem>
                <SelectItem value="قيد التجهيز">قيد التجهيز</SelectItem>
                <SelectItem value="تم التوصيل">تم التوصيل</SelectItem>
                <SelectItem value="ملغى">ملغى</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-paymentMethod">طريقة الدفع</Label>
            <Select value={formData.paymentMethod} onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}>
              <SelectTrigger data-testid="select-edit-paymentMethod">
                <SelectValue placeholder="اختر طريقة الدفع" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="نقدي">نقدي</SelectItem>
                <SelectItem value="تحويل بنكي">تحويل بنكي</SelectItem>
                <SelectItem value="بطاقة">بطاقة</SelectItem>
                <SelectItem value="آجل">آجل</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="edit-notes">ملاحظات</Label>
            <Textarea
              id="edit-notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              data-testid="input-edit-notes"
            />
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={() => onOpenChange(false)} data-testid="button-cancel-edit">
              إلغاء
            </Button>
            <Button type="submit" data-testid="button-submit-edit">
              حفظ التعديلات
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

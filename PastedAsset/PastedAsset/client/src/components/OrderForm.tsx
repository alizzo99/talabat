import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Plus } from "lucide-react";

interface OrderFormProps {
  onSubmit?: (data: any) => void;
  trigger?: React.ReactNode;
}

export default function OrderForm({ onSubmit, trigger }: OrderFormProps) {
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    productName: '',
    quantity: '',
    unitPrice: '',
    unitCost: '',
    paymentMethod: '',
    notes: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    onSubmit?.(formData);
    setOpen(false);
    setFormData({
      customerName: '',
      customerPhone: '',
      productName: '',
      quantity: '',
      unitPrice: '',
      unitCost: '',
      paymentMethod: '',
      notes: '',
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        {trigger || (
          <Button data-testid="button-add-order">
            <Plus className="ml-2 h-4 w-4" />
            طلب جديد
          </Button>
        )}
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>إضافة طلب جديد</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="customerName">اسم العميل *</Label>
              <Input
                id="customerName"
                value={formData.customerName}
                onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                required
                data-testid="input-customerName"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="customerPhone">رقم الجوال</Label>
              <Input
                id="customerPhone"
                value={formData.customerPhone}
                onChange={(e) => setFormData({ ...formData, customerPhone: e.target.value })}
                data-testid="input-customerPhone"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="productName">اسم المنتج *</Label>
            <Input
              id="productName"
              value={formData.productName}
              onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
              required
              data-testid="input-productName"
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="quantity">الكمية *</Label>
              <Input
                id="quantity"
                type="number"
                min="1"
                value={formData.quantity}
                onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                required
                data-testid="input-quantity"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unitPrice">سعر الوحدة *</Label>
              <Input
                id="unitPrice"
                type="number"
                step="0.01"
                min="0"
                value={formData.unitPrice}
                onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
                required
                data-testid="input-unitPrice"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="unitCost">تكلفة الوحدة *</Label>
              <Input
                id="unitCost"
                type="number"
                step="0.01"
                min="0"
                value={formData.unitCost}
                onChange={(e) => setFormData({ ...formData, unitCost: e.target.value })}
                required
                data-testid="input-unitCost"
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
            <Label htmlFor="paymentMethod">طريقة الدفع</Label>
            <Select value={formData.paymentMethod} onValueChange={(value) => setFormData({ ...formData, paymentMethod: value })}>
              <SelectTrigger data-testid="select-paymentMethod">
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
            <Label htmlFor="notes">ملاحظات</Label>
            <Textarea
              id="notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              rows={3}
              data-testid="input-notes"
            />
          </div>

          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} data-testid="button-cancel">
              إلغاء
            </Button>
            <Button type="submit" data-testid="button-submit">
              حفظ الطلب
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

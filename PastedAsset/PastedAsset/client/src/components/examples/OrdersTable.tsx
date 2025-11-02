import OrdersTable from '../OrdersTable';

export default function OrdersTableExample() {
  const mockOrders = [
    {
      id: '1',
      orderDate: '2024-11-02',
      customerName: 'أحمد محمد',
      productName: 'منتج أ',
      quantity: 5,
      totalPrice: 500,
      profit: 150,
      status: 'جديد' as const,
    },
    {
      id: '2',
      orderDate: '2024-11-01',
      customerName: 'فاطمة علي',
      productName: 'منتج ب',
      quantity: 3,
      totalPrice: 750,
      profit: 225,
      status: 'قيد التجهيز' as const,
    },
    {
      id: '3',
      orderDate: '2024-11-01',
      customerName: 'محمد سعيد',
      productName: 'منتج ج',
      quantity: 2,
      totalPrice: 400,
      profit: 100,
      status: 'تم التوصيل' as const,
    },
  ];

  return (
    <OrdersTable
      orders={mockOrders}
      onEdit={(order) => console.log('Edit order:', order)}
      onDelete={(id) => console.log('Delete order:', id)}
    />
  );
}

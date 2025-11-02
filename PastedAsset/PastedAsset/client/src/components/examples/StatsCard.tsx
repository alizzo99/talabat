import StatsCard from '../StatsCard';
import { ShoppingCart } from 'lucide-react';

export default function StatsCardExample() {
  return (
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <StatsCard
        title="طلبات اليوم"
        value="12"
        icon={ShoppingCart}
        iconColor="text-primary"
        iconBgColor="bg-primary/10"
      />
      <StatsCard
        title="مبيعات الشهر"
        value="45,250 ر.س"
        icon={ShoppingCart}
        iconColor="text-chart-2"
        iconBgColor="bg-chart-2/10"
      />
    </div>
  );
}

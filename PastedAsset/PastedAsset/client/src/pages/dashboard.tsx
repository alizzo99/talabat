import { useQuery } from "@tanstack/react-query";
import { ShoppingCart, TrendingUp, Receipt, DollarSign } from "lucide-react";
import StatsCard from "@/components/StatsCard";
import SalesChart from "@/components/SalesChart";
import OrdersTable, { Order } from "@/components/OrdersTable";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Stats {
  todayOrders: number;
  monthSales: number;
  monthExpenses: number;
  netProfit: number;
}

export default function Dashboard() {
  const { data: stats } = useQuery<Stats>({
    queryKey: ['/api/stats'],
  });

  const { data: chartData = [] } = useQuery<Array<{ day: string; sales: number }>>({
    queryKey: ['/api/sales-chart?days=7'],
  });

  const { data: allOrders = [] } = useQuery<Order[]>({
    queryKey: ['/api/orders'],
  });

  const recentOrders = allOrders.slice(0, 5);

  return (
    <div className="p-6 space-y-6" data-testid="page-dashboard">
      <div>
        <h1 className="text-3xl font-bold">لوحة التحكم</h1>
        <p className="text-muted-foreground">نظرة عامة على أداء المبيعات</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="طلبات اليوم"
          value={stats?.todayOrders || 0}
          icon={ShoppingCart}
          iconColor="text-primary"
          iconBgColor="bg-primary/10"
        />
        <StatsCard
          title="مبيعات الشهر"
          value={`${stats?.monthSales?.toFixed(2) || '0.00'} ر.س`}
          icon={TrendingUp}
          iconColor="text-chart-2"
          iconBgColor="bg-chart-2/10"
        />
        <StatsCard
          title="المصاريف"
          value={`${stats?.monthExpenses?.toFixed(2) || '0.00'} ر.س`}
          icon={Receipt}
          iconColor="text-chart-3"
          iconBgColor="bg-chart-3/10"
        />
        <StatsCard
          title="صافي الربح"
          value={`${stats?.netProfit?.toFixed(2) || '0.00'} ر.س`}
          icon={DollarSign}
          iconColor="text-chart-4"
          iconBgColor="bg-chart-4/10"
        />
      </div>

      <SalesChart data={chartData} />

      <Card>
        <CardHeader>
          <CardTitle>آخر الطلبات</CardTitle>
        </CardHeader>
        <CardContent>
          {recentOrders.length === 0 ? (
            <p className="text-center text-muted-foreground py-8">لا توجد طلبات حتى الآن</p>
          ) : (
            <OrdersTable 
              orders={recentOrders}
              onEdit={(order) => console.log('Edit order:', order)}
              onDelete={(id) => console.log('Delete order:', id)}
            />
          )}
        </CardContent>
      </Card>
    </div>
  );
}

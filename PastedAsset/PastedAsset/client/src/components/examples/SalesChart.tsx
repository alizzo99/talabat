import SalesChart from '../SalesChart';

export default function SalesChartExample() {
  const mockData = [
    { day: 'السبت', sales: 4200 },
    { day: 'الأحد', sales: 3800 },
    { day: 'الاثنين', sales: 5100 },
    { day: 'الثلاثاء', sales: 4600 },
    { day: 'الأربعاء', sales: 5800 },
    { day: 'الخميس', sales: 6200 },
    { day: 'الجمعة', sales: 7100 },
  ];

  return <SalesChart data={mockData} />;
}

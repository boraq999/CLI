import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  TrendingUp,
  ShoppingCart,
  DollarSign,
  Package,
  RotateCcw,
  FileText,
  ChevronRight,
  ArrowUpRight,
} from 'lucide-react';
import { useAuthStore } from '@/store/authStore';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const mockStats = {
  todaySales: 12500,
  totalOrders: 45,
  actualStock: 156,
  pendingRequests: 3,
  salesTrend: 12,
  ordersTrend: 8,
  balance: 8500,
};

const mockRecentOrders = [
  { id: '1', storeName: 'متجر الرياض', total: 2500, status: 'completed', date: 'اليوم', items: 5 },
  { id: '2', storeName: 'سوبرماركت النور', total: 1800, status: 'pending', date: 'اليوم', items: 3 },
  { id: '3', storeName: 'مركز السلام', total: 3200, status: 'completed', date: 'أمس', items: 8 },
];

const mockQuickActions = [
  { title: 'طلب بضاعة', icon: Package, route: '/app/warehouse/request-goods', color: 'bg-blue-500 hover:bg-blue-600', description: 'من المخزن' },
  { title: 'بيع للمتجر', icon: ShoppingCart, route: '/app/stores/new-order', color: 'bg-green-500 hover:bg-green-600', description: 'فاتورة جديدة' },
  { title: 'إرجاع للمخزن', icon: RotateCcw, route: '/app/warehouse/return-to-warehouse', color: 'bg-orange-500 hover:bg-orange-600', description: 'بضاعة زائدة' },
  { title: 'إرجاع من متجر', icon: RotateCcw, route: '/app/stores/store-return', color: 'bg-red-500 hover:bg-red-600', description: 'استلام إرجاع' },
  { title: 'إيصال قبض', icon: DollarSign, route: '/app/stores/payment-receipt', color: 'bg-emerald-500 hover:bg-emerald-600', description: 'تسديد نقدي' },
  { title: 'سحب أرباح', icon: DollarSign, route: '/app/withdrawal', color: 'bg-purple-500 hover:bg-purple-600', description: 'طلب سحب' },
];

export const AppDashboard = () => {
  const { user } = useAuthStore();
  const navigate = useNavigate();

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-xl p-6 shadow-lg"
      >
        <h1 className="text-2xl font-bold mb-1">مرحباً، {user?.name}</h1>
        <p className="text-sm opacity-90">نتمنى لك يوماً موفقاً في عملك</p>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-4"
      >
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-8 h-8 text-green-500" />
              <Badge variant="secondary" className="text-xs">
                <TrendingUp className="w-3 h-3 mr-1" />
                {mockStats.salesTrend}%
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">مبيعات اليوم</p>
            <p className="text-xl font-bold">{mockStats.todaySales.toLocaleString()} ر.س</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <ShoppingCart className="w-8 h-8 text-blue-500" />
              <Badge variant="secondary" className="text-xs">
                <TrendingUp className="w-3 h-3 mr-1" />
                {mockStats.ordersTrend}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">إجمالي الطلبات</p>
            <p className="text-xl font-bold">{mockStats.totalOrders}</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <Package className="w-8 h-8 text-purple-500" />
            </div>
            <p className="text-xs text-muted-foreground">المخزون الفعلي</p>
            <p className="text-xl font-bold">{mockStats.actualStock} قطعة</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <DollarSign className="w-8 h-8 text-amber-500" />
            </div>
            <p className="text-xs text-muted-foreground">رصيدي المتاح</p>
            <p className="text-xl font-bold">{mockStats.balance.toLocaleString()} ر.س</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-lg font-bold mb-4">إجراءات سريعة</h2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
          {mockQuickActions.map((action, index) => (
            <motion.div
              key={action.title}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 + index * 0.05 }}
            >
              <Button
                onClick={() => navigate(action.route)}
                className={`w-full h-20 ${action.color} text-white flex flex-col items-center justify-center gap-1 shadow-sm`}
              >
                <action.icon className="w-5 h-5" />
                <span className="text-sm font-semibold">{action.title}</span>
                <span className="text-xs opacity-80">{action.description}</span>
              </Button>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Recent Orders */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
      >
        <Card className="shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between pb-3">
            <CardTitle className="text-lg">الطلبات الأخيرة</CardTitle>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/app/operations')}
              className="text-primary"
            >
              عرض الكل
              <ChevronRight className="w-4 h-4 mr-1" />
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockRecentOrders.map((order, index) => (
              <motion.div
                key={order.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center justify-between p-3 bg-muted/50 rounded-lg hover:bg-muted transition-colors cursor-pointer"
              >
                <div className="flex-1">
                  <p className="font-semibold text-sm">{order.storeName}</p>
                  <p className="text-xs text-muted-foreground">{order.items} منتجات • {order.date}</p>
                </div>
                <div className="text-left">
                  <p className="font-bold text-sm">{order.total.toLocaleString()} ر.س</p>
                  <Badge
                    variant={order.status === 'completed' ? 'default' : 'secondary'}
                    className="text-xs mt-1"
                  >
                    {order.status === 'completed' ? 'مكتمل' : 'قيد المعالجة'}
                  </Badge>
                </div>
              </motion.div>
            ))}
          </CardContent>
        </Card>
      </motion.div>

      {/* Pending Requests Alert */}
      {mockStats.pendingRequests > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800 shadow-sm">
            <CardContent className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-full flex items-center justify-center">
                  <FileText className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <div>
                  <p className="font-semibold text-sm text-amber-900 dark:text-amber-100">
                    لديك {mockStats.pendingRequests} طلبات معلقة
                  </p>
                  <p className="text-xs text-amber-700 dark:text-amber-300">تحتاج إلى مراجعة وتوثيق</p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/app/operations')}
                className="border-amber-300 hover:bg-amber-100 dark:border-amber-700 dark:hover:bg-amber-900/30"
              >
                عرض
                <ArrowUpRight className="w-4 h-4 mr-1" />
              </Button>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

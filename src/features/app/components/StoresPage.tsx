import { useState } from 'react';
import { motion } from 'framer-motion';
import { Store, Search, MapPin, Phone, DollarSign, ShoppingCart, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const mockStores = [
  { id: '1', name: 'متجر الرياض', location: 'حي النخيل، الرياض', phone: '0501234567', balance: 15000, debt: 2000, status: 'active', lastOrder: 'اليوم', orders: 45 },
  { id: '2', name: 'سوبرماركت النور', location: 'حي السلام، الرياض', phone: '0509876543', balance: 8500, debt: 1500, status: 'active', lastOrder: 'أمس', orders: 32 },
  { id: '3', name: 'مركز السلام', location: 'حي الورود، الرياض', phone: '0507654321', balance: 22000, debt: 0, status: 'active', lastOrder: 'منذ يومين', orders: 67 },
  { id: '4', name: 'بقالة الخليج', location: 'حي النسيم، الرياض', phone: '0503334444', balance: 5000, debt: 3000, status: 'inactive', lastOrder: 'منذ أسبوع', orders: 12 },
];

export const AppStoresPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const filteredStores = mockStores.filter(store =>
    store.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    store.location.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalStores = mockStores.length;
  const activeStores = mockStores.filter(s => s.status === 'active').length;
  const totalDebt = mockStores.reduce((sum, s) => sum + s.debt, 0);

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Store className="w-7 h-7 text-primary" />
              المتاجر والبيع
            </h1>
            <p className="text-sm text-muted-foreground mt-1">إدارة المتاجر وعمليات البيع</p>
          </div>
          <Badge variant="secondary">{totalStores} متجر</Badge>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="ابحث عن متجر..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10"
          />
        </div>
      </motion.div>

      {/* Summary Cards */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-3"
      >
        <Card className="shadow-sm">
          <CardContent className="p-4 text-center">
            <Store className="w-6 h-6 mx-auto mb-2 text-blue-500" />
            <p className="text-xs text-muted-foreground mb-1">المتاجر النشطة</p>
            <p className="text-2xl font-bold">{activeStores}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4 text-center">
            <DollarSign className="w-6 h-6 mx-auto mb-2 text-red-500" />
            <p className="text-xs text-muted-foreground mb-1">إجمالي الديون</p>
            <p className="text-xl font-bold">{totalDebt.toLocaleString()}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4 text-center">
            <ShoppingCart className="w-6 h-6 mx-auto mb-2 text-green-500" />
            <p className="text-xs text-muted-foreground mb-1">الطلبات</p>
            <p className="text-2xl font-bold">{mockStores.reduce((sum, s) => sum + s.orders, 0)}</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* New Order Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Button
          onClick={() => navigate('/app/stores/new-order')}
          className="w-full bg-green-500 hover:bg-green-600 h-12 shadow-sm"
        >
          <ShoppingCart className="w-5 h-5 ml-2" />
          بيع بضاعة جديدة
        </Button>
      </motion.div>

      {/* Stores List */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="space-y-3"
      >
        {filteredStores.map((store, index) => (
          <motion.div
            key={store.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 + index * 0.05 }}
          >
            <Card className="shadow-sm hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-bold text-base">{store.name}</h3>
                      <Badge variant={store.status === 'active' ? 'default' : 'secondary'} className="text-xs">
                        {store.status === 'active' ? 'نشط' : 'غير نشط'}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="w-3 h-3" />
                      <span>{store.location}</span>
                    </div>
                  </div>
                </div>

                {/* Store Stats */}
                <div className="grid grid-cols-3 gap-2 mb-3">
                  <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-2 text-center">
                    <p className="text-xs text-muted-foreground mb-1">الرصيد</p>
                    <p className="text-sm font-bold text-blue-600">{store.balance.toLocaleString()}</p>
                  </div>
                  <div className="bg-red-50 dark:bg-red-950/30 rounded-lg p-2 text-center">
                    <p className="text-xs text-muted-foreground mb-1">الدين</p>
                    <p className="text-sm font-bold text-red-600">{store.debt.toLocaleString()}</p>
                  </div>
                  <div className="bg-green-50 dark:bg-green-950/30 rounded-lg p-2 text-center">
                    <p className="text-xs text-muted-foreground mb-1">الطلبات</p>
                    <p className="text-sm font-bold text-green-600">{store.orders}</p>
                  </div>
                </div>

                <div className="text-xs text-muted-foreground mb-3">
                  آخر طلب: {store.lastOrder}
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1"
                    onClick={() => window.open(`tel:${store.phone}`)}
                  >
                    <Phone className="w-4 h-4 ml-1" />
                    اتصال
                  </Button>
                  <Button
                    size="sm"
                    className="flex-1 bg-green-500 hover:bg-green-600"
                    onClick={() => navigate('/app/stores/new-order', { state: { store } })}
                  >
                    <ShoppingCart className="w-4 h-4 ml-1" />
                    بيع
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}

        {filteredStores.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <Store className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
            <p className="text-muted-foreground">لم يتم العثور على متاجر</p>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
};

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Search, Filter, TrendingUp, TrendingDown, Plus, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const mockProducts = [
  { id: '1', name: 'شيبس ليز - حجم كبير', category: 'وجبات خفيفة', reserved: 20, actual: 150, price: 5.5, trend: 'up', change: 15 },
  { id: '2', name: 'بيبسي 330 مل', category: 'مشروبات', reserved: 30, actual: 200, price: 3, trend: 'up', change: 20 },
  { id: '3', name: 'شوكولاتة كيت كات', category: 'حلويات', reserved: 10, actual: 80, price: 8, trend: 'down', change: -5 },
  { id: '4', name: 'ماء الوطنية 500 مل', category: 'مشروبات', reserved: 50, actual: 300, price: 1.5, trend: 'up', change: 30 },
  { id: '5', name: 'علكة اوربت', category: 'حلويات', reserved: 5, actual: 50, price: 2, trend: 'stable', change: 0 },
];

export const AppWarehousePage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('actual');

  const filteredProducts = mockProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const totalActual = mockProducts.reduce((sum, p) => sum + p.actual, 0);
  const totalReserved = mockProducts.reduce((sum, p) => sum + p.reserved, 0);
  const totalValue = mockProducts.reduce((sum, p) => sum + (p.actual * p.price), 0);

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
              <Package className="w-7 h-7 text-primary" />
              مخزني الفعلي
            </h1>
            <p className="text-sm text-muted-foreground mt-1">إدارة وعرض المخزون المتاح</p>
          </div>
          <Button size="sm" className="bg-blue-500 hover:bg-blue-600">
            <Plus className="w-4 h-4 ml-1" />
            طلب بضاعة
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="ابحث عن منتج..."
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
            <p className="text-xs text-muted-foreground mb-1">المخزون الفعلي</p>
            <p className="text-2xl font-bold text-green-600">{totalActual}</p>
            <p className="text-xs text-muted-foreground">قطعة</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4 text-center">
            <p className="text-xs text-muted-foreground mb-1">المحجوز</p>
            <p className="text-2xl font-bold text-orange-600">{totalReserved}</p>
            <p className="text-xs text-muted-foreground">قطعة</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4 text-center">
            <p className="text-xs text-muted-foreground mb-1">القيمة الكلية</p>
            <p className="text-xl font-bold text-blue-600">{totalValue.toFixed(0)}</p>
            <p className="text-xs text-muted-foreground">ر.س</p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Tabs */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
      >
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="actual">المخزون الفعلي</TabsTrigger>
            <TabsTrigger value="reserved">المحجوز</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-4 space-y-3">
            {filteredProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
              >
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Package className="w-6 h-6 text-primary" />
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-sm truncate">{product.name}</h3>
                        <p className="text-xs text-muted-foreground">{product.category}</p>
                        
                        <div className="flex items-center gap-3 mt-2">
                          <Badge 
                            variant={
                              activeTab === 'actual' 
                                ? (product.actual > 100 ? 'default' : product.actual > 50 ? 'secondary' : 'destructive')
                                : 'secondary'
                            } 
                            className="text-xs"
                          >
                            {activeTab === 'actual' ? `${product.actual} قطعة` : `${product.reserved} محجوز`}
                          </Badge>
                          
                          {product.trend !== 'stable' && (
                            <div className={`flex items-center gap-1 text-xs ${
                              product.trend === 'up' ? 'text-green-600' : 'text-red-600'
                            }`}>
                              {product.trend === 'up' ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                              <span>{product.change > 0 ? '+' : ''}{product.change}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="text-left flex-shrink-0">
                        <p className="font-bold text-primary">{product.price} ر.س</p>
                        <p className="text-xs text-muted-foreground">السعر</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {filteredProducts.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <Package className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground">لم يتم العثور على منتجات</p>
              </motion.div>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>

      {/* Low Stock Alert */}
      {mockProducts.filter(p => p.actual < 100).length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800 shadow-sm">
            <CardContent className="p-4 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400 flex-shrink-0" />
              <div className="flex-1">
                <p className="font-semibold text-sm text-red-900 dark:text-red-100">
                  تحذير: مخزون منخفض
                </p>
                <p className="text-xs text-red-700 dark:text-red-300">
                  {mockProducts.filter(p => p.actual < 100).length} منتج يحتاج إعادة تعبئة
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      )}
    </div>
  );
};

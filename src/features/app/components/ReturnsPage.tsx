import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Search, Calendar, Store, Package, ChevronRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const mockReturns = [
  { 
    id: '1', 
    type: 'from_marketer',
    storeName: 'المخزن الرئيسي',
    returnDate: '2024-02-01',
    status: 'pending',
    items: [
      { name: 'شيبس ليز', quantity: 5, reason: 'منتهي الصلاحية' },
      { name: 'بيبسي', quantity: 3, reason: 'عبوة تالفة' }
    ],
    total: 40
  },
  { 
    id: '2', 
    type: 'from_store',
    storeName: 'سوبرماركت النور', 
    returnDate: '2024-01-31',
    status: 'approved',
    items: [
      { name: 'شوكولاتة', quantity: 2, reason: 'خطأ في الطلب' }
    ],
    total: 16
  },
  { 
    id: '3', 
    type: 'from_store',
    storeName: 'مركز السلام', 
    returnDate: '2024-01-30',
    status: 'rejected',
    items: [
      { name: 'ماء', quantity: 10, reason: 'تالف' }
    ],
    total: 15
  },
];

export const AppReturnsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredReturns = mockReturns.filter(ret => {
    const matchesSearch = ret.storeName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || 
      (activeTab === 'from_marketer' && ret.type === 'from_marketer') ||
      (activeTab === 'from_store' && ret.type === 'from_store');
    return matchesSearch && matchesTab;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <Badge className="bg-yellow-500 hover:bg-yellow-600">قيد المراجعة</Badge>;
      case 'approved':
        return <Badge className="bg-green-500 hover:bg-green-600">مقبول</Badge>;
      case 'rejected':
        return <Badge className="bg-red-500 hover:bg-red-600">مرفوض</Badge>;
      default:
        return null;
    }
  };

  const pendingCount = mockReturns.filter(r => r.status === 'pending').length;
  const approvedCount = mockReturns.filter(r => r.status === 'approved').length;
  const rejectedCount = mockReturns.filter(r => r.status === 'rejected').length;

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
              <RotateCcw className="w-7 h-7 text-primary" />
              الإرجاعات
            </h1>
            <p className="text-sm text-muted-foreground mt-1">إدارة إرجاعات البضائع</p>
          </div>
          <Badge variant="secondary">{mockReturns.length} إرجاع</Badge>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="ابحث في الإرجاعات..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pr-10"
          />
        </div>
      </motion.div>

      {/* Summary Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-3 gap-3"
      >
        <Card className="shadow-sm bg-yellow-50 dark:bg-yellow-950/20 border-yellow-200 dark:border-yellow-800">
          <CardContent className="p-4 text-center">
            <p className="text-xs text-yellow-700 dark:text-yellow-300 mb-1">قيد المراجعة</p>
            <p className="text-2xl font-bold text-yellow-600">{pendingCount}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
          <CardContent className="p-4 text-center">
            <p className="text-xs text-green-700 dark:text-green-300 mb-1">مقبول</p>
            <p className="text-2xl font-bold text-green-600">{approvedCount}</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-800">
          <CardContent className="p-4 text-center">
            <p className="text-xs text-red-700 dark:text-red-300 mb-1">مرفوض</p>
            <p className="text-2xl font-bold text-red-600">{rejectedCount}</p>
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
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="all">الكل</TabsTrigger>
            <TabsTrigger value="from_marketer">للمخزن</TabsTrigger>
            <TabsTrigger value="from_store">من المتاجر</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-4 space-y-3">
            {filteredReturns.map((ret, index) => (
              <motion.div
                key={ret.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.05 }}
              >
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    {/* Return Header */}
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <Store className="w-4 h-4 text-muted-foreground" />
                          <h3 className="font-bold text-sm">{ret.storeName}</h3>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          <Calendar className="w-3 h-3" />
                          <span>{ret.returnDate}</span>
                          <Badge variant="outline" className="text-xs">
                            {ret.type === 'from_marketer' ? 'إرجاع للمخزن' : 'إرجاع من متجر'}
                          </Badge>
                        </div>
                      </div>
                      {getStatusBadge(ret.status)}
                    </div>

                    {/* Return Items */}
                    <div className="bg-muted/50 rounded-lg p-3 space-y-2 mb-3">
                      {ret.items.map((item, idx) => (
                        <div key={idx} className="flex items-start justify-between text-xs">
                          <div className="flex items-start gap-2 flex-1">
                            <Package className="w-3 h-3 text-muted-foreground mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-medium">{item.name}</p>
                              <p className="text-muted-foreground">{item.reason}</p>
                            </div>
                          </div>
                          <Badge variant="outline" className="text-xs">
                            {item.quantity} قطعة
                          </Badge>
                        </div>
                      ))}
                    </div>

                    {/* Return Total */}
                    <div className="flex items-center justify-between pt-2 border-t">
                      <span className="text-sm text-muted-foreground">الإجمالي:</span>
                      <span className="font-bold text-lg text-primary">{ret.total} ر.س</span>
                    </div>

                    {/* Actions */}
                    {ret.status === 'pending' && (
                      <div className="mt-3">
                        <Button variant="outline" size="sm" className="w-full">
                          عرض التفاصيل
                          <ChevronRight className="w-4 h-4 mr-1" />
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {filteredReturns.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <RotateCcw className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground">لا توجد إرجاعات</p>
              </motion.div>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
};

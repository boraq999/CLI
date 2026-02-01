import { useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, Search, Calendar, DollarSign, Package, TrendingUp, ShoppingCart, RotateCcw, Wallet } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

const mockOperations = [
  { 
    id: '1', 
    type: 'sale',
    storeName: 'متجر الرياض', 
    date: '2024-02-01',
    time: '10:30 ص',
    amount: 2500,
    status: 'completed',
    items: 5,
    profit: 250
  },
  { 
    id: '2', 
    type: 'return_from_store',
    storeName: 'سوبرماركت النور', 
    date: '2024-02-01',
    time: '09:15 ص',
    amount: -400,
    status: 'pending',
    items: 2,
    profit: 0
  },
  { 
    id: '3', 
    type: 'sale',
    storeName: 'مركز السلام', 
    date: '2024-01-31',
    time: '03:45 م',
    amount: 3200,
    status: 'completed',
    items: 8,
    profit: 320
  },
  { 
    id: '4', 
    type: 'withdrawal',
    storeName: 'سحب أرباح', 
    date: '2024-01-30',
    time: '02:00 م',
    amount: -1500,
    status: 'approved',
    items: 0,
    profit: 0
  },
  { 
    id: '5', 
    type: 'request_goods',
    storeName: 'المخزن الرئيسي', 
    date: '2024-01-29',
    time: '11:00 ص',
    amount: 0,
    status: 'documented',
    items: 20,
    profit: 0
  },
  { 
    id: '6', 
    type: 'return_to_warehouse',
    storeName: 'المخزن الرئيسي', 
    date: '2024-01-28',
    time: '02:30 م',
    amount: 0,
    status: 'approved',
    items: 10,
    profit: 0
  },
  { 
    id: '7', 
    type: 'payment_receipt',
    storeName: 'متجر الرياض', 
    date: '2024-01-27',
    time: '01:15 م',
    amount: 5000,
    status: 'documented',
    items: 0,
    profit: 250
  },
];

export const AppOperationsPage = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');

  const filteredOperations = mockOperations.filter(op => {
    const matchesSearch = op.storeName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTab = activeTab === 'all' || op.type === activeTab;
    return matchesSearch && matchesTab;
  });

  const getOperationIcon = (type: string) => {
    switch (type) {
      case 'sale':
        return <ShoppingCart className="w-5 h-5 text-green-600" />;
      case 'return_from_store':
        return <RotateCcw className="w-5 h-5 text-red-600" />;
      case 'return_to_warehouse':
        return <RotateCcw className="w-5 h-5 text-orange-600" />;
      case 'withdrawal':
        return <Wallet className="w-5 h-5 text-purple-600" />;
      case 'request_goods':
        return <Package className="w-5 h-5 text-blue-600" />;
      case 'payment_receipt':
        return <DollarSign className="w-5 h-5 text-emerald-600" />;
      default:
        return <FileText className="w-5 h-5 text-gray-600" />;
    }
  };

  const getOperationLabel = (type: string) => {
    switch (type) {
      case 'sale':
        return 'بيع';
      case 'return_from_store':
        return 'إرجاع من متجر';
      case 'return_to_warehouse':
        return 'إرجاع للمخزن';
      case 'withdrawal':
        return 'سحب أرباح';
      case 'request_goods':
        return 'طلب بضاعة';
      case 'payment_receipt':
        return 'إيصال قبض';
      default:
        return 'عملية';
    }
  };

  const totalSales = mockOperations
    .filter(op => op.type === 'sale' && op.status === 'completed')
    .reduce((sum, op) => sum + op.amount, 0);
  
  const totalProfit = mockOperations
    .filter(op => op.status === 'completed')
    .reduce((sum, op) => sum + op.profit, 0);

  const pendingCount = mockOperations.filter(op => op.status === 'pending').length;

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
              <FileText className="w-7 h-7 text-primary" />
              عملياتي
            </h1>
            <p className="text-sm text-muted-foreground mt-1">تتبع جميع العمليات والمعاملات</p>
          </div>
          {pendingCount > 0 && (
            <Badge variant="destructive">{pendingCount} معلق</Badge>
          )}
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            type="text"
            placeholder="ابحث في العمليات..."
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
        className="grid grid-cols-2 gap-3"
      >
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-5 h-5 text-green-500" />
              <p className="text-xs text-muted-foreground">إجمالي المبيعات</p>
            </div>
            <p className="text-2xl font-bold">{totalSales.toLocaleString()} ر.س</p>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-5 h-5 text-purple-500" />
              <p className="text-xs text-muted-foreground">صافي الربح</p>
            </div>
            <p className="text-2xl font-bold">{totalProfit.toLocaleString()} ر.س</p>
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
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">الكل</TabsTrigger>
            <TabsTrigger value="sale">بيع</TabsTrigger>
            <TabsTrigger value="request_goods">طلبات</TabsTrigger>
            <TabsTrigger value="payment_receipt">تسديد</TabsTrigger>
          </TabsList>

          <TabsContent value={activeTab} className="mt-4 space-y-3">
            {filteredOperations.map((operation, index) => (
              <motion.div
                key={operation.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 + index * 0.03 }}
              >
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex items-start gap-3">
                      {/* Icon */}
                      <div className="w-12 h-12 rounded-lg bg-muted/50 flex items-center justify-center flex-shrink-0">
                        {getOperationIcon(operation.type)}
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div className="flex-1">
                            <h3 className="font-semibold text-sm truncate">{operation.storeName}</h3>
                            <div className="flex items-center gap-2 mt-1 flex-wrap">
                              <Badge variant="outline" className="text-xs">
                                {getOperationLabel(operation.type)}
                              </Badge>
                              {operation.items > 0 && (
                                <span className="text-xs text-muted-foreground">
                                  {operation.items} منتج
                                </span>
                              )}
                            </div>
                          </div>
                          <div className="text-left flex-shrink-0">
                            {operation.amount !== 0 && (
                              <p className={`font-bold text-base ${
                                operation.amount >= 0 ? 'text-green-600' : 'text-red-600'
                              }`}>
                                {operation.amount >= 0 ? '+' : ''}{operation.amount.toLocaleString()} ر.س
                              </p>
                            )}
                            {operation.profit !== 0 && (
                              <p className="text-xs text-muted-foreground">
                                ربح: {operation.profit > 0 ? '+' : ''}{operation.profit} ر.س
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="flex items-center gap-3 text-xs text-muted-foreground flex-wrap">
                          <div className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            <span>{operation.date}</span>
                          </div>
                          <span>•</span>
                          <span>{operation.time}</span>
                          <span>•</span>
                          <Badge 
                            variant={
                              operation.status === 'completed' || operation.status === 'documented' || operation.status === 'approved'
                                ? 'default' 
                                : 'secondary'
                            }
                            className="text-xs"
                          >
                            {operation.status === 'completed' ? 'مكتمل' : 
                             operation.status === 'documented' ? 'موثق' :
                             operation.status === 'approved' ? 'موافق عليه' : 'قيد المعالجة'}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}

            {filteredOperations.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-12"
              >
                <FileText className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
                <p className="text-muted-foreground">لا توجد عمليات</p>
              </motion.div>
            )}
          </TabsContent>
        </Tabs>
      </motion.div>
    </div>
  );
};

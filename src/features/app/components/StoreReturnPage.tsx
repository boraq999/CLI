import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Plus, Minus, Trash2, Check, Search, ArrowRight, Store as StoreIcon } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

const mockStores = [
  { id: '1', name: 'متجر الرياض', debt: 5000 },
  { id: '2', name: 'سوبرماركت النور', debt: 3500 },
  { id: '3', name: 'مركز السلام', debt: 7200 },
];

// Mock: المنتجات التي تم بيعها لهذا المتجر
const mockSoldProducts = [
  { id: '1', name: 'شيبس ليز - حجم كبير', soldQuantity: 50, unitPrice: 5.5 },
  { id: '2', name: 'بيبسي 330 مل', soldQuantity: 80, unitPrice: 3 },
  { id: '3', name: 'شوكولاتة كيت كات', soldQuantity: 30, unitPrice: 8 },
];

interface ReturnItem {
  id: string;
  name: string;
  quantity: number;
  unitPrice: number;
  maxQuantity: number;
}

export const AppStoreReturnPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const preSelectedStore = location.state?.store;
  
  const [selectedStore, setSelectedStore] = useState(preSelectedStore?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<ReturnItem[]>([]);
  const [reason, setReason] = useState('');

  const filteredProducts = mockSoldProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (product: typeof mockSoldProducts[0]) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: Math.min(item.quantity + 1, item.maxQuantity) }
          : item
      ));
    } else {
      setCart([...cart, { 
        id: product.id, 
        name: product.name, 
        quantity: 1,
        unitPrice: product.unitPrice,
        maxQuantity: product.soldQuantity 
      }]);
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, Math.min(item.quantity + delta, item.maxQuantity));
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalValue = cart.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const selectedStoreData = mockStores.find(s => s.id === selectedStore);

  const handleSubmit = () => {
    if (!selectedStore) {
      alert('الرجاء اختيار المتجر');
      return;
    }
    if (cart.length === 0) {
      alert('الرجاء إضافة منتجات للإرجاع');
      return;
    }
    if (!reason) {
      alert('الرجاء ذكر سبب الإرجاع');
      return;
    }

    alert('تم إنشاء طلب الإرجاع بنجاح! في انتظار توثيق أمين المخزن.');
    navigate('/app/operations');
  };

  return (
    <div className="min-h-screen bg-background pb-32">
      <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button
            variant="ghost"
            size="sm"
            onClick={() => navigate('/app/stores')}
            className="mb-4"
          >
            <ArrowRight className="w-4 h-4 ml-1" />
            رجوع
          </Button>
          
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <RotateCcw className="w-7 h-7 text-primary" />
            إرجاع بضاعة من متجر
          </h1>
          <p className="text-sm text-muted-foreground mt-1">استلم البضاعة المرجعة من المتجر</p>
        </motion.div>

        {/* Store Selection & Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="space-y-4"
        >
          <Card className="shadow-sm">
            <CardContent className="p-4">
              <Label className="mb-2 block">اختر المتجر *</Label>
              <Select value={selectedStore} onValueChange={setSelectedStore}>
                <SelectTrigger>
                  <SelectValue placeholder="اختر المتجر" />
                </SelectTrigger>
                <SelectContent>
                  {mockStores.map(store => (
                    <SelectItem key={store.id} value={store.id}>
                      <div className="flex items-center gap-2">
                        <StoreIcon className="w-4 h-4" />
                        {store.name}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {selectedStoreData && (
                <p className="text-sm text-muted-foreground mt-2">
                  الدين الحالي: <span className="font-bold text-red-600">{selectedStoreData.debt.toLocaleString()} ر.س</span>
                </p>
              )}
            </CardContent>
          </Card>

          <Card className="bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <RotateCcw className="w-5 h-5 text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-orange-900 dark:text-orange-100">معلومات مهمة</p>
                  <p className="text-xs text-orange-700 dark:text-orange-300 mt-1">
                    • الإرجاع يقلل دين المتجر بقيمة البضاعة المرجعة
                    <br />
                    • البضاعة ستعود لمخزونك بعد التوثيق
                    <br />
                    • يجب رفع فاتورة الإرجاع المختومة للتوثيق
                    <br />
                    • ⚠️ الإرجاع لا يؤثر على العمولات المسجلة
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Search */}
        {selectedStore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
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
        )}

        {/* Products Grid */}
        {selectedStore && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
          >
            {filteredProducts.map((product, index) => {
              const cartItem = cart.find(item => item.id === product.id);
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.03 }}
                >
                  <Card className="shadow-sm hover:shadow-md transition-shadow">
                    <CardContent className="p-4">
                      <div className="mb-3">
                        <h3 className="font-semibold text-sm mb-1">{product.name}</h3>
                        <p className="text-xs text-muted-foreground">{product.unitPrice} ر.س للقطعة</p>
                      </div>
                      
                      <div className="mb-3">
                        <Badge variant="secondary" className="text-xs">
                          مباع: {product.soldQuantity} قطعة
                        </Badge>
                      </div>

                      {!cartItem ? (
                        <Button
                          onClick={() => addToCart(product)}
                          className="w-full bg-orange-500 hover:bg-orange-600"
                          size="sm"
                        >
                          <Plus className="w-4 h-4 ml-1" />
                          إضافة للإرجاع
                        </Button>
                      ) : (
                        <div className="flex items-center justify-between bg-orange-50 dark:bg-orange-950/30 rounded-lg p-2">
                          <Button
                            onClick={() => updateQuantity(product.id, -1)}
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0 hover:bg-red-100 dark:hover:bg-red-900/30"
                          >
                            <Minus className="w-4 h-4 text-red-600" />
                          </Button>
                          <div className="text-center">
                            <span className="font-bold text-orange-600">{cartItem.quantity}</span>
                            <span className="text-xs text-muted-foreground block">من {product.soldQuantity}</span>
                          </div>
                          <Button
                            onClick={() => updateQuantity(product.id, 1)}
                            size="sm"
                            variant="ghost"
                            className="h-8 w-8 p-0 hover:bg-orange-100 dark:hover:bg-orange-900/30"
                            disabled={cartItem.quantity >= product.soldQuantity}
                          >
                            <Plus className="w-4 h-4 text-orange-600" />
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* Reason */}
        {cart.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="shadow-sm">
              <CardContent className="p-4">
                <Label className="mb-2 block">سبب الإرجاع *</Label>
                <Textarea
                  placeholder="مثال: بضاعة تالفة، منتهية الصلاحية، لم تباع..."
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  className="min-h-20"
                />
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Floating Summary */}
      {cart.length > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 bg-background border-t shadow-lg p-4 z-50"
        >
          <div className="max-w-7xl mx-auto space-y-3">
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-sm">
                  <div className="flex-1 flex items-center gap-2">
                    <span className="font-medium">{item.name}</span>
                    <Badge variant="secondary" className="text-xs">×{item.quantity}</Badge>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold">{(item.quantity * item.unitPrice).toFixed(2)} ر.س</span>
                    <Button
                      onClick={() => removeFromCart(item.id)}
                      size="sm"
                      variant="ghost"
                      className="h-6 w-6 p-0 hover:bg-red-100 dark:hover:bg-red-900/30"
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>

            <div className="border-t pt-3">
              <div className="flex justify-between text-lg font-bold mb-3">
                <span>قيمة الإرجاع:</span>
                <span className="text-orange-600">{totalValue.toFixed(2)} ر.س</span>
              </div>

              <Button
                onClick={handleSubmit}
                disabled={!selectedStore || cart.length === 0 || !reason}
                className="w-full bg-orange-500 hover:bg-orange-600 h-12"
              >
                <Check className="w-5 h-5 ml-2" />
                إنشاء طلب الإرجاع ({cart.length} منتج)
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

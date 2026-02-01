import { useState } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Plus, Minus, Trash2, Check, Search, ArrowRight, AlertCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';

const mockMyStock = [
  { id: '1', name: 'شيبس ليز - حجم كبير', myStock: 150, category: 'وجبات خفيفة' },
  { id: '2', name: 'بيبسي 330 مل', myStock: 200, category: 'مشروبات' },
  { id: '3', name: 'شوكولاتة كيت كات', myStock: 80, category: 'حلويات' },
  { id: '4', name: 'ماء الوطنية 500 مل', myStock: 300, category: 'مشروبات' },
  { id: '5', name: 'علكة اوربت', myStock: 50, category: 'حلويات' },
];

interface ReturnItem {
  id: string;
  name: string;
  quantity: number;
  myStock: number;
}

export const AppReturnToWarehousePage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<ReturnItem[]>([]);
  const [notes, setNotes] = useState('');

  const filteredProducts = mockMyStock.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (product: typeof mockMyStock[0]) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: Math.min(item.quantity + 1, item.myStock) }
          : item
      ));
    } else {
      setCart([...cart, { 
        id: product.id, 
        name: product.name, 
        quantity: 1,
        myStock: product.myStock 
      }]);
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQuantity = Math.max(0, Math.min(item.quantity + delta, item.myStock));
        return { ...item, quantity: newQuantity };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSubmit = () => {
    if (cart.length === 0) {
      alert('الرجاء إضافة منتجات للإرجاع');
      return;
    }
    alert('تم إنشاء طلب الإرجاع بنجاح! في انتظار موافقة أمين المخزن.');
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
            onClick={() => navigate('/app/warehouse')}
            className="mb-4"
          >
            <ArrowRight className="w-4 h-4 ml-1" />
            رجوع
          </Button>
          
          <div className="flex items-center justify-between mb-4">
            <div>
              <h1 className="text-2xl font-bold flex items-center gap-2">
                <RotateCcw className="w-7 h-7 text-primary" />
                إرجاع بضاعة للمخزن
              </h1>
              <p className="text-sm text-muted-foreground mt-1">أرجع البضاعة الزائدة أو التالفة للمخزن الرئيسي</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative">
            <Search className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="ابحث في مخزونك..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pr-10"
            />
          </div>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-orange-50 dark:bg-orange-950/20 border-orange-200 dark:border-orange-800">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-orange-600 dark:text-orange-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-orange-900 dark:text-orange-100">معلومات مهمة</p>
                  <p className="text-xs text-orange-700 dark:text-orange-300 mt-1">
                    • يمكنك إرجاع البضاعة الزائدة أو التالفة أو قريبة الصلاحية
                    <br />
                    • بعد موافقة أمين المخزن، يجب توثيق الإرجاع بفاتورة مختومة
                    <br />
                    • البضاعة ستحذف من مخزونك وتعود للمخزن الرئيسي بعد التوثيق
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {filteredProducts.map((product, index) => {
            const cartItem = cart.find(item => item.id === product.id);
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.3 + index * 0.03 }}
              >
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="mb-3">
                      <h3 className="font-semibold text-sm mb-1">{product.name}</h3>
                      <p className="text-xs text-muted-foreground">{product.category}</p>
                    </div>
                    
                    <div className="mb-3">
                      <Badge 
                        variant={product.myStock > 50 ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        لديك: {product.myStock} قطعة
                      </Badge>
                    </div>

                    {!cartItem ? (
                      <Button
                        onClick={() => addToCart(product)}
                        className="w-full bg-orange-500 hover:bg-orange-600"
                        size="sm"
                        disabled={product.myStock === 0}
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
                          <span className="text-xs text-muted-foreground block">من {product.myStock}</span>
                        </div>
                        <Button
                          onClick={() => updateQuantity(product.id, 1)}
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 hover:bg-orange-100 dark:hover:bg-orange-900/30"
                          disabled={cartItem.quantity >= product.myStock}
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

        {/* Notes Section */}
        {cart.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="shadow-sm">
              <CardContent className="p-4">
                <label className="text-sm font-semibold mb-2 block">سبب الإرجاع (اختياري)</label>
                <Textarea
                  placeholder="مثال: بضاعة تالفة، قريبة من انتهاء الصلاحية، بضاعة زائدة..."
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  className="min-h-20"
                />
              </CardContent>
            </Card>
          </motion.div>
        )}
      </div>

      {/* Floating Cart Summary */}
      {cart.length > 0 && (
        <motion.div
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 right-0 bg-background border-t shadow-lg p-4 z-50"
        >
          <div className="max-w-7xl mx-auto space-y-3">
            {/* Cart Items Summary */}
            <div className="space-y-2 max-h-32 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center justify-between text-sm">
                  <div className="flex-1 flex items-center gap-2">
                    <span className="font-medium">{item.name}</span>
                    <Badge variant="secondary" className="text-xs">×{item.quantity}</Badge>
                  </div>
                  <Button
                    onClick={() => removeFromCart(item.id)}
                    size="sm"
                    variant="ghost"
                    className="h-6 w-6 p-0 hover:bg-red-100 dark:hover:bg-red-900/30"
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
              ))}
            </div>

            {/* Total */}
            <div className="border-t pt-3">
              <div className="flex justify-between text-lg font-bold mb-3">
                <span>إجمالي المنتجات المرجعة:</span>
                <span className="text-orange-600">{totalItems} قطعة</span>
              </div>

              <Button
                onClick={handleSubmit}
                className="w-full bg-orange-500 hover:bg-orange-600 h-12"
              >
                <Check className="w-5 h-5 ml-2" />
                إرسال طلب الإرجاع ({cart.length} منتج)
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

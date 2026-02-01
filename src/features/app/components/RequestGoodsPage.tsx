import { useState } from 'react';
import { motion } from 'framer-motion';
import { Package, Plus, Minus, Trash2, Check, Search, ArrowRight, Upload } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';

const mockProducts = [
  { id: '1', name: 'شيبس ليز - حجم كبير', mainStock: 500, category: 'وجبات خفيفة' },
  { id: '2', name: 'بيبسي 330 مل', mainStock: 800, category: 'مشروبات' },
  { id: '3', name: 'شوكولاتة كيت كات', mainStock: 300, category: 'حلويات' },
  { id: '4', name: 'ماء الوطنية 500 مل', mainStock: 1000, category: 'مشروبات' },
  { id: '5', name: 'علكة اوربت', mainStock: 200, category: 'حلويات' },
];

interface RequestItem {
  id: string;
  name: string;
  quantity: number;
  mainStock: number;
}

export const AppRequestGoodsPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<RequestItem[]>([]);
  const [notes, setNotes] = useState('');

  const filteredProducts = mockProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addToCart = (product: typeof mockProducts[0]) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCart([...cart, { 
        id: product.id, 
        name: product.name, 
        quantity: 1,
        mainStock: product.mainStock 
      }]);
    }
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(cart.map(item =>
      item.id === id
        ? { ...item, quantity: Math.max(0, item.quantity + delta) }
        : item
    ).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleSubmit = () => {
    if (cart.length === 0) {
      alert('الرجاء إضافة منتجات إلى الطلب');
      return;
    }
    alert('تم إنشاء طلب البضاعة بنجاح! في انتظار موافقة أمين المخزن.');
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
                <Package className="w-7 h-7 text-primary" />
                طلب بضاعة من المخزن
              </h1>
              <p className="text-sm text-muted-foreground mt-1">أضف المنتجات التي تريد طلبها من المخزن الرئيسي</p>
            </div>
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

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <Package className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-blue-900 dark:text-blue-100">معلومات مهمة</p>
                  <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                    • الطلب سيكون بحالة "قيد الانتظار" حتى يوافق عليه أمين المخزن
                    <br />
                    • بعد الموافقة، يجب توقيع وتوثيق استلام البضاعة
                    <br />
                    • البضاعة ستضاف إلى مخزونك الفعلي بعد التوثيق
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
                        variant={product.mainStock > 100 ? 'default' : 'secondary'}
                        className="text-xs"
                      >
                        متوفر: {product.mainStock} قطعة
                      </Badge>
                    </div>

                    {!cartItem ? (
                      <Button
                        onClick={() => addToCart(product)}
                        className="w-full bg-blue-500 hover:bg-blue-600"
                        size="sm"
                      >
                        <Plus className="w-4 h-4 ml-1" />
                        إضافة للطلب
                      </Button>
                    ) : (
                      <div className="flex items-center justify-between bg-blue-50 dark:bg-blue-950/30 rounded-lg p-2">
                        <Button
                          onClick={() => updateQuantity(product.id, -1)}
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 hover:bg-red-100 dark:hover:bg-red-900/30"
                        >
                          <Minus className="w-4 h-4 text-red-600" />
                        </Button>
                        <span className="font-bold text-blue-600">{cartItem.quantity}</span>
                        <Button
                          onClick={() => updateQuantity(product.id, 1)}
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 hover:bg-blue-100 dark:hover:bg-blue-900/30"
                        >
                          <Plus className="w-4 h-4 text-blue-600" />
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
                <label className="text-sm font-semibold mb-2 block">ملاحظات (اختياري)</label>
                <Textarea
                  placeholder="أضف أي ملاحظات للطلب..."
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
                <span>إجمالي المنتجات:</span>
                <span className="text-primary">{totalItems} قطعة</span>
              </div>

              <Button
                onClick={handleSubmit}
                className="w-full bg-blue-500 hover:bg-blue-600 h-12"
              >
                <Check className="w-5 h-5 ml-2" />
                إرسال طلب البضاعة ({cart.length} منتج)
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
};

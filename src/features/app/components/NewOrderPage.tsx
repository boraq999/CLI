import { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingCart, Plus, Minus, Trash2, Check, Search, Store, ArrowRight } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const mockProducts = [
  { id: '1', name: 'شيبس ليز - حجم كبير', price: 5.5, stock: 150, category: 'وجبات خفيفة' },
  { id: '2', name: 'بيبسي 330 مل', price: 3, stock: 200, category: 'مشروبات' },
  { id: '3', name: 'شوكولاتة كيت كات', price: 8, stock: 80, category: 'حلويات' },
  { id: '4', name: 'ماء الوطنية 500 مل', price: 1.5, stock: 300, category: 'مشروبات' },
  { id: '5', name: 'علكة اوربت', price: 2, stock: 50, category: 'حلويات' },
];

const mockStores = [
  { id: '1', name: 'متجر الرياض' },
  { id: '2', name: 'سوبرماركت النور' },
  { id: '3', name: 'مركز السلام' },
  { id: '4', name: 'بقالة الخليج' },
];

interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
}

export const AppNewOrderPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const preSelectedStore = location.state?.store;
  
  const [selectedStore, setSelectedStore] = useState(preSelectedStore?.id || '');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);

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
      setCart([...cart, { id: product.id, name: product.name, price: product.price, quantity: 1 }]);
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

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = subtotal > 100 ? subtotal * 0.05 : 0;
  const total = subtotal - discount;
  const itemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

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
          
          <h1 className="text-2xl font-bold flex items-center gap-2 mb-4">
            <ShoppingCart className="w-7 h-7 text-primary" />
            بيع بضاعة جديدة
          </h1>

          {/* Store Selection */}
          <div className="mb-4">
            <label className="text-sm font-medium mb-2 block">اختر المتجر</label>
            <Select value={selectedStore} onValueChange={setSelectedStore}>
              <SelectTrigger>
                <SelectValue placeholder="اختر المتجر" />
              </SelectTrigger>
              <SelectContent>
                {mockStores.map(store => (
                  <SelectItem key={store.id} value={store.id}>
                    <div className="flex items-center gap-2">
                      <Store className="w-4 h-4" />
                      {store.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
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

        {/* Products Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"
        >
          {filteredProducts.map((product, index) => {
            const cartItem = cart.find(item => item.id === product.id);
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 + index * 0.03 }}
              >
                <Card className="shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="mb-3">
                      <h3 className="font-semibold text-sm mb-1">{product.name}</h3>
                      <p className="text-xs text-muted-foreground">{product.category}</p>
                    </div>
                    
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p className="text-lg font-bold text-primary">{product.price} ر.س</p>
                        <Badge variant="secondary" className="text-xs mt-1">
                          متوفر: {product.stock}
                        </Badge>
                      </div>
                    </div>

                    {!cartItem ? (
                      <Button
                        onClick={() => addToCart(product)}
                        className="w-full bg-green-500 hover:bg-green-600"
                        size="sm"
                      >
                        <Plus className="w-4 h-4 ml-1" />
                        إضافة
                      </Button>
                    ) : (
                      <div className="flex items-center justify-between bg-green-50 dark:bg-green-950/30 rounded-lg p-2">
                        <Button
                          onClick={() => updateQuantity(product.id, -1)}
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 hover:bg-red-100 dark:hover:bg-red-900/30"
                        >
                          <Minus className="w-4 h-4 text-red-600" />
                        </Button>
                        <span className="font-bold text-green-600">{cartItem.quantity}</span>
                        <Button
                          onClick={() => updateQuantity(product.id, 1)}
                          size="sm"
                          variant="ghost"
                          className="h-8 w-8 p-0 hover:bg-green-100 dark:hover:bg-green-900/30"
                        >
                          <Plus className="w-4 h-4 text-green-600" />
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </motion.div>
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
                  <div className="flex items-center gap-3">
                    <span className="font-bold">{(item.price * item.quantity).toFixed(2)} ر.س</span>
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

            {/* Totals */}
            <div className="border-t pt-3 space-y-1">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">المجموع الفرعي:</span>
                <span className="font-semibold">{subtotal.toFixed(2)} ر.س</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-sm text-green-600">
                  <span>خصم (5%):</span>
                  <span>-{discount.toFixed(2)} ر.س</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-bold">
                <span>الإجمالي:</span>
                <span className="text-primary">{total.toFixed(2)} ر.س</span>
              </div>
            </div>

            <Button
              onClick={() => {
                if (!selectedStore) {
                  alert('الرجاء اختيار المتجر');
                  return;
                }
                alert('تم إنشاء فاتورة البيع بنجاح!');
                navigate('/app/operations');
              }}
              disabled={!selectedStore || cart.length === 0}
              className="w-full bg-green-500 hover:bg-green-600 h-12"
            >
              <Check className="w-5 h-5 ml-2" />
              إنشاء فاتورة البيع ({itemsCount} منتج)
            </Button>
          </div>
        </motion.div>
      )}
    </div>
  );
};

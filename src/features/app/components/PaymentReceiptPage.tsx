import { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, ArrowRight, Check, Upload, AlertCircle } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const mockStores = [
  { id: '1', name: 'متجر الرياض', debt: 5000 },
  { id: '2', name: 'سوبرماركت النور', debt: 3500 },
  { id: '3', name: 'مركز السلام', debt: 7200 },
  { id: '4', name: 'بقالة الخليج', debt: 2000 },
];

export const AppPaymentReceiptPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const preSelectedStore = location.state?.store;
  
  const [selectedStore, setSelectedStore] = useState(preSelectedStore?.id || '');
  const [amount, setAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('');
  const [receiptImage, setReceiptImage] = useState<File | null>(null);

  const selectedStoreData = mockStores.find(s => s.id === selectedStore);

  const handleSubmit = () => {
    if (!selectedStore) {
      alert('الرجاء اختيار المتجر');
      return;
    }
    if (!amount || parseFloat(amount) <= 0) {
      alert('الرجاء إدخال المبلغ');
      return;
    }
    if (!paymentMethod) {
      alert('الرجاء اختيار طريقة الدفع');
      return;
    }
    if (parseFloat(amount) > (selectedStoreData?.debt || 0)) {
      alert('المبلغ المدخل أكبر من دين المتجر!');
      return;
    }

    alert('تم إنشاء إيصال القبض بنجاح! في انتظار توثيق أمين المخزن.');
    navigate('/app/operations');
  };

  return (
    <div className="min-h-screen bg-background">
      <div className="p-4 sm:p-6 space-y-6 max-w-3xl mx-auto">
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
            <DollarSign className="w-7 h-7 text-primary" />
            إيصال قبض (تسديد)
          </h1>
          <p className="text-sm text-muted-foreground mt-1">تسجيل تسديد نقدي من المتجر</p>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-800">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <DollarSign className="w-5 h-5 text-green-600 dark:text-green-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-green-900 dark:text-green-100">معلومات مهمة</p>
                  <p className="text-xs text-green-700 dark:text-green-300 mt-1">
                    • إيصال القبض يخصم من دين المتجر بعد التوثيق
                    <br />
                    • ستحصل على عمولة من المبلغ المسدد حسب نسبتك
                    <br />
                    • يجب رفع صورة إيصال القبض المختوم للتوثيق
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="shadow-sm">
            <CardContent className="p-6 space-y-6">
              {/* Store Selection */}
              <div className="space-y-2">
                <Label>المتجر *</Label>
                <Select value={selectedStore} onValueChange={setSelectedStore}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر المتجر" />
                  </SelectTrigger>
                  <SelectContent>
                    {mockStores.map(store => (
                      <SelectItem key={store.id} value={store.id}>
                        <div className="flex items-center justify-between w-full">
                          <span>{store.name}</span>
                          <span className="text-xs text-muted-foreground mr-2">
                            دين: {store.debt.toLocaleString()} ر.س
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {selectedStoreData && (
                  <p className="text-sm text-muted-foreground">
                    الدين الحالي: <span className="font-bold text-red-600">{selectedStoreData.debt.toLocaleString()} ر.س</span>
                  </p>
                )}
              </div>

              {/* Amount */}
              <div className="space-y-2">
                <Label>المبلغ المسدد (ر.س) *</Label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="0"
                  step="0.01"
                />
                {amount && selectedStoreData && parseFloat(amount) > selectedStoreData.debt && (
                  <div className="flex items-center gap-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>المبلغ أكبر من دين المتجر!</span>
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div className="space-y-2">
                <Label>طريقة الدفع *</Label>
                <Select value={paymentMethod} onValueChange={setPaymentMethod}>
                  <SelectTrigger>
                    <SelectValue placeholder="اختر طريقة الدفع" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="cash">نقدي</SelectItem>
                    <SelectItem value="transfer">تحويل بنكي</SelectItem>
                    <SelectItem value="certified_check">شيك مصدق</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {/* Receipt Image */}
              <div className="space-y-2">
                <Label>صورة إيصال القبض (اختياري)</Label>
                <div className="border-2 border-dashed rounded-lg p-4 text-center">
                  <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mb-2">
                    {receiptImage ? receiptImage.name : 'اضغط لتحميل صورة الإيصال'}
                  </p>
                  <Input
                    type="file"
                    accept="image/*"
                    onChange={(e) => setReceiptImage(e.target.files?.[0] || null)}
                    className="max-w-xs mx-auto"
                  />
                </div>
                <p className="text-xs text-muted-foreground">
                  يمكن رفع الصورة لاحقاً عند التوثيق
                </p>
              </div>

              {/* Commission Info */}
              {amount && parseFloat(amount) > 0 && (
                <div className="bg-blue-50 dark:bg-blue-950/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                  <p className="text-sm font-semibold text-blue-900 dark:text-blue-100 mb-1">
                    معلومات العمولة
                  </p>
                  <p className="text-xs text-blue-700 dark:text-blue-300">
                    المبلغ المسدد: <span className="font-bold">{parseFloat(amount).toLocaleString()} ر.س</span>
                    <br />
                    العمولة المتوقعة (5%): <span className="font-bold">{(parseFloat(amount) * 0.05).toFixed(2)} ر.س</span>
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            onClick={handleSubmit}
            disabled={!selectedStore || !amount || !paymentMethod}
            className="w-full bg-green-500 hover:bg-green-600 h-12"
          >
            <Check className="w-5 h-5 ml-2" />
            إنشاء إيصال القبض
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

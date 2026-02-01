import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wallet, ArrowRight, Check, AlertCircle, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

// Mock data
const mockCommissions = {
  totalEarned: 15000, // إجمالي العمولات المكتسبة
  totalWithdrawn: 8000, // إجمالي المسحوب
  available: 7000, // المتاح للسحب
};

const mockRecentCommissions = [
  { date: '2024-02-01', store: 'متجر الرياض', amount: 250, paymentAmount: 5000 },
  { date: '2024-01-31', store: 'سوبرماركت النور', amount: 175, paymentAmount: 3500 },
  { date: '2024-01-30', store: 'مركز السلام', amount: 360, paymentAmount: 7200 },
];

export const AppWithdrawalPage = () => {
  const navigate = useNavigate();
  const [amount, setAmount] = useState('');

  const handleSubmit = () => {
    const withdrawalAmount = parseFloat(amount);
    
    if (!amount || withdrawalAmount <= 0) {
      alert('الرجاء إدخال المبلغ');
      return;
    }
    
    if (withdrawalAmount > mockCommissions.available) {
      alert('المبلغ المطلوب أكبر من الرصيد المتاح!');
      return;
    }

    alert('تم إنشاء طلب السحب بنجاح! في انتظار موافقة الإدارة.');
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
            onClick={() => navigate('/app')}
            className="mb-4"
          >
            <ArrowRight className="w-4 h-4 ml-1" />
            رجوع
          </Button>
          
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Wallet className="w-7 h-7 text-primary" />
            سحب الأرباح
          </h1>
          <p className="text-sm text-muted-foreground mt-1">اطلب سحب أرباحك المتراكمة</p>
        </motion.div>

        {/* Balance Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="shadow-sm bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-none">
            <CardContent className="p-6">
              <div className="text-center">
                <p className="text-sm opacity-90 mb-2">رصيدك المتاح للسحب</p>
                <p className="text-4xl font-bold mb-4">{mockCommissions.available.toLocaleString()} ر.س</p>
                <div className="grid grid-cols-2 gap-4 mt-4 pt-4 border-t border-white/20">
                  <div>
                    <p className="text-xs opacity-80">إجمالي العمولات</p>
                    <p className="text-lg font-bold">{mockCommissions.totalEarned.toLocaleString()} ر.س</p>
                  </div>
                  <div>
                    <p className="text-xs opacity-80">إجمالي المسحوب</p>
                    <p className="text-lg font-bold">{mockCommissions.totalWithdrawn.toLocaleString()} ر.س</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Info Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="bg-blue-50 dark:bg-blue-950/20 border-blue-200 dark:border-blue-800">
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <TrendingUp className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-sm text-blue-900 dark:text-blue-100">كيف تكسب المزيد؟</p>
                  <p className="text-xs text-blue-700 dark:text-blue-300 mt-1">
                    • تحصل على عمولة عند كل تسديد نقدي من المتاجر
                    <br />
                    • العمولة = المبلغ المسدد × نسبة العمولة (5%)
                    <br />
                    • كلما زادت التسديدات، زادت أرباحك
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Withdrawal Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="shadow-sm">
            <CardContent className="p-6 space-y-6">
              <div className="space-y-2">
                <Label>المبلغ المطلوب سحبه (ر.س) *</Label>
                <Input
                  type="number"
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  min="0"
                  max={mockCommissions.available}
                  step="0.01"
                />
                {amount && parseFloat(amount) > mockCommissions.available && (
                  <div className="flex items-center gap-2 text-red-600 text-sm">
                    <AlertCircle className="w-4 h-4" />
                    <span>المبلغ أكبر من الرصيد المتاح!</span>
                  </div>
                )}
                <p className="text-xs text-muted-foreground">
                  الحد الأقصى: {mockCommissions.available.toLocaleString()} ر.س
                </p>
              </div>

              {/* Quick Amount Buttons */}
              <div className="space-y-2">
                <Label>مبالغ سريعة</Label>
                <div className="grid grid-cols-3 gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setAmount((mockCommissions.available * 0.25).toFixed(2))}
                  >
                    25%
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setAmount((mockCommissions.available * 0.5).toFixed(2))}
                  >
                    50%
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => setAmount(mockCommissions.available.toFixed(2))}
                  >
                    الكل
                  </Button>
                </div>
              </div>

              <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
                <p className="text-sm font-semibold text-amber-900 dark:text-amber-100 mb-1">
                  ملاحظات مهمة
                </p>
                <p className="text-xs text-amber-700 dark:text-amber-300">
                  • الطلب يحتاج موافقة الإدارة
                  <br />
                  • سيتم صرف المبلغ بعد توقيعك على إيصال الاستلام
                  <br />
                  • لا يمكن إلغاء الطلب بعد الموافقة
                </p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Commissions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="shadow-sm">
            <CardContent className="p-4">
              <h3 className="font-semibold mb-3">آخر العمولات المكتسبة</h3>
              <div className="space-y-2">
                {mockRecentCommissions.map((comm, index) => (
                  <div key={index} className="flex items-center justify-between p-3 bg-muted/50 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{comm.store}</p>
                      <p className="text-xs text-muted-foreground">{comm.date}</p>
                    </div>
                    <div className="text-left">
                      <p className="font-bold text-green-600">+{comm.amount} ر.س</p>
                      <p className="text-xs text-muted-foreground">من {comm.paymentAmount} ر.س</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Button
            onClick={handleSubmit}
            disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > mockCommissions.available}
            className="w-full bg-primary hover:bg-primary/90 h-12"
          >
            <Check className="w-5 h-5 ml-2" />
            طلب السحب
          </Button>
        </motion.div>
      </div>
    </div>
  );
};

import { motion } from 'framer-motion';
import { Settings, User, Bell, Lock, LogOut, ChevronLeft, Palette } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '@/store/authStore';
import { Card, CardContent } from '@/components/ui/card';
import { Switch } from '@/components/ui/switch';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { ThemeToggle } from '@/components/theme-toggle';
import { ThemePalette } from '@/components/ThemePalette';
import { Separator } from '@/components/ui/separator';

export const AppSettingsPage = () => {
  const { user, logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const settingsSections = [
    {
      title: 'الحساب',
      items: [
        { icon: User, label: 'الملف الشخصي', value: user?.name, hasArrow: true },
        { icon: Bell, label: 'الإشعارات', hasSwitch: true, defaultChecked: true },
      ]
    },
    {
      title: 'الأمان',
      items: [
        { icon: Lock, label: 'تغيير كلمة المرور', hasArrow: true },
      ]
    }
  ];

  return (
    <div className="p-4 sm:p-6 space-y-6 max-w-7xl mx-auto pb-20">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <Settings className="w-7 h-7 text-primary" />
          الإعدادات
        </h1>
        <p className="text-sm text-muted-foreground mt-1">إدارة حسابك وتفضيلات التطبيق</p>
      </motion.div>

      {/* Profile Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
      >
        <Card className="shadow-sm bg-gradient-to-r from-primary to-primary/80 text-primary-foreground border-none">
          <CardContent className="p-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-16 h-16 border-4 border-white/30">
                <AvatarFallback className="bg-white/20 text-white text-xl font-bold">
                  {user?.name.charAt(0)}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <h2 className="text-xl font-bold">{user?.name}</h2>
                <p className="text-sm opacity-90">{user?.email}</p>
                <p className="text-xs opacity-70 mt-1">مسوق ميداني</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Theme Settings */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="space-y-3"
      >
        <h3 className="text-sm font-semibold text-muted-foreground">المظهر</h3>
        
        <Card className="shadow-sm">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Palette className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-sm">الوضع الليلي/النهاري</p>
                  <p className="text-xs text-muted-foreground">تبديل بين الوضع الفاتح والداكن</p>
                </div>
              </div>
              <ThemeToggle />
            </div>

            <Separator className="my-4" />

            <div>
              <p className="font-semibold text-sm mb-3">اختر الثيم</p>
              <ThemePalette />
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Settings Sections */}
      {settingsSections.map((section, sectionIndex) => (
        <motion.div
          key={section.title}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 + sectionIndex * 0.1 }}
          className="space-y-3"
        >
          <h3 className="text-sm font-semibold text-muted-foreground">{section.title}</h3>
          <Card className="shadow-sm divide-y divide-border/50">
            {section.items.map((item, itemIndex) => (
              <motion.button
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + sectionIndex * 0.1 + itemIndex * 0.05 }}
                className="w-full p-4 flex items-center gap-3 hover:bg-muted/50 transition-colors active:scale-[0.98]"
                onClick={() => !item.hasSwitch && console.log(`Navigate to ${item.label}`)}
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1 text-right">
                  <p className="font-semibold text-sm">{item.label}</p>
                  {item.value && (
                    <p className="text-xs text-muted-foreground">{item.value}</p>
                  )}
                </div>
                {item.hasSwitch && (
                  <Switch defaultChecked={item.defaultChecked} />
                )}
                {item.hasArrow && (
                  <ChevronLeft className="w-5 h-5 text-muted-foreground" />
                )}
              </motion.button>
            ))}
          </Card>
        </motion.div>
      ))}

      {/* Logout Button */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
      >
        <Button
          onClick={handleLogout}
          variant="destructive"
          className="w-full h-12 shadow-sm"
        >
          <LogOut className="w-5 h-5 ml-2" />
          تسجيل الخروج
        </Button>
      </motion.div>

      {/* App Version */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.7 }}
        className="text-center text-xs text-muted-foreground pt-4"
      >
        <p>تطبيق المسوق الميداني</p>
        <p className="mt-1">الإصدار 2.5.0</p>
        <p className="mt-1">© 2024 Taqnia Distribution</p>
      </motion.div>
    </div>
  );
};

import { useTranslation } from "react-i18next";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { User, Shield, Bell, Globe, Palette } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";

export default function Settings() {
  const { t, i18n } = useTranslation();
  const { theme, setTheme } = useTheme();

  return (
    <div className="p-4 md:p-8 max-w-4xl mx-auto bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="mb-6 md:mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-2">{t("settings.title")}</h1>
        <p className="text-slate-500 text-sm md:text-base">
          Manage your account settings and preferences
        </p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="w-full justify-start overflow-x-auto sm:grid sm:grid-cols-3 sm:overflow-visible h-auto p-1 bg-slate-200/50 gap-2 no-scrollbar">
          <TabsTrigger value="profile" className="flex items-center gap-2 flex-1 min-w-[120px]">
            <User className="h-4 w-4" />
            {t("settings.profile")}
          </TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-2 flex-1 min-w-[120px]">
            <Shield className="h-4 w-4" />
            {t("settings.security")}
          </TabsTrigger>
          <TabsTrigger value="notifications" className="flex items-center gap-2 flex-1 min-w-[120px]">
            <Bell className="h-4 w-4" />
            {t("settings.notifications")}
          </TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile" className="space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>{t("settings.profile")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <div className="h-20 w-20 rounded-full bg-gradient-to-br from-slate-700 to-slate-900 flex items-center justify-center text-white text-2xl font-bold shadow-md">
                  U
                </div>
                <Button variant="outline" className="w-full sm:w-auto">Change Avatar</Button>
              </div>
              <div className="grid gap-4 max-w-md">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input defaultValue="User Name" />
                </div>
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input type="email" defaultValue="user@example.com" />
                </div>
                <div className="space-y-2">
                  <Label>Organization</Label>
                  <Input defaultValue="My Organization" />
                </div>
              </div>
              <Button className="bg-slate-900 hover:bg-slate-800 text-white w-full sm:w-auto">
                Save Changes
              </Button>
            </CardContent>
          </Card>

          {/* Appearance */}
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Palette className="h-5 w-5" />
                Appearance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between max-w-md">
                <div>
                  <Label className="text-base">Dark Mode</Label>
                  <p className="text-sm text-slate-500">
                    Toggle dark/light theme
                  </p>
                </div>
                <Switch
                  checked={theme === "dark"}
                  onCheckedChange={(checked) =>
                    setTheme(checked ? "dark" : "light")
                  }
                />
              </div>
              <div className="flex items-center justify-between max-w-md">
                <div className="flex items-center gap-2">
                  <Globe className="h-4 w-4 text-slate-500" />
                  <div>
                    <Label className="text-base">{t("common.language")}</Label>
                    <p className="text-sm text-slate-500">
                      {i18n.language === "ru" ? "Русский" : "English"}
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    i18n.changeLanguage(i18n.language === "ru" ? "en" : "ru")
                  }
                >
                  {i18n.language === "ru" ? "EN" : "RU"}
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security" className="space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>{t("settings.security")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 max-w-md">
                <div className="space-y-2">
                  <Label>Current Password</Label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <Label>New Password</Label>
                  <Input type="password" />
                </div>
                <div className="space-y-2">
                  <Label>Confirm Password</Label>
                  <Input type="password" />
                </div>
              </div>
              <Button className="bg-slate-900 hover:bg-slate-800 text-white w-full sm:w-auto">
                Update Password
              </Button>
            </CardContent>
          </Card>

          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>Two-Factor Authentication</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center justify-between max-w-md">
                <div>
                  <p className="font-medium">Enable 2FA</p>
                  <p className="text-sm text-slate-500">
                    Add an extra layer of security
                  </p>
                </div>
                <Switch />
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications Tab */}
        <TabsContent value="notifications" className="space-y-6">
          <Card className="border-slate-200 shadow-sm">
            <CardHeader>
              <CardTitle>{t("settings.notifications")}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { label: "Email Notifications", desc: "Receive email updates" },
                { label: "Usage Alerts", desc: "Alert when balance is low" },
                { label: "API Errors", desc: "Notify on API failures" },
                { label: "Newsletter", desc: "Product updates and news" },
              ].map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between max-w-md"
                >
                  <div>
                    <p className="font-medium">{item.label}</p>
                    <p className="text-sm text-slate-500">{item.desc}</p>
                  </div>
                  <Switch defaultChecked={index < 3} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}

import { useState, useEffect } from "react";
import { Copy, Check, Save, Monitor, Smartphone, Eye, Code2, Palette, Move, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import type { WidgetPosition, WidgetSettings } from "@/types/hotel";



import { useTranslation } from "react-i18next";

export default function Widget() {
    const { toast } = useToast();
    const { t } = useTranslation();
    const [settings, setSettings] = useState<WidgetSettings | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [copied, setCopied] = useState(false);
    const [activeTab, setActiveTab] = useState("preview");

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            const data = await api.getWidgetSettings();
            setSettings(data);
        } catch (error) {
            console.error(error);
            toast({
                title: t('common.error'),
                description: t('widget.notifications.loadError'),
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleCopyCode = async () => {
        if (!settings) return;
        await navigator.clipboard.writeText(settings.scriptCode);
        setCopied(true);
        toast({
            title: t('widget.notifications.copied'),
            description: t('widget.notifications.copiedDesc'),
        });
        setTimeout(() => setCopied(false), 2000);
    };

    const handleSave = async () => {
        if (!settings) return;
        setIsSaving(true);
        try {
            const updated = await api.updateWidgetSettings(settings);
            setSettings(updated);
            toast({
                title: t('widget.notifications.saved'),
                description: t('widget.notifications.savedDescription'),
            });
        } catch (error) {
            console.error(error);
            toast({
                title: t('common.error'),
                description: t('widget.notifications.saveError'),
                variant: "destructive",
            });
        } finally {
            setIsSaving(false);
        }
    };

    const getPositionStyle = (position: WidgetPosition, offsetX: number, offsetY: number) => {
        const styles: React.CSSProperties = {};
        if (position.includes("bottom")) styles.bottom = offsetY;
        if (position.includes("top")) styles.top = offsetY;
        if (position.includes("right")) styles.right = offsetX;
        if (position.includes("left")) styles.left = offsetX;
        return styles;
    };

    if (isLoading) {
        return <div className="flex h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-slate-400" /></div>;
    }

    if (!settings) return <div>{t('widget.notifications.loadErrorGeneric')}</div>;

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">{t('widget.title')}</h1>
                    <p className="text-slate-500 mt-1">{t('widget.description')}</p>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline" className="gap-2 border-[#8b7355] text-[#8b7355] hover:bg-[#8b7355] hover:text-white" onClick={handleCopyCode}>
                        {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                        {copied ? t('widget.copied') : t('widget.copyCode')}
                    </Button>
                    <Button onClick={handleSave} disabled={isSaving} className="gap-2 bg-[#8b7355] hover:bg-[#1e2a3b] text-white">
                        {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                        {t('common.save')}
                    </Button>
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
                {/* Left Column - Settings */}
                <div className="space-y-6">
                    {/* Widget Status */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <h3 className="font-semibold text-slate-700">{t('widget.status.title')}</h3>
                        </div>
                        <div className="p-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-medium text-slate-800">{t('widget.status.active')}</p>
                                    <p className="text-sm text-slate-500">{t('widget.status.activeDescription')}</p>
                                </div>
                                <Switch
                                    checked={settings.isActive}
                                    onCheckedChange={(checked) => setSettings((s) => (s ? { ...s, isActive: checked } : null))}
                                    className="data-[state=checked]:bg-[#8b7355]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Code */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <div className="flex items-center gap-2">
                                <Code2 className="h-5 w-5 text-[#8b7355]" />
                                <h3 className="font-semibold text-slate-700">{t('widget.code.title')}</h3>
                            </div>
                            <p className="text-sm text-slate-600 mt-1">
                                {t('widget.code.instruction')}
                            </p>
                        </div>
                        <div className="p-6">
                            <div className="relative">
                                <pre className="p-4 bg-slate-900 text-slate-100 rounded-xl text-sm overflow-x-auto">
                                    <code>{settings.scriptCode}</code>
                                </pre>
                                <Button
                                    variant="secondary"
                                    size="sm"
                                    className="absolute top-2 right-2"
                                    onClick={handleCopyCode}
                                >
                                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                                </Button>
                            </div>
                        </div>
                    </div>

                    {/* Styling */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <div className="flex items-center gap-2">
                                <Palette className="h-5 w-5 text-[#8b7355]" />
                                <h3 className="font-semibold text-slate-700">{t('widget.style.title')}</h3>
                            </div>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <Label className="text-slate-700">{t('widget.style.primaryColor')}</Label>
                                <div className="flex items-center gap-3 mt-2">
                                    <input
                                        type="color"
                                        value={settings.primaryColor}
                                        onChange={(e) => setSettings((s) => (s ? { ...s, primaryColor: e.target.value } : null))}
                                        className="w-12 h-10 rounded-lg border border-slate-200 cursor-pointer"
                                    />
                                    <Input
                                        value={settings.primaryColor}
                                        onChange={(e) => setSettings((s) => (s ? { ...s, primaryColor: e.target.value } : null))}
                                        className="max-w-[120px] font-mono border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                                    />
                                </div>
                            </div>
                            <div>
                                <Label className="text-slate-700">{t('widget.style.welcomeMessage')}</Label>
                                <Input
                                    value={settings.welcomeMessage}
                                    onChange={(e) => setSettings((s) => (s ? { ...s, welcomeMessage: e.target.value } : null))}
                                    className="mt-2 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                                />
                            </div>
                        </div>
                    </div>

                    {/* Position Settings */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <div className="flex items-center gap-2">
                                <Move className="h-5 w-5 text-[#8b7355]" />
                                <h3 className="font-semibold text-slate-700">{t('widget.position.title')}</h3>
                            </div>
                        </div>
                        <div className="p-6">
                            <Tabs defaultValue="desktop" className="space-y-4">
                                <TabsList className="grid grid-cols-2 bg-slate-100">
                                    <TabsTrigger value="desktop" className="gap-2 data-[state=active]:bg-white data-[state=active]:text-[#8b7355]">
                                        <Monitor className="h-4 w-4" />
                                        {t('widget.position.desktop')}
                                    </TabsTrigger>
                                    <TabsTrigger value="mobile" className="gap-2 data-[state=active]:bg-white data-[state=active]:text-[#8b7355]">
                                        <Smartphone className="h-4 w-4" />
                                        {t('widget.position.mobile')}
                                    </TabsTrigger>
                                </TabsList>

                                <TabsContent value="desktop" className="space-y-4">
                                    <div>
                                        <Label className="mb-3 block text-slate-700">{t('widget.position.position')}</Label>
                                        <RadioGroup
                                            value={settings.desktopPosition}
                                            onValueChange={(value) =>
                                                setSettings((s) => (s ? { ...s, desktopPosition: value as WidgetPosition } : null))
                                            }
                                            className="grid grid-cols-2 gap-2"
                                        >
                                            {Object.entries({
                                                "bottom-right": t('widget.position.bottomRight'),
                                                "bottom-left": t('widget.position.bottomLeft'),
                                                "top-right": t('widget.position.topRight'),
                                                "top-left": t('widget.position.topLeft'),
                                            }).map(([value, label]) => (
                                                <div key={value} className="flex items-center space-x-2">
                                                    <RadioGroupItem value={value} id={`desktop-${value}`} className="text-[#8b7355] border-slate-300" />
                                                    <Label htmlFor={`desktop-${value}`} className="font-normal cursor-pointer text-slate-700">
                                                        {label}
                                                    </Label>
                                                </div>
                                            ))}
                                        </RadioGroup>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label className="text-slate-700">{t('widget.position.offsetX', { value: settings.desktopOffsetX })}</Label>
                                            <Slider
                                                value={[settings.desktopOffsetX]}
                                                onValueChange={([value]) => setSettings((s) => (s ? { ...s, desktopOffsetX: value } : null))}
                                                min={0}
                                                max={100}
                                                className="mt-2 [&_.bg-primary]:bg-[#8b7355]"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-slate-700">{t('widget.position.offsetY', { value: settings.desktopOffsetY })}</Label>
                                            <Slider
                                                value={[settings.desktopOffsetY]}
                                                onValueChange={([value]) => setSettings((s) => (s ? { ...s, desktopOffsetY: value } : null))}
                                                min={0}
                                                max={100}
                                                className="mt-2 [&_.bg-primary]:bg-[#8b7355]"
                                            />
                                        </div>
                                    </div>
                                </TabsContent>

                                <TabsContent value="mobile" className="space-y-4">
                                    <div>
                                        <Label className="mb-3 block text-slate-700">{t('widget.position.position')}</Label>
                                        <RadioGroup
                                            value={settings.mobilePosition}
                                            onValueChange={(value) =>
                                                setSettings((s) => (s ? { ...s, mobilePosition: value as WidgetPosition } : null))
                                            }
                                            className="grid grid-cols-2 gap-2"
                                        >
                                            {Object.entries({
                                                "bottom-right": t('widget.position.bottomRight'),
                                                "bottom-left": t('widget.position.bottomLeft'),
                                                "top-right": t('widget.position.topRight'),
                                                "top-left": t('widget.position.topLeft'),
                                            }).map(([value, label]) => (
                                                <div key={value} className="flex items-center space-x-2">
                                                    <RadioGroupItem value={value} id={`mobile-${value}`} className="text-[#8b7355] border-slate-300" />
                                                    <Label htmlFor={`mobile-${value}`} className="font-normal cursor-pointer text-slate-700">
                                                        {label}
                                                    </Label>
                                                </div>
                                            ))}
                                        </RadioGroup>
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <Label className="text-slate-700">{t('widget.position.offsetX', { value: settings.mobileOffsetX })}</Label>
                                            <Slider
                                                value={[settings.mobileOffsetX]}
                                                onValueChange={([value]) => setSettings((s) => (s ? { ...s, mobileOffsetX: value } : null))}
                                                min={0}
                                                max={50}
                                                className="mt-2 [&_.bg-primary]:bg-[#8b7355]"
                                            />
                                        </div>
                                        <div>
                                            <Label className="text-slate-700">{t('widget.position.offsetY', { value: settings.mobileOffsetY })}</Label>
                                            <Slider
                                                value={[settings.mobileOffsetY]}
                                                onValueChange={([value]) => setSettings((s) => (s ? { ...s, mobileOffsetY: value } : null))}
                                                min={0}
                                                max={50}
                                                className="mt-2 [&_.bg-primary]:bg-[#8b7355]"
                                            />
                                        </div>
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </div>
                    </div>
                </div>

                {/* Right Column - Preview */}
                <div className="space-y-6">
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden sticky top-6">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <div className="flex items-center gap-2">
                                <Eye className="h-5 w-5 text-[#8b7355]" />
                                <h3 className="font-semibold text-slate-700">{t('widget.preview.title')}</h3>
                            </div>
                        </div>
                        <div className="p-6">
                            <Tabs value={activeTab} onValueChange={setActiveTab}>
                                <TabsList className="grid grid-cols-2 mb-4 bg-slate-100">
                                    <TabsTrigger value="preview" className="data-[state=active]:bg-white data-[state=active]:text-[#8b7355]">{t('widget.preview.widget')}</TabsTrigger>
                                    <TabsTrigger value="chat" className="data-[state=active]:bg-white data-[state=active]:text-[#8b7355]">{t('widget.preview.openChat')}</TabsTrigger>
                                </TabsList>

                                <TabsContent value="preview">
                                    <div className="relative bg-slate-100 rounded-xl h-[500px] overflow-hidden">
                                        {/* Fake website content */}
                                        <div className="p-6 space-y-4">
                                            <div className="h-4 w-32 bg-slate-300 rounded" />
                                            <div className="h-3 w-full bg-slate-200 rounded" />
                                            <div className="h-3 w-4/5 bg-slate-200 rounded" />
                                            <div className="h-3 w-3/4 bg-slate-200 rounded" />
                                            <div className="mt-8 h-40 bg-slate-200 rounded-xl" />
                                        </div>

                                        {/* Widget Button */}
                                        <div
                                            className="absolute"
                                            style={getPositionStyle(
                                                settings.desktopPosition,
                                                settings.desktopOffsetX,
                                                settings.desktopOffsetY
                                            )}
                                        >
                                            <button
                                                className="w-14 h-14 rounded-full shadow-lg flex items-center justify-center text-white transition-transform hover:scale-110"
                                                style={{ backgroundColor: settings.primaryColor }}
                                            >
                                                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                                                </svg>
                                            </button>
                                        </div>
                                    </div>
                                </TabsContent>

                                <TabsContent value="chat">
                                    <div className="relative bg-slate-100 rounded-xl h-[500px] overflow-hidden">
                                        {/* Chat Window */}
                                        <div
                                            className="absolute w-[320px] bg-white rounded-2xl shadow-2xl overflow-hidden"
                                            style={{
                                                ...getPositionStyle(
                                                    settings.desktopPosition,
                                                    settings.desktopOffsetX,
                                                    settings.desktopOffsetY
                                                ),
                                                maxHeight: "400px",
                                            }}
                                        >
                                            {/* Chat Header */}
                                            <div
                                                className="p-4 text-white"
                                                style={{ backgroundColor: settings.primaryColor }}
                                            >
                                                <div className="flex items-center gap-3">
                                                    <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
                                                        <span className="text-lg">🏨</span>
                                                    </div>
                                                    <div>
                                                        <p className="font-semibold">{t('widget.preview.hotelName')}</p>
                                                        <p className="text-sm opacity-80">{t('widget.preview.online')}</p>
                                                    </div>
                                                </div>
                                            </div>

                                            {/* Chat Messages */}
                                            <div className="p-4 space-y-3 h-[250px] overflow-y-auto bg-slate-50">
                                                <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm max-w-[80%]">
                                                    <p className="text-sm text-slate-800">{settings.welcomeMessage}</p>
                                                    <p className="text-xs text-slate-400 mt-1">10:00</p>
                                                </div>
                                            </div>

                                            {/* Chat Input */}
                                            <div className="p-3 border-t border-slate-100 bg-white">
                                                <div className="flex gap-2">
                                                    <input
                                                        type="text"
                                                        placeholder={t('widget.preview.inputPlaceholder')}
                                                        className="flex-1 px-4 py-2 bg-slate-100 rounded-full text-sm outline-none"
                                                        readOnly
                                                    />
                                                    <button
                                                        className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                                                        style={{ backgroundColor: settings.primaryColor }}
                                                    >
                                                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                                                        </svg>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </TabsContent>
                            </Tabs>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

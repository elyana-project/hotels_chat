import { useState, useEffect } from "react";
import { Save, Brain, MessageSquare, Sparkles, Plus, Trash2, Globe, Loader2, Link as LinkIcon, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Slider } from "@/components/ui/slider";
import { useToast } from "@/hooks/use-toast";
import { api } from "@/lib/api";
import { useTranslation } from "react-i18next";
import type { AISettings } from "@/types/hotel";

export default function AISettingsPage() {
    const { toast } = useToast();
    const { t } = useTranslation();
    const [settings, setSettings] = useState<AISettings | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);
    const [hasChanges, setHasChanges] = useState(false);

    useEffect(() => {
        loadSettings();
    }, []);

    const loadSettings = async () => {
        try {
            const data = await api.getAISettings();
            setSettings(data);
        } catch (error) {
            console.error(error);
            toast({
                title: t('common.error'),
                description: t('aiSettings.notifications.loadError'),
                variant: "destructive",
            });
        } finally {
            setIsLoading(false);
        }
    };

    const handleSave = async () => {
        if (!settings) return;
        setIsSaving(true);
        try {
            const updated = await api.updateAISettings(settings);
            setSettings(updated);
            setHasChanges(false);
            toast({
                title: t('aiSettings.notifications.saved'),
                description: t('aiSettings.notifications.savedDescription'),
            });
        } catch (error) {
            console.error(error);
            toast({
                title: t('common.error'),
                description: t('aiSettings.notifications.saveError'),
                variant: "destructive",
            });
        } finally {
            setIsSaving(false);
        }
    };

    const updateSetting = <K extends keyof AISettings>(key: K, value: AISettings[K]) => {
        setSettings((prev) => (prev ? { ...prev, [key]: value } : null));
        setHasChanges(true);
    };

    const addExampleDialogue = () => {
        if (!settings) return;
        const newDialogue = {
            id: `ex-${Date.now()}`,
            question: "",
            answer: "",
        };
        // Ensure exampleDialogues is treated as an array (Prisma might return it as JSON object if not typed strictly)
        const currentDialogues = Array.isArray(settings.exampleDialogues) ? settings.exampleDialogues : [];
        updateSetting("exampleDialogues", [...currentDialogues, newDialogue]);
    };

    const removeExampleDialogue = (id: string) => {
        if (!settings) return;
        const currentDialogues = Array.isArray(settings.exampleDialogues) ? settings.exampleDialogues : [];
        updateSetting(
            "exampleDialogues",
            currentDialogues.filter((d) => d.id !== id)
        );
    };

    const updateExampleDialogue = (id: string, field: "question" | "answer", value: string) => {
        if (!settings) return;
        const currentDialogues = Array.isArray(settings.exampleDialogues) ? settings.exampleDialogues : [];
        updateSetting(
            "exampleDialogues",
            currentDialogues.map((d) => (d.id === id ? { ...d, [field]: value } : d))
        );
    };

    const addScenario = () => {
        if (!settings) return;
        const newScenario = {
            id: `sc-${Date.now()}`,
            name: t('aiSettings.scenarios.newScenarioName'),
            keywords: [],
            prompt: "",
            isActive: true,
        };
        const currentScenarios = Array.isArray(settings.scenarios) ? settings.scenarios : [];
        updateSetting("scenarios", [...currentScenarios, newScenario]);
    };

    const removeScenario = (id: string) => {
        if (!settings) return;
        const currentScenarios = Array.isArray(settings.scenarios) ? settings.scenarios : [];
        updateSetting(
            "scenarios",
            currentScenarios.filter((s) => s.id !== id)
        );
    };

    const updateScenario = (id: string, field: string, value: any) => {
        if (!settings) return;
        const currentScenarios = Array.isArray(settings.scenarios) ? settings.scenarios : [];
        updateSetting(
            "scenarios",
            currentScenarios.map((s) => (s.id === id ? { ...s, [field]: value } : s))
        );
    };

    if (isLoading) {
        return <div className="flex h-screen items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-slate-400" /></div>;
    }

    if (!settings) return <div>{t('aiSettings.notifications.loadErrorGeneric')}</div>;

    // Helper to standardise access
    const dialogues = Array.isArray(settings.exampleDialogues) ? settings.exampleDialogues : [];
    const scenarios = Array.isArray(settings.scenarios) ? settings.scenarios : [];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <h1 className="text-xl font-semibold text-slate-800">{t('aiSettings.title')}</h1>
                <Button
                    onClick={handleSave}
                    disabled={!hasChanges || isSaving}
                    className="gap-2 bg-[#8b7355] hover:bg-[#1e2a3b] text-white"
                >
                    {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                    {t('common.save')}
                </Button>
            </div>

            <Tabs defaultValue="prompts" className="space-y-6">
                <TabsList className="bg-slate-100 p-1">
                    <TabsTrigger value="prompts" className="data-[state=active]:bg-white gap-2">
                        <Brain className="h-4 w-4" />
                        {t('aiSettings.tabs.prompts')}
                    </TabsTrigger>
                    <TabsTrigger value="examples" className="data-[state=active]:bg-white gap-2">
                        <MessageSquare className="h-4 w-4" />
                        {t('aiSettings.tabs.examples')}
                    </TabsTrigger>
                    <TabsTrigger value="scenarios" className="data-[state=active]:bg-white gap-2">
                        <Layers className="h-4 w-4" />
                        {t('aiSettings.tabs.scenarios')}
                    </TabsTrigger>
                    <TabsTrigger value="settings" className="data-[state=active]:bg-white gap-2">
                        <Sparkles className="h-4 w-4" />
                        {t('aiSettings.tabs.settings')}
                    </TabsTrigger>
                </TabsList>

                {/* Prompts Tab */}
                <TabsContent value="prompts" className="space-y-6">
                    {/* Global Prompt (Admin Only) */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <div className="flex items-center gap-2">
                                <h3 className="font-semibold text-slate-700">{t('aiSettings.prompts.global.title')}</h3>
                                <Badge className="bg-amber-100 text-amber-700 border-0">{t('aiSettings.prompts.global.adminBadge')}</Badge>
                            </div>
                            <p className="text-sm text-slate-500 mt-1">
                                {t('aiSettings.prompts.global.description')}
                            </p>
                        </div>
                        <div className="p-6">
                            <Textarea
                                value={settings.globalPrompt}
                                onChange={(e) => updateSetting("globalPrompt", e.target.value)}
                                className="min-h-[200px] font-mono text-sm bg-slate-50"
                                placeholder={t('aiSettings.prompts.global.placeholder')}
                            />
                            <p className="text-xs text-slate-400 mt-2">
                                {t('aiSettings.prompts.global.note')}
                            </p>
                        </div>
                    </div>

                    {/* Hotel-specific Prompt */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <h3 className="font-semibold text-slate-700">{t('aiSettings.prompts.hotel.title')}</h3>
                            <p className="text-sm text-slate-500 mt-1">
                                {t('aiSettings.prompts.hotel.description')}
                            </p>
                        </div>
                        <div className="p-6 space-y-4">
                            <div>
                                <Label className="text-slate-600">{t('aiSettings.prompts.hotel.roleDescription')}</Label>
                                <Textarea
                                    value={settings.hotelPrompt}
                                    onChange={(e) => updateSetting("hotelPrompt", e.target.value)}
                                    className="min-h-[150px] mt-2 bg-slate-50"
                                    placeholder={t('aiSettings.prompts.hotel.placeholder')}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Greeting */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <h3 className="font-semibold text-slate-700">{t('aiSettings.prompts.greeting.title')}</h3>
                            <p className="text-sm text-slate-500 mt-1">
                                {t('aiSettings.prompts.greeting.description')}
                            </p>
                        </div>
                        <div className="p-6">
                            <Textarea
                                value={settings.greeting}
                                onChange={(e) => updateSetting("greeting", e.target.value)}
                                className="min-h-[100px] bg-slate-50"
                                placeholder={t('aiSettings.prompts.greeting.placeholder')}
                            />
                            <div className="mt-4 p-4 bg-slate-50 rounded-xl">
                                <p className="text-xs text-slate-500 mb-2">{t('aiSettings.prompts.greeting.preview')}</p>
                                <div className="bg-emerald-500 text-white rounded-2xl rounded-tl-sm px-4 py-3 max-w-[80%]">
                                    <p className="text-sm">{settings.greeting}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </TabsContent>

                {/* Examples Tab */}
                <TabsContent value="examples" className="space-y-6">
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold text-slate-700">{t('aiSettings.examples.title')}</h3>
                                <p className="text-sm text-slate-500 mt-1">
                                    {t('aiSettings.examples.description')}
                                </p>
                            </div>
                            <Button onClick={addExampleDialogue} className="gap-2 bg-[#8b7355] hover:bg-[#1e2a3b] text-white">
                                <Plus className="h-4 w-4" />
                                {t('aiSettings.examples.add')}
                            </Button>
                        </div>
                        <div className="p-6 space-y-6">
                            {dialogues.map((dialogue, index) => (
                                <div key={dialogue.id} className="relative p-4 border border-slate-200 rounded-xl space-y-4 bg-slate-50">
                                    <div className="absolute -top-3 left-4 bg-slate-50 px-2 text-sm font-medium text-slate-500">
                                        {t('aiSettings.examples.exampleNumber', { index: index + 1 })}
                                    </div>
                                    <div>
                                        <Label className="text-slate-500">{t('aiSettings.examples.question')}</Label>
                                        <Input
                                            value={dialogue.question}
                                            onChange={(e) => updateExampleDialogue(dialogue.id, "question", e.target.value)}
                                            placeholder={t('aiSettings.examples.questionPlaceholder')}
                                            className="mt-2 bg-white"
                                        />
                                    </div>
                                    <div>
                                        <Label className="text-slate-500">{t('aiSettings.examples.answer')}</Label>
                                        <Textarea
                                            value={dialogue.answer}
                                            onChange={(e) => updateExampleDialogue(dialogue.id, "answer", e.target.value)}
                                            placeholder={t('aiSettings.examples.answerPlaceholder')}
                                            className="mt-2 min-h-[100px] bg-white"
                                        />
                                    </div>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className="text-red-500 hover:text-red-600 hover:bg-red-50"
                                        onClick={() => removeExampleDialogue(dialogue.id)}
                                    >
                                        <Trash2 className="h-4 w-4 mr-2" />
                                        {t('common.delete')}
                                    </Button>
                                </div>
                            ))}

                            {dialogues.length === 0 && (
                                <div className="text-center py-8 text-slate-500">
                                    <MessageSquare className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                                    <p>{t('aiSettings.examples.empty')}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </TabsContent>

                {/* Scenarios Tab */}
                <TabsContent value="scenarios" className="space-y-6">
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200 flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold text-slate-700">{t('aiSettings.scenarios.title')}</h3>
                                <p className="text-sm text-slate-500 mt-1">
                                    {t('aiSettings.scenarios.description')}
                                </p>
                            </div>
                            <Button onClick={addScenario} className="gap-2 bg-[#8b7355] hover:bg-[#1e2a3b] text-white">
                                <Plus className="h-4 w-4" />
                                {t('aiSettings.scenarios.add')}
                            </Button>
                        </div>
                        <div className="p-6 space-y-6">
                            {scenarios.map((scenario, index) => (
                                <div key={scenario.id} className="p-4 border border-slate-200 rounded-xl space-y-4 bg-slate-50 relative">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-3">
                                            <div className="bg-white px-2 py-1 rounded border border-slate-200 text-xs font-semibold text-slate-500">
                                                #{index + 1}
                                            </div>
                                            <Input
                                                value={scenario.name}
                                                onChange={(e) => updateScenario(scenario.id, "name", e.target.value)}
                                                className="w-[200px] bg-white h-8 font-medium"
                                                placeholder={t('aiSettings.scenarios.namePlaceholder')}
                                            />
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Label className="text-sm text-slate-600 mr-2">{t('aiSettings.scenarios.active')}</Label>
                                            <Switch
                                                checked={scenario.isActive}
                                                onCheckedChange={(checked) => updateScenario(scenario.id, "isActive", checked)}
                                                className="data-[state=checked]:bg-[#8b7355]"
                                            />
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                className="text-slate-400 hover:text-red-500 ml-2"
                                                onClick={() => removeScenario(scenario.id)}
                                            >
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <Label className="text-slate-600 text-sm">{t('aiSettings.scenarios.keywords')}</Label>
                                            <div className="bg-white border border-slate-200 rounded-md p-2 mt-1 min-h-[42px] flex flex-wrap gap-2">
                                                {scenario.keywords.map((keyword, kIndex) => (
                                                    <Badge key={kIndex} variant="secondary" className="bg-slate-100 gap-1">
                                                        {keyword}
                                                        <button
                                                            onClick={() => {
                                                                const newKeywords = scenario.keywords.filter((_, i) => i !== kIndex);
                                                                updateScenario(scenario.id, "keywords", newKeywords);
                                                            }}
                                                            className="hover:text-red-500 ml-1"
                                                        >
                                                            ×
                                                        </button>
                                                    </Badge>
                                                ))}
                                                <Input
                                                    className="border-0 p-0 h-6 w-32 focus-visible:ring-0 text-sm"
                                                    placeholder={t('common.add') + "..."}
                                                    onKeyDown={(e) => {
                                                        if (e.key === "Enter" && e.currentTarget.value.trim()) {
                                                            const val = e.currentTarget.value.trim();
                                                            if (!scenario.keywords.includes(val)) {
                                                                updateScenario(scenario.id, "keywords", [...scenario.keywords, val]);
                                                            }
                                                            e.currentTarget.value = "";
                                                        }
                                                    }}
                                                />
                                            </div>
                                            <p className="text-xs text-slate-400 mt-1">{t('aiSettings.scenarios.enterToAdd')}</p>
                                        </div>
                                        <div>
                                            <Label className="text-slate-600 text-sm">{t('aiSettings.scenarios.prompt')}</Label>
                                            <Textarea
                                                value={scenario.prompt}
                                                onChange={(e) => updateScenario(scenario.id, "prompt", e.target.value)}
                                                className="mt-1 bg-white min-h-[100px]"
                                                placeholder={t('aiSettings.scenarios.promptPlaceholder')}
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}

                            {scenarios.length === 0 && (
                                <div className="text-center py-8 text-slate-500">
                                    <Layers className="h-12 w-12 mx-auto mb-3 text-slate-300" />
                                    <p>{t('aiSettings.scenarios.empty')}</p>
                                </div>
                            )}
                        </div>
                    </div>
                </TabsContent>

                {/* Settings Tab */}
                <TabsContent value="settings" className="space-y-6">
                    {/* Languages */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <div className="flex items-center gap-2">
                                <Globe className="h-5 w-5 text-slate-600" />
                                <h3 className="font-semibold text-slate-700">{t('aiSettings.settings.languages.title')}</h3>
                            </div>
                            <p className="text-sm text-slate-500 mt-1">{t('aiSettings.settings.languages.description')}</p>
                        </div>
                        <div className="p-6">
                            <div className="flex flex-wrap gap-2">
                                {["ru", "en", "de", "fr", "zh"].map((lang) => {
                                    const isActive = settings.supportedLanguages.includes(lang);
                                    const labels: Record<string, string> = {
                                        ru: "Русский",
                                        en: "English",
                                        de: "Deutsch",
                                        fr: "Français",
                                        zh: "中文",
                                    };
                                    return (
                                        <Badge
                                            key={lang}
                                            variant={isActive ? "default" : "outline"}
                                            className={isActive ? "bg-[#8b7355] cursor-pointer hover:bg-[#1e2a3b]" : "cursor-pointer hover:bg-slate-100"}
                                            onClick={() =>
                                                updateSetting(
                                                    "supportedLanguages",
                                                    isActive
                                                        ? settings.supportedLanguages.filter((l) => l !== lang)
                                                        : [...settings.supportedLanguages, lang]
                                                )
                                            }
                                        >
                                            {labels[lang]}
                                        </Badge>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Memory Settings */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <h3 className="font-semibold text-slate-700">{t('aiSettings.settings.memory.title')}</h3>
                            <p className="text-sm text-slate-500 mt-1">{t('aiSettings.settings.memory.description')}</p>
                        </div>
                        <div className="p-6 space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label className="text-slate-700">{t('aiSettings.settings.memory.enable')}</Label>
                                    <p className="text-sm text-slate-500">{t('aiSettings.settings.memory.enableDescription')}</p>
                                </div>
                                <Switch
                                    checked={settings.memoryEnabled}
                                    onCheckedChange={(checked) => updateSetting("memoryEnabled", checked)}
                                    className="data-[state=checked]:bg-[#8b7355]"
                                />
                            </div>
                            {settings.memoryEnabled && (
                                <div>
                                    <Label className="text-slate-700">{t('aiSettings.settings.memory.messageCount', { count: settings.maxDialoguesInMemory })}</Label>
                                    <Slider
                                        value={[settings.maxDialoguesInMemory]}
                                        onValueChange={([value]) => updateSetting("maxDialoguesInMemory", value)}
                                        min={1}
                                        max={50}
                                        step={1}
                                        className="mt-4"
                                    />
                                    <p className="text-xs text-slate-400 mt-2">
                                        {t('aiSettings.settings.memory.note')}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* AI Work Schedule */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <h3 className="font-semibold text-slate-700">{t('aiSettings.settings.schedule.title')}</h3>
                            <p className="text-sm text-slate-500 mt-1">
                                {t('aiSettings.settings.schedule.description')}
                            </p>
                        </div>
                        <div className="p-6 space-y-6">
                            {/* Days of Week */}
                            <div>
                                <Label className="text-slate-700 mb-3 block">{t('aiSettings.settings.schedule.days')}</Label>
                                <div className="flex flex-wrap gap-2">
                                    {[
                                        { key: "mon", label: "Пн" },
                                        { key: "tue", label: "Вт" },
                                        { key: "wed", label: "Ср" },
                                        { key: "thu", label: "Чт" },
                                        { key: "fri", label: "Пт" },
                                        { key: "sat", label: "Сб" },
                                        { key: "sun", label: "Вс" },
                                    ].map((day) => {
                                        const schedule = (settings as any).aiSchedule || { days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"], startTime: "00:00", endTime: "23:59" };
                                        const isActive = schedule.days?.includes(day.key);
                                        return (
                                            <Badge
                                                key={day.key}
                                                variant={isActive ? "default" : "outline"}
                                                className={isActive
                                                    ? "bg-[#8b7355] cursor-pointer hover:bg-[#1e2a3b] px-3 py-1"
                                                    : "cursor-pointer hover:bg-slate-100 px-3 py-1"
                                                }
                                                onClick={() => {
                                                    const currentSchedule = (settings as any).aiSchedule || { days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"], startTime: "00:00", endTime: "23:59" };
                                                    const newDays = isActive
                                                        ? currentSchedule.days.filter((d: string) => d !== day.key)
                                                        : [...(currentSchedule.days || []), day.key];
                                                    updateSetting("aiSchedule" as any, { ...currentSchedule, days: newDays });
                                                }}
                                            >
                                                {day.label}
                                            </Badge>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Time Range */}
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <Label className="text-slate-700">{t('aiSettings.settings.schedule.startTime')}</Label>
                                    <Input
                                        type="time"
                                        value={((settings as any).aiSchedule?.startTime) || "00:00"}
                                        onChange={(e) => {
                                            const currentSchedule = (settings as any).aiSchedule || { days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"], startTime: "00:00", endTime: "23:59" };
                                            updateSetting("aiSchedule" as any, { ...currentSchedule, startTime: e.target.value });
                                        }}
                                        className="mt-2 bg-slate-50"
                                    />
                                </div>
                                <div>
                                    <Label className="text-slate-700">{t('aiSettings.settings.schedule.endTime')}</Label>
                                    <Input
                                        type="time"
                                        value={((settings as any).aiSchedule?.endTime) || "23:59"}
                                        onChange={(e) => {
                                            const currentSchedule = (settings as any).aiSchedule || { days: ["mon", "tue", "wed", "thu", "fri", "sat", "sun"], startTime: "00:00", endTime: "23:59" };
                                            updateSetting("aiSchedule" as any, { ...currentSchedule, endTime: e.target.value });
                                        }}
                                        className="mt-2 bg-slate-50"
                                    />
                                </div>
                            </div>
                            <p className="text-xs text-slate-400">
                                {t('aiSettings.settings.schedule.note')}
                            </p>
                        </div>
                    </div>

                    {/* Response Delay */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <h3 className="font-semibold text-slate-700">{t('aiSettings.settings.delay.title')}</h3>
                            <p className="text-sm text-slate-500 mt-1">
                                {t('aiSettings.settings.delay.description')}
                            </p>
                        </div>
                        <div className="p-6 space-y-4">
                            <div className="flex items-center justify-between">
                                <div>
                                    <Label className="text-slate-700">{t('aiSettings.settings.delay.enable')}</Label>
                                    <p className="text-sm text-slate-500">{t('aiSettings.settings.delay.enableDescription')}</p>
                                </div>
                                <Switch
                                    checked={((settings as any).responseDelayEnabled) ?? true}
                                    onCheckedChange={(checked) => updateSetting("responseDelayEnabled" as any, checked)}
                                    className="data-[state=checked]:bg-[#8b7355]"
                                />
                            </div>
                            {((settings as any).responseDelayEnabled ?? true) && (
                                <div>
                                    <Label className="text-slate-700">
                                        {t('aiSettings.settings.delay.waitTime', { seconds: (settings as any).responseDelaySeconds || 30 })}
                                    </Label>
                                    <Slider
                                        value={[((settings as any).responseDelaySeconds) || 30]}
                                        onValueChange={([value]) => updateSetting("responseDelaySeconds" as any, value)}
                                        min={5}
                                        max={300}
                                        step={5}
                                        className="mt-4"
                                    />
                                    <div className="flex justify-between text-xs text-slate-400 mt-2">
                                        <span>5 {t('aiSettings.settings.delay.waitTime', { seconds: 5 }).split(' ')[2]}</span>
                                        <span>5 min</span>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-2">
                                        {t('aiSettings.settings.delay.note')}
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Booking Trigger */}
                    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                        <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                            <h3 className="font-semibold text-slate-700">{t('aiSettings.settings.booking.title')}</h3>
                            <p className="text-sm text-slate-500 mt-1">
                                {t('aiSettings.settings.booking.description')}
                            </p>
                        </div>
                        <div className="p-6 space-y-6">
                            {/* External Booking URL */}
                            <div>
                                <Label className="text-slate-700">{t('aiSettings.settings.booking.url')}</Label>
                                <div className="relative mt-2">
                                    <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                                    <Input
                                        value={settings.bookingUrl || ""}
                                        onChange={(e) => updateSetting("bookingUrl", e.target.value)}
                                        className="pl-9 bg-slate-50"
                                        placeholder="https://booking.example.com/..."
                                    />
                                </div>
                                <p className="text-xs text-slate-500 mt-1">
                                    {t('aiSettings.settings.booking.urlNote')}
                                </p>
                            </div>

                            <div className="w-full h-px bg-slate-100" />
                            <div>
                                <Label className="text-slate-700">{t('aiSettings.scenarios.keywords')}</Label>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {settings.bookingTriggerKeywords.map((keyword, index) => (
                                        <Badge key={index} variant="secondary" className="gap-1 bg-slate-100">
                                            {keyword}
                                            <button
                                                className="ml-1 hover:text-red-500"
                                                onClick={() =>
                                                    updateSetting(
                                                        "bookingTriggerKeywords",
                                                        settings.bookingTriggerKeywords.filter((_, i) => i !== index)
                                                    )
                                                }
                                            >
                                                ×
                                            </button>
                                        </Badge>
                                    ))}
                                </div>
                                <Input
                                    placeholder={t('common.add') + "..."}
                                    className="mt-2 bg-slate-50"
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" && e.currentTarget.value) {
                                            updateSetting("bookingTriggerKeywords", [
                                                ...settings.bookingTriggerKeywords,
                                                e.currentTarget.value,
                                            ]);
                                            e.currentTarget.value = "";
                                        }
                                    }}
                                />
                            </div>
                            <div>
                                <Label className="text-slate-700">{t('aiSettings.settings.booking.interruptMessage')}</Label>
                                <Textarea
                                    value={settings.bookingInterruptMessage}
                                    onChange={(e) => updateSetting("bookingInterruptMessage", e.target.value)}
                                    className="mt-2 bg-slate-50"
                                    placeholder={t('aiSettings.settings.booking.interruptMessagePlaceholder')}
                                />
                            </div>
                        </div>
                    </div>
                </TabsContent>
            </Tabs>
        </div>
    );
}

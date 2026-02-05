import { useState } from "react";
import { Send, Bot, Users, CheckCircle2, Eye, EyeOff, Copy, Loader2, AlertCircle, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { useToast } from "@/hooks/use-toast";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";

// Telegram icon
const TelegramIcon = ({ className }: { className?: string }) => (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
    </svg>
);

import { useTranslation } from "react-i18next";

export default function TelegramSettings() {
    const { toast } = useToast();
    const { t } = useTranslation();
    const [showToken, setShowToken] = useState(false);
    const [botToken, setBotToken] = useState("7234567890:AAH_abc123xyz789_example_token");
    const [isConnected, setIsConnected] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    // Broadcast state
    const [isBroadcastOpen, setIsBroadcastOpen] = useState(false);
    const [broadcastMessage, setBroadcastMessage] = useState("");
    const [isSendingBroadcast, setIsSendingBroadcast] = useState(false);

    // Mock data
    const subscriberCount = 1247;
    const botUsername = "@barnhaus_bot";
    const lastBroadcast = "02.02.2026, 14:30";

    const handleCopyToken = () => {
        navigator.clipboard.writeText(botToken);
        toast({
            title: t('telegram.notifications.copied'),
            description: t('telegram.notifications.tokenCopied'),
        });
    };

    const handleSaveToken = async () => {
        setIsSaving(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1500));
        setIsSaving(false);
        toast({
            title: t('telegram.notifications.tokenSaved'),
            description: t('telegram.notifications.botConnected'),
        });
        setIsConnected(true);
    };

    const handleSendBroadcast = async () => {
        if (!broadcastMessage.trim()) return;

        setIsSendingBroadcast(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000));
        setIsSendingBroadcast(false);
        setIsBroadcastOpen(false);
        setBroadcastMessage("");
        toast({
            title: t('telegram.notifications.broadcastSent'),
            description: t('telegram.notifications.broadcastSentCount', { count: subscriberCount }),
        });
    };

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#229ED9] flex items-center justify-center">
                        <TelegramIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">{t('telegram.title')}</h1>
                        <p className="text-sm text-slate-600">{t('telegram.description')}</p>
                    </div>
                </div>
                {isConnected && (
                    <Badge className="bg-emerald-100 text-emerald-700 border-0 gap-1">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                        {t('telegram.status.connected')}
                    </Badge>
                )}
            </div>

            {/* Bot Token */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                        <Bot className="h-5 w-5 text-[#8b7355]" />
                        <h3 className="font-semibold text-slate-700">{t('telegram.botToken.title')}</h3>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">
                        {t('telegram.botToken.instruction')}
                    </p>
                </div>
                <div className="p-6 space-y-4">
                    <div className="space-y-2">
                        <Label className="text-slate-700">{t('telegram.botToken.label')}</Label>
                        <div className="flex gap-2">
                            <div className="relative flex-1">
                                <Input
                                    type={showToken ? "text" : "password"}
                                    value={botToken}
                                    onChange={(e) => setBotToken(e.target.value)}
                                    className="pr-20 font-mono text-sm bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                                    placeholder="1234567890:AAH..."
                                />
                                <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-7 w-7"
                                        onClick={() => setShowToken(!showToken)}
                                    >
                                        {showToken ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </Button>
                                    <Button
                                        variant="ghost"
                                        size="icon"
                                        className="h-7 w-7"
                                        onClick={handleCopyToken}
                                    >
                                        <Copy className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                            <Button
                                onClick={handleSaveToken}
                                disabled={isSaving}
                                className="bg-[#8b7355] hover:bg-[#1e2a3b] text-white"
                            >
                                {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : t('common.save')}
                            </Button>
                        </div>
                    </div>

                    {isConnected && (
                        <div className="flex items-center gap-4 p-3 bg-slate-50 rounded-lg border border-slate-200">
                            <TelegramIcon className="h-8 w-8 text-[#229ED9]" />
                            <div className="flex-1">
                                <p className="font-medium text-slate-800">{botUsername}</p>
                                <p className="text-sm text-slate-500">{t('telegram.botToken.statusActive')}</p>
                            </div>
                            <Badge className="bg-emerald-100 text-emerald-700 border-0">{t('widget.preview.online')}</Badge>
                        </div>
                    )}
                </div>
            </div>

            {/* Audience Stats */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                        <Users className="h-5 w-5 text-[#8b7355]" />
                        <h3 className="font-semibold text-slate-700">{t('telegram.audience.title')}</h3>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">
                        {t('telegram.audience.description')}
                    </p>
                </div>
                <div className="p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* Subscribers */}
                        <div className="bg-gradient-to-br from-[#229ED9]/10 to-[#229ED9]/5 rounded-xl p-5 border border-[#229ED9]/20">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-[#229ED9] flex items-center justify-center">
                                    <Users className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-slate-900">{subscriberCount.toLocaleString('ru-RU')}</p>
                                    <p className="text-sm text-slate-600">{t('telegram.audience.subscribers')}</p>
                                </div>
                            </div>
                            <div className="mt-3 flex items-center gap-1.5">
                                <Badge className="bg-emerald-100 text-emerald-700 border-0 text-xs">
                                    {t('telegram.audience.growth', { count: 23 })}
                                </Badge>
                            </div>
                        </div>

                        {/* Active Users */}
                        <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-emerald-500 flex items-center justify-center">
                                    <MessageSquare className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-slate-900">342</p>
                                    <p className="text-sm text-slate-600">{t('telegram.audience.activeMonthly')}</p>
                                </div>
                            </div>
                        </div>

                        {/* Messages Today */}
                        <div className="bg-slate-50 rounded-xl p-5 border border-slate-200">
                            <div className="flex items-center gap-3">
                                <div className="w-12 h-12 rounded-xl bg-violet-500 flex items-center justify-center">
                                    <Send className="h-6 w-6 text-white" />
                                </div>
                                <div>
                                    <p className="text-3xl font-bold text-slate-900">89</p>
                                    <p className="text-sm text-slate-600">{t('telegram.audience.messagesToday')}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Broadcast */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                        <Send className="h-5 w-5 text-[#8b7355]" />
                        <h3 className="font-semibold text-slate-700">{t('telegram.broadcast.title')}</h3>
                    </div>
                    <p className="text-sm text-slate-600 mt-1">
                        {t('telegram.broadcast.description')}
                    </p>
                </div>
                <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between p-4 bg-slate-50 rounded-lg border border-slate-200">
                        <div>
                            <p className="text-sm text-slate-600">{t('telegram.broadcast.lastBroadcast')}</p>
                            <p className="font-medium text-slate-800">{lastBroadcast}</p>
                        </div>
                        <div>
                            <p className="text-sm text-slate-600">{t('telegram.broadcast.recipients')}</p>
                            <p className="font-medium text-slate-800">{subscriberCount.toLocaleString('ru-RU')}</p>
                        </div>
                        <div>
                            <p className="text-sm text-slate-600">{t('telegram.broadcast.delivered')}</p>
                            <p className="font-medium text-emerald-600">98.5%</p>
                        </div>
                    </div>

                    <Button
                        onClick={() => setIsBroadcastOpen(true)}
                        className="w-full gap-2 bg-[#8b7355] hover:bg-[#1e2a3b] text-white"
                    >
                        <Send className="h-4 w-4" />
                        {t('telegram.broadcast.create')}
                    </Button>
                </div>
            </div>

            {/* Broadcast Settings */}
            <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                <div className="bg-[#f5f0e8] px-6 py-4 border-b border-slate-200">
                    <h3 className="font-semibold text-slate-700">{t('telegram.notificationsSettings.title')}</h3>
                    <p className="text-sm text-slate-600 mt-1">
                        {t('telegram.notificationsSettings.description')}
                    </p>
                </div>
                <div className="p-6 space-y-4">
                    {[
                        { label: t('telegram.notificationsSettings.newBookings'), description: t('telegram.notificationsSettings.newBookingsDesc'), enabled: true },
                        { label: t('telegram.notificationsSettings.newMessages'), description: t('telegram.notificationsSettings.newMessagesDesc'), enabled: true },
                        { label: t('telegram.notificationsSettings.cancellations'), description: t('telegram.notificationsSettings.cancellationsDesc'), enabled: false },
                    ].map((item, index) => (
                        <div key={index} className="flex items-center justify-between py-2">
                            <div>
                                <p className="font-medium text-slate-800">{item.label}</p>
                                <p className="text-sm text-slate-500">{item.description}</p>
                            </div>
                            <Switch
                                defaultChecked={item.enabled}
                                className="data-[state=checked]:bg-[#8b7355]"
                            />
                        </div>
                    ))}
                </div>
            </div>

            {/* Broadcast Dialog */}
            <Dialog open={isBroadcastOpen} onOpenChange={setIsBroadcastOpen}>
                <DialogContent className="max-w-lg">
                    <DialogHeader>
                        <DialogTitle className="flex items-center gap-2">
                            <TelegramIcon className="h-5 w-5 text-[#229ED9]" />
                            {t('telegram.broadcastDialog.title')}
                        </DialogTitle>
                        <DialogDescription>
                            {t('telegram.broadcastDialog.description', { count: subscriberCount.toLocaleString('ru-RU') })}
                        </DialogDescription>
                    </DialogHeader>
                    <div className="space-y-4 py-4">
                        <div>
                            <Label className="text-slate-700">{t('telegram.broadcastDialog.messageLabel')}</Label>
                            <Textarea
                                value={broadcastMessage}
                                onChange={(e) => setBroadcastMessage(e.target.value)}
                                placeholder={t('telegram.broadcastDialog.placeholder')}
                                className="mt-2 min-h-[150px] bg-slate-50 border-slate-200 focus:border-[#8b7355] focus:ring-[#8b7355]"
                            />
                            <p className="text-xs text-slate-400 mt-1">
                                {t('telegram.broadcastDialog.markdownNote')}
                            </p>
                        </div>

                        {/* Preview */}
                        {broadcastMessage && (
                            <div className="p-4 bg-slate-50 rounded-lg border border-slate-200">
                                <p className="text-xs text-slate-500 mb-2">{t('telegram.broadcastDialog.preview')}</p>
                                <div className="bg-white rounded-lg p-3 shadow-sm border border-slate-100">
                                    <div className="flex items-center gap-2 mb-2">
                                        <TelegramIcon className="h-4 w-4 text-[#229ED9]" />
                                        <span className="font-medium text-sm text-slate-800">{botUsername}</span>
                                    </div>
                                    <p className="text-sm text-slate-700 whitespace-pre-wrap">{broadcastMessage}</p>
                                </div>
                            </div>
                        )}

                        <div className="flex items-start gap-2 p-3 bg-amber-50 rounded-lg border border-amber-200">
                            <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5" />
                            <p className="text-sm text-amber-700">
                                {t('telegram.broadcastDialog.warning')}
                            </p>
                        </div>
                    </div>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setIsBroadcastOpen(false)} className="border-[#8b7355] text-[#8b7355] hover:bg-[#8b7355] hover:text-white">
                            {t('common.cancel')}
                        </Button>
                        <Button
                            onClick={handleSendBroadcast}
                            disabled={!broadcastMessage.trim() || isSendingBroadcast}
                            className="gap-2 bg-[#8b7355] hover:bg-[#1e2a3b] text-white"
                        >
                            {isSendingBroadcast ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    {t('common.sending')}
                                </>
                            ) : (
                                <>
                                    <Send className="h-4 w-4" />
                                    {t('telegram.broadcastDialog.send')}
                                </>
                            )}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div >
    );
}

import { useState, useRef, useEffect } from "react";
import { Search, Send, Paperclip, Smile, MoreVertical, ArrowLeft, Filter, Bot, MessageCircle, Globe, Star, StarOff, Check, CheckCheck, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { api } from "@/lib/api";
import { Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu";
import { useTranslation } from "react-i18next";

// Icons for channels
const TelegramIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#229ED9">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.74-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z" />
    </svg>
);

const WebsiteChatIcon = () => (
    <Globe className="h-4 w-4 text-slate-500" />
);

const WhatsAppIcon = () => (
    <svg viewBox="0 0 24 24" className="h-4 w-4" fill="#25D366">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
);

interface Message {
    id: string;
    content: string;
    timestamp: string;
    date?: string;
    sender: "user" | "contact" | "system" | "ai";
    senderName?: string;
    aiCredits?: number;
}

interface Dialogue {
    id: string;
    guestName?: string;
    guestPhone?: string;
    guestEmail?: string;
    channel: "telegram" | "website" | "whatsapp";
    status: string;
    messages: Message[];
    updatedAt: string;
    unreadCount?: number;
    hasAI?: boolean;
    isFavorite?: boolean;
    totalAiCredits?: number;
}

type FilterType = "all" | "unread" | "favorites";
type ChannelFilter = "all" | "telegram" | "website" | "whatsapp";
type AIFilter = "all" | "with_ai" | "no_ai";

// Mock data for demo
const mockDialogues: Dialogue[] = [
    {
        id: "1",
        guestName: "Алексей Петров",
        guestPhone: "+7 985 123-45-67",
        channel: "telegram",
        status: "active",
        unreadCount: 2,
        hasAI: true,
        isFavorite: true,
        totalAiCredits: 12,
        updatedAt: new Date().toISOString(),
        messages: [
            { id: "1", content: "Здравствуйте! Хочу забронировать номер на выходные", timestamp: "14:30", sender: "contact", senderName: "Алексей" },
            { id: "2", content: "Добрый день! Какой тип номера вас интересует?", timestamp: "14:31", sender: "ai", senderName: "AI Ассистент", aiCredits: 3 },
            { id: "3", content: "Купол с панорамным видом", timestamp: "14:32", sender: "contact", senderName: "Алексей" },
            { id: "4", content: "Отличный выбор! Номер доступен. Стоимость от 15 000 ₽ за ночь.", timestamp: "14:33", sender: "ai", senderName: "AI Ассистент", aiCredits: 5 },
        ],
    },
    {
        id: "2",
        guestName: "Мария Иванова",
        guestEmail: "maria@mail.ru",
        channel: "website",
        status: "active",
        unreadCount: 0,
        hasAI: false,
        isFavorite: false,
        totalAiCredits: 0,
        updatedAt: new Date(Date.now() - 3600000).toISOString(),
        messages: [
            { id: "1", content: "Добрый день! Есть ли свободные номера?", timestamp: "12:15", sender: "contact" },
            { id: "2", content: "Здравствуйте! Да, есть свободные номера.", timestamp: "12:20", sender: "user", senderName: "Менеджер" },
        ],
    },
    {
        id: "3",
        guestName: "Дмитрий",
        guestPhone: "+7 963 341-70-93",
        channel: "whatsapp",
        status: "active",
        unreadCount: 5,
        hasAI: true,
        isFavorite: false,
        totalAiCredits: 8,
        updatedAt: new Date(Date.now() - 7200000).toISOString(),
        messages: [
            { id: "1", content: "Добрый день! Мы оплачивали Вам счёт за ре...", timestamp: "10:45", sender: "contact" },
        ],
    },
    {
        id: "4",
        guestName: "Хоккей Артема Бор...",
        guestPhone: "+7 921 555-12-34",
        channel: "telegram",
        status: "active",
        unreadCount: 3,
        hasAI: false,
        isFavorite: true,
        totalAiCredits: 0,
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
        messages: [
            { id: "1", content: "У нас не получится", timestamp: "вчера", sender: "contact" },
        ],
    },
];

export default function Dialogues() {
    const { toast } = useToast();
    const [dialogues, setDialogues] = useState<Dialogue[]>(mockDialogues);
    const [selectedDialogueId, setSelectedDialogueId] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [messageInput, setMessageInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [isSending, setIsSending] = useState(false);
    const { t } = useTranslation();

    // Filters
    const [activeFilter, setActiveFilter] = useState<FilterType>("all");
    const [channelFilter, setChannelFilter] = useState<ChannelFilter>("all");
    const [aiFilter, setAIFilter] = useState<AIFilter>("all");
    const [showFilters, setShowFilters] = useState(false);

    // Mobile view state
    const [isMobileView, setIsMobileView] = useState(false);
    const [showChat, setShowChat] = useState(false);

    const messagesEndRef = useRef<HTMLDivElement>(null);

    // Check for mobile view
    useEffect(() => {
        const checkMobile = () => {
            setIsMobileView(window.innerWidth < 768);
        };
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [dialogues, selectedDialogueId]);

    const handleSelectDialogue = (id: string) => {
        setSelectedDialogueId(id);
        if (isMobileView) {
            setShowChat(true);
        }
        // Mark as read
        setDialogues(prev => prev.map(d =>
            d.id === id ? { ...d, unreadCount: 0 } : d
        ));
    };

    const handleBackToList = () => {
        setShowChat(false);
    };

    const toggleFavorite = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setDialogues(prev => prev.map(d =>
            d.id === id ? { ...d, isFavorite: !d.isFavorite } : d
        ));
    };

    const handleSendMessage = async () => {
        if (!selectedDialogueId || !messageInput.trim()) return;

        setIsSending(true);
        const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        const newMessage: Message = {
            id: Date.now().toString(),
            content: messageInput,
            sender: 'user',
            timestamp,
            senderName: t('chat.manager')
        };

        setDialogues(prev => prev.map(d => {
            if (d.id === selectedDialogueId) {
                return {
                    ...d,
                    messages: [...(d.messages || []), newMessage],
                    updatedAt: new Date().toISOString()
                };
            }
            return d;
        }));

        setMessageInput("");
        setIsSending(false);
    };

    // Apply filters
    const filteredDialogues = dialogues.filter(d => {
        // Search filter
        const matchesSearch =
            (d.guestName?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
            (d.guestEmail?.toLowerCase() || "").includes(searchQuery.toLowerCase()) ||
            (d.guestPhone?.toLowerCase() || "").includes(searchQuery.toLowerCase());

        if (!matchesSearch) return false;

        // Tab filter
        if (activeFilter === "unread" && !d.unreadCount) return false;
        if (activeFilter === "favorites" && !d.isFavorite) return false;

        // Channel filter
        if (channelFilter !== "all" && d.channel !== channelFilter) return false;

        // AI filter
        if (aiFilter === "with_ai" && !d.hasAI) return false;
        if (aiFilter === "no_ai" && d.hasAI) return false;

        return true;
    });

    const unreadCount = dialogues.filter(d => d.unreadCount && d.unreadCount > 0).length;
    const selectedDialogue = dialogues.find(d => d.id === selectedDialogueId);

    const getChannelIcon = (channel: string) => {
        switch (channel) {
            case "telegram": return <TelegramIcon />;
            case "whatsapp": return <WhatsAppIcon />;
            case "website": return <WebsiteChatIcon />;
            default: return <MessageCircle className="h-4 w-4 text-slate-400" />;
        }
    };

    const formatTime = (updatedAt: string) => {
        const date = new Date(updatedAt);
        const now = new Date();
        const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

        if (diffDays === 0) {
            return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } else if (diffDays === 1) {
            return t('chat.yesterday');
        } else {
            return date.toLocaleDateString('ru-RU', { day: '2-digit', month: '2-digit', year: '2-digit' });
        }
    };

    if (isLoading) {
        return <div className="flex h-[calc(100vh-120px)] items-center justify-center"><Loader2 className="h-8 w-8 animate-spin text-slate-400" /></div>;
    }

    // Mobile Chat View
    if (isMobileView && showChat && selectedDialogue) {
        return (
            <div className="fixed inset-0 z-50 bg-white flex flex-col">
                {/* Mobile Chat Header */}
                <div className="h-14 px-2 flex items-center gap-2 border-b border-slate-200 bg-[#8b7355]">
                    <Button variant="ghost" size="icon" onClick={handleBackToList} className="text-white hover:bg-white/20">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                    <Avatar className="h-9 w-9">
                        <AvatarFallback className="bg-slate-200 text-slate-600 text-sm">
                            {(selectedDialogue.guestName || "Г").slice(0, 2).toUpperCase()}
                        </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 min-w-0">
                        <h3 className="font-medium text-white text-sm truncate">{selectedDialogue.guestName || t('common.guest')}</h3>
                        <div className="flex items-center gap-1 text-xs text-white/70">
                            {getChannelIcon(selectedDialogue.channel)}
                            <span>{selectedDialogue.guestPhone || selectedDialogue.guestEmail}</span>
                            {selectedDialogue.hasAI && (
                                <Badge className="ml-1 h-4 px-1 text-[10px] bg-violet-500 text-white">
                                    <Bot className="h-2.5 w-2.5 mr-0.5" />AI
                                </Badge>
                            )}
                        </div>
                    </div>
                    <Button variant="ghost" size="icon" className="text-white hover:bg-white/20">
                        <MoreVertical className="h-5 w-5" />
                    </Button>
                </div>

                {/* Messages */}
                <ScrollArea className="flex-1 bg-[#e5ded8]">
                    <div className="p-3 space-y-2">
                        {selectedDialogue.messages?.map((message, index) => {
                            if (message.sender === "system") {
                                return (
                                    <div key={message.id || index} className="flex justify-center">
                                        <span className="px-3 py-1 bg-white/80 rounded-full text-xs text-slate-500">
                                            {message.date || message.timestamp}
                                        </span>
                                    </div>
                                );
                            }

                            const isOutgoing = message.sender === "user";
                            const isAI = message.sender === "ai";

                            return (
                                <div key={message.id || index} className={cn("flex", isOutgoing || isAI ? "justify-end" : "justify-start")}>
                                    <div className={cn(
                                        "max-w-[85%] rounded-lg px-3 py-2 shadow-sm",
                                        isOutgoing ? "bg-[#d9fdd3]" : isAI ? "bg-violet-100" : "bg-white"
                                    )}>
                                        {isAI && (
                                            <div className="flex items-center gap-1 text-xs text-violet-600 mb-1">
                                                <Bot className="h-3 w-3" />
                                                <span>{t('chat.aiAssistant')}</span>
                                                {message.aiCredits && (
                                                    <Badge className="h-4 px-1 text-[10px] bg-violet-200 text-violet-700">
                                                        {message.aiCredits} кр.
                                                    </Badge>
                                                )}
                                            </div>
                                        )}
                                        {message.senderName && !isOutgoing && !isAI && (
                                            <div className="text-xs text-emerald-600 mb-1">{message.senderName}</div>
                                        )}
                                        <p className="text-sm text-slate-800 whitespace-pre-wrap">{message.content}</p>
                                        <div className="flex justify-end items-center gap-1 mt-1">
                                            <span className="text-[11px] text-slate-400">{message.timestamp}</span>
                                            {isOutgoing && <CheckCheck className="h-3.5 w-3.5 text-blue-500" />}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                        <div ref={messagesEndRef} />
                    </div>
                </ScrollArea>

                {/* Message Input */}
                <div className="p-2 bg-slate-100 border-t border-slate-200 flex items-center gap-2">
                    <Button variant="ghost" size="icon" className="flex-shrink-0 text-slate-500">
                        <Smile className="h-6 w-6" />
                    </Button>
                    <Input
                        placeholder={t('chat.typeMessage')}
                        value={messageInput}
                        onChange={(e) => setMessageInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter" && !e.shiftKey) {
                                e.preventDefault();
                                handleSendMessage();
                            }
                        }}
                        className="flex-1 rounded-full bg-white"
                    />
                    <Button variant="ghost" size="icon" className="flex-shrink-0 text-slate-500">
                        <Paperclip className="h-6 w-6" />
                    </Button>
                    <Button
                        size="icon"
                        className="flex-shrink-0 rounded-full bg-[#8b7355] hover:bg-[#1e2a3b]"
                        onClick={handleSendMessage}
                        disabled={isSending || !messageInput.trim()}
                    >
                        {isSending ? <Loader2 className="h-5 w-5 animate-spin" /> : <Send className="h-5 w-5" />}
                    </Button>
                </div>
            </div>
        );
    }

    // Responsive container classes
    const containerClass = isMobileView
        ? "flex flex-col h-[calc(100vh-70px)]"
        : "flex h-[calc(100vh-120px)] bg-white rounded-xl border border-slate-200 overflow-hidden";

    return (
        <div className={containerClass}>
            {/* Contacts Sidebar / Mobile List */}
            <div className={cn(
                "flex flex-col bg-white",
                isMobileView ? "flex-1" : "w-[360px] border-r border-slate-200"
            )}>
                {/* Header */}
                <div className="p-3 border-b border-slate-200">
                    <div className="flex items-center justify-between mb-3">
                        <h2 className="font-bold text-xl text-slate-900">{t('dialogues.title')}</h2>
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="relative">
                                    <Filter className="h-5 w-5 text-slate-500" />
                                    {(channelFilter !== "all" || aiFilter !== "all") && (
                                        <span className="absolute -top-0.5 -right-0.5 h-2 w-2 bg-[#8b7355] rounded-full" />
                                    )}
                                </Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end" className="w-56">
                                <div className="px-2 py-1.5 text-sm font-medium text-slate-700">{t('dialogues.filters.channel')}</div>
                                <DropdownMenuItem onClick={() => setChannelFilter("all")} className={cn(channelFilter === "all" && "bg-slate-100")}>
                                    {t('dialogues.filters.allChannels')}
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setChannelFilter("telegram")} className={cn(channelFilter === "telegram" && "bg-slate-100")}>
                                    <TelegramIcon /> <span className="ml-2">Telegram</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setChannelFilter("website")} className={cn(channelFilter === "website" && "bg-slate-100")}>
                                    <WebsiteChatIcon /> <span className="ml-2">{t('dialogues.filters.websiteChat')}</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setChannelFilter("whatsapp")} className={cn(channelFilter === "whatsapp" && "bg-slate-100")}>
                                    <WhatsAppIcon /> <span className="ml-2">WhatsApp</span>
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <div className="px-2 py-1.5 text-sm font-medium text-slate-700">{t('dialogues.filters.ai')}</div>
                                <DropdownMenuItem onClick={() => setAIFilter("all")} className={cn(aiFilter === "all" && "bg-slate-100")}>
                                    {t('dialogues.filters.allDialogues')}
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setAIFilter("with_ai")} className={cn(aiFilter === "with_ai" && "bg-slate-100")}>
                                    <Bot className="h-4 w-4 text-violet-500" /> <span className="ml-2">{t('dialogues.filters.withAi')}</span>
                                </DropdownMenuItem>
                                <DropdownMenuItem onClick={() => setAIFilter("no_ai")} className={cn(aiFilter === "no_ai" && "bg-slate-100")}>
                                    {t('dialogues.filters.noAi')}
                                </DropdownMenuItem>
                            </DropdownMenuContent>
                        </DropdownMenu>
                    </div>

                    {/* Search */}
                    <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <Input
                            placeholder={t('common.search')}
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="pl-9 bg-slate-100 border-0 rounded-lg"
                        />
                    </div>
                </div>

                {/* Filter Chips - Horizontal Scroll */}
                <div className="overflow-x-auto scrollbar-hide border-b border-slate-100">
                    <div className="flex gap-2 px-3 py-2 min-w-max">
                        {/* Status filters */}
                        <Button
                            variant={activeFilter === "all" ? "default" : "outline"}
                            size="sm"
                            onClick={() => setActiveFilter("all")}
                            className={cn(
                                "rounded-full text-xs h-7 px-3 flex-shrink-0",
                                activeFilter === "all" ? "bg-[#8b7355] text-white hover:bg-[#1e2a3b] border-[#8b7355]" : "bg-white"
                            )}
                        >
                            {t('common.all')}
                        </Button>
                        <Button
                            variant={activeFilter === "unread" ? "default" : "outline"}
                            size="sm"
                            onClick={() => setActiveFilter("unread")}
                            className={cn(
                                "rounded-full text-xs h-7 px-3 flex-shrink-0",
                                activeFilter === "unread" ? "bg-[#8b7355] text-white hover:bg-[#1e2a3b] border-[#8b7355]" : "bg-white"
                            )}
                        >
                            {t('dialogues.chips.unread')} {unreadCount > 0 && unreadCount}
                        </Button>
                        <Button
                            variant={activeFilter === "favorites" ? "default" : "outline"}
                            size="sm"
                            onClick={() => setActiveFilter("favorites")}
                            className={cn(
                                "rounded-full text-xs h-7 px-3 flex-shrink-0",
                                activeFilter === "favorites" ? "bg-[#8b7355] text-white hover:bg-[#1e2a3b] border-[#8b7355]" : "bg-white"
                            )}
                        >
                            {t('dialogues.chips.favorites')}
                        </Button>

                        {/* Separator */}
                        <div className="w-px h-7 bg-slate-200 mx-1 flex-shrink-0" />

                        {/* Channel filters */}
                        <Button
                            variant={channelFilter === "telegram" ? "default" : "outline"}
                            size="sm"
                            onClick={() => setChannelFilter(channelFilter === "telegram" ? "all" : "telegram")}
                            className={cn(
                                "rounded-full text-xs h-7 px-3 flex-shrink-0 gap-1.5",
                                channelFilter === "telegram" ? "bg-[#229ED9] text-white hover:bg-[#1a8ac2] border-[#229ED9]" : "bg-white"
                            )}
                        >
                            <TelegramIcon />
                            {t('dialogues.chips.tg')}
                        </Button>
                        <Button
                            variant={channelFilter === "website" ? "default" : "outline"}
                            size="sm"
                            onClick={() => setChannelFilter(channelFilter === "website" ? "all" : "website")}
                            className={cn(
                                "rounded-full text-xs h-7 px-3 flex-shrink-0 gap-1.5",
                                channelFilter === "website" ? "bg-slate-700 text-white hover:bg-slate-800 border-slate-700" : "bg-white"
                            )}
                        >
                            <Globe className="h-3.5 w-3.5" />
                            {t('dialogues.chips.website')}
                        </Button>

                        {/* Separator */}
                        <div className="w-px h-7 bg-slate-200 mx-1 flex-shrink-0" />

                        {/* AI filters */}
                        <Button
                            variant={aiFilter === "with_ai" ? "default" : "outline"}
                            size="sm"
                            onClick={() => setAIFilter(aiFilter === "with_ai" ? "all" : "with_ai")}
                            className={cn(
                                "rounded-full text-xs h-7 px-3 flex-shrink-0 gap-1.5",
                                aiFilter === "with_ai" ? "bg-violet-500 text-white hover:bg-violet-600 border-violet-500" : "bg-white"
                            )}
                        >
                            <Bot className="h-3.5 w-3.5" />
                            {t('dialogues.chips.withAi')}
                        </Button>
                        <Button
                            variant={aiFilter === "no_ai" ? "default" : "outline"}
                            size="sm"
                            onClick={() => setAIFilter(aiFilter === "no_ai" ? "all" : "no_ai")}
                            className={cn(
                                "rounded-full text-xs h-7 px-3 flex-shrink-0",
                                aiFilter === "no_ai" ? "bg-slate-500 text-white hover:bg-slate-600 border-slate-500" : "bg-white"
                            )}
                        >
                            {t('dialogues.chips.noAi')}
                        </Button>
                    </div>
                </div>

                {/* Contacts List */}
                <ScrollArea className="flex-1">
                    {filteredDialogues.length === 0 ? (
                        <div className="p-4 text-center text-slate-500 text-sm">{t('dialogues.empty')}</div>
                    ) : (
                        filteredDialogues.map((dialogue) => {
                            const lastMessage = dialogue.messages?.[dialogue.messages.length - 1];
                            return (
                                <button
                                    key={dialogue.id}
                                    onClick={() => handleSelectDialogue(dialogue.id)}
                                    className={cn(
                                        "w-full flex items-start gap-3 px-3 py-3 text-left hover:bg-slate-50 transition-colors border-b border-slate-100",
                                        selectedDialogueId === dialogue.id && !isMobileView && "bg-slate-100"
                                    )}
                                >
                                    {/* Avatar with channel badge */}
                                    <div className="relative flex-shrink-0">
                                        <Avatar className="h-12 w-12">
                                            <AvatarFallback className="bg-slate-200 text-slate-600 font-medium">
                                                {(dialogue.guestName || "Г").slice(0, 2).toUpperCase()}
                                            </AvatarFallback>
                                        </Avatar>
                                        <div className="absolute -bottom-0.5 -right-0.5 p-0.5 bg-white rounded-full">
                                            {getChannelIcon(dialogue.channel)}
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between mb-0.5">
                                            <div className="flex items-center gap-1.5 min-w-0">
                                                <span className="font-semibold text-slate-900 truncate">
                                                    {dialogue.guestName || t('common.guest')}
                                                </span>
                                                {dialogue.hasAI && (
                                                    <Bot className="h-3.5 w-3.5 text-violet-500 flex-shrink-0" />
                                                )}
                                            </div>
                                            <div className="flex items-center gap-1.5 flex-shrink-0">
                                                <span className="text-xs text-slate-400">{formatTime(dialogue.updatedAt)}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm text-slate-500 truncate flex-1 pr-2">
                                                {lastMessage?.sender === "user" && <CheckCheck className="inline h-3.5 w-3.5 text-blue-500 mr-1" />}
                                                {lastMessage?.sender === "ai" && <Bot className="inline h-3 w-3 text-violet-400 mr-1" />}
                                                {lastMessage?.content || t('dialogues.noMessages')}
                                            </p>
                                            <div className="flex items-center gap-1.5 flex-shrink-0">
                                                {dialogue.isFavorite && (
                                                    <button onClick={(e) => toggleFavorite(dialogue.id, e)}>
                                                        <Star className="h-4 w-4 text-amber-400 fill-amber-400" />
                                                    </button>
                                                )}
                                                {dialogue.unreadCount && dialogue.unreadCount > 0 && (
                                                    <Badge className="h-5 min-w-5 px-1.5 bg-[#8b7355] text-white text-xs rounded-full">
                                                        {dialogue.unreadCount}
                                                    </Badge>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </button>
                            );
                        })
                    )}
                </ScrollArea>
            </div>

            {/* Chat Area - Desktop Only */}
            {!isMobileView && (
                <div className="flex-1 flex flex-col">
                    {selectedDialogue ? (
                        <>
                            {/* Chat Header */}
                            <div className="h-16 px-4 flex items-center justify-between border-b border-slate-200 bg-white">
                                <div className="flex items-center gap-3">
                                    <Avatar className="h-10 w-10">
                                        <AvatarFallback className="bg-slate-200 text-slate-600">
                                            {(selectedDialogue.guestName || "Г").slice(0, 2).toUpperCase()}
                                        </AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-semibold text-slate-900">{selectedDialogue.guestName || t('common.guest')}</h3>
                                            {selectedDialogue.hasAI && (
                                                <Badge className="text-xs bg-violet-100 text-violet-700 hover:bg-violet-100">
                                                    <Bot className="h-3 w-3 mr-1" />AI • {selectedDialogue.totalAiCredits} кр.
                                                </Badge>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-500">
                                            {getChannelIcon(selectedDialogue.channel)}
                                            <span>{selectedDialogue.guestPhone || selectedDialogue.guestEmail}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-1">
                                    <Button variant="ghost" size="icon" onClick={(e) => toggleFavorite(selectedDialogue.id, e)}>
                                        {selectedDialogue.isFavorite ? (
                                            <Star className="h-5 w-5 text-amber-400 fill-amber-400" />
                                        ) : (
                                            <StarOff className="h-5 w-5 text-slate-400" />
                                        )}
                                    </Button>
                                    <Button variant="ghost" size="icon">
                                        <Search className="h-5 w-5 text-slate-400" />
                                    </Button>
                                    <Button variant="ghost" size="icon">
                                        <MoreVertical className="h-5 w-5 text-slate-400" />
                                    </Button>
                                </div>
                            </div>

                            {/* Messages */}
                            <ScrollArea className="flex-1 p-4 bg-[#e5ded8]">
                                <div className="space-y-3 max-w-3xl mx-auto">
                                    {selectedDialogue.messages?.map((message, index) => {
                                        if (message.sender === "system") {
                                            return (
                                                <div key={message.id || index} className="flex justify-center">
                                                    <span className="px-3 py-1 bg-white/80 rounded-full text-xs text-slate-500">
                                                        {message.date || message.timestamp}
                                                    </span>
                                                </div>
                                            );
                                        }

                                        const isOutgoing = message.sender === "user";
                                        const isAI = message.sender === "ai";

                                        return (
                                            <div key={message.id || index} className={cn("flex", isOutgoing || isAI ? "justify-end" : "justify-start")}>
                                                <div className={cn(
                                                    "max-w-[70%] rounded-lg px-3 py-2 shadow-sm",
                                                    isOutgoing ? "bg-[#d9fdd3]" : isAI ? "bg-violet-100" : "bg-white"
                                                )}>
                                                    {isAI && (
                                                        <div className="flex items-center gap-1 text-xs text-violet-600 mb-1">
                                                            <Bot className="h-3 w-3" />
                                                            <span>{t('chat.aiAssistant')}</span>
                                                            {message.aiCredits && (
                                                                <Badge className="h-4 px-1 text-[10px] bg-violet-200 text-violet-700">
                                                                    {message.aiCredits} кр.
                                                                </Badge>
                                                            )}
                                                        </div>
                                                    )}
                                                    {message.senderName && !isOutgoing && !isAI && (
                                                        <div className="text-xs text-emerald-600 mb-1">{message.senderName}</div>
                                                    )}
                                                    <p className="text-sm text-slate-800 whitespace-pre-wrap">{message.content}</p>
                                                    <div className="flex justify-end items-center gap-1 mt-1">
                                                        <span className="text-[11px] text-slate-400">{message.timestamp}</span>
                                                        {isOutgoing && <CheckCheck className="h-3.5 w-3.5 text-blue-500" />}
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                    <div ref={messagesEndRef} />
                                </div>
                            </ScrollArea>

                            {/* Message Input */}
                            <div className="p-4 bg-slate-50 border-t border-slate-200">
                                <div className="flex items-center gap-2">
                                    <Button variant="ghost" size="icon" className="flex-shrink-0">
                                        <Smile className="h-5 w-5 text-slate-400" />
                                    </Button>
                                    <Button variant="ghost" size="icon" className="flex-shrink-0">
                                        <Paperclip className="h-5 w-5 text-slate-400" />
                                    </Button>
                                    <Input
                                        placeholder={t('chat.typeMessage')}
                                        value={messageInput}
                                        onChange={(e) => setMessageInput(e.target.value)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" && !e.shiftKey) {
                                                e.preventDefault();
                                                handleSendMessage();
                                            }
                                        }}
                                        className="flex-1"
                                    />
                                    <Button
                                        size="icon"
                                        className="flex-shrink-0 bg-[#8b7355] hover:bg-[#1e2a3b]"
                                        onClick={handleSendMessage}
                                        disabled={isSending || !messageInput.trim()}
                                    >
                                        {isSending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                                    </Button>
                                </div>
                            </div>
                        </>
                    ) : (
                        <div className="flex-1 flex items-center justify-center bg-slate-50">
                            <div className="text-center text-slate-400">
                                <MessageCircle className="h-16 w-16 mx-auto mb-4 opacity-50" />
                                <p>{t('dialogues.selectDialogue')}</p>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

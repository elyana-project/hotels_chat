import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { ChevronDown, ChevronRight, LogOut, Star, Globe, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { mockUser, mockHotel } from "@/data/mockHotelData";
import { useTranslation } from "react-i18next";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface HotelMobileSidebarProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
}

interface MenuItem {
    key: string;
    label: string;
    path?: string;
    children?: MenuItem[];
}

// Moved menuItems creation into component or a hook to use translations

export function HotelMobileSidebar({ open, onOpenChange }: HotelMobileSidebarProps) {
    const location = useLocation();
    const [expandedItems, setExpandedItems] = useState<string[]>(["hotel"]);
    const { i18n, t } = useTranslation();

    const menuItems: MenuItem[] = [
        {
            key: "hotel",
            label: t('menu.hotel'),
            children: [
                { key: "rooms", label: t('menu.rooms'), path: "/hotel/rooms" },
                { key: "info", label: t('menu.hotelInfo'), path: "/hotel/info" },
            ],
        },
        { key: "dialogues", label: t('menu.dialogues'), path: "/dialogues" },
        { key: "ai-settings", label: t('menu.aiSettings'), path: "/ai-settings" },
        { key: "widget", label: t('menu.widget'), path: "/widget" },
        { key: "telegram", label: t('menu.telegram'), path: "/telegram" },
    ];

    const changeLanguage = (lng: string) => {
        i18n.changeLanguage(lng);
        localStorage.setItem('language', lng);
    };

    const toggleExpand = (key: string) => {
        setExpandedItems((prev) =>
            prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]
        );
    };

    const isActive = (path?: string) => {
        if (!path) return false;
        return location.pathname === path || location.pathname.startsWith(path + "/");
    };

    const isParentActive = (item: MenuItem) => {
        if (item.children) {
            return item.children.some((child) => isActive(child.path));
        }
        return isActive(item.path);
    };

    const handleNavigation = () => {
        onOpenChange(false);
    };

    const renderMenuItem = (item: MenuItem, depth = 0) => {
        const isExpanded = expandedItems.includes(item.key);
        const hasChildren = item.children && item.children.length > 0;
        const active = item.path ? isActive(item.path) : isParentActive(item);

        return (
            <div key={item.key}>
                {hasChildren ? (
                    <button
                        onClick={() => toggleExpand(item.key)}
                        className={cn(
                            "w-full flex items-center justify-between px-4 py-2.5 text-left transition-all duration-200",
                            "hover:bg-white/5",
                            active && "text-[#8b7355]"
                        )}
                    >
                        <span
                            className={cn(
                                "text-sm font-medium",
                                active ? "text-[#8b7355]" : "text-slate-300"
                            )}
                        >
                            {item.label}
                        </span>
                        {isExpanded ? (
                            <ChevronDown className="h-4 w-4 text-slate-500" />
                        ) : (
                            <ChevronRight className="h-4 w-4 text-slate-500" />
                        )}
                    </button>
                ) : (
                    <Link to={item.path || "#"} onClick={handleNavigation}>
                        <div
                            className={cn(
                                "flex items-center px-4 py-2.5 transition-all duration-200",
                                "hover:bg-white/5",
                                depth > 0 && "pl-8",
                                active && "bg-[#8b7355]/10 border-l-2 border-[#8b7355]"
                            )}
                        >
                            <span
                                className={cn(
                                    "text-sm font-medium",
                                    active ? "text-[#8b7355]" : "text-slate-300"
                                )}
                            >
                                {item.label}
                            </span>
                        </div>
                    </Link>
                )}

                {hasChildren && isExpanded && (
                    <div>
                        {item.children!.map((child) => renderMenuItem(child, depth + 1))}
                    </div>
                )}
            </div>
        );
    };

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent side="left" className="w-[260px] p-0 bg-[#1e2a3b] border-r-0">
                <SheetHeader className="sr-only">
                    <SheetTitle>Меню</SheetTitle>
                </SheetHeader>

                <div className="flex flex-col h-full">
                    {/* Hotel Name Header */}
                    <div className="h-16 flex items-center px-4 border-b border-white/10">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-[#8b7355] flex items-center justify-center">
                                <Star className="h-4 w-4 text-white" />
                            </div>
                            <span className="text-white font-semibold text-sm truncate">
                                {mockHotel.name}
                            </span>
                        </div>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 overflow-y-auto py-2">
                        {menuItems.map((item) => renderMenuItem(item))}
                    </nav>

                    {/* User Info */}
                    <div className="p-3 border-t border-white/10">
                        <div className="flex items-center gap-3">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={mockUser.avatar} />
                                <AvatarFallback className="bg-slate-600 text-white text-xs">
                                    {mockUser.name.slice(0, 2).toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                                <p className="text-sm font-medium text-white truncate">
                                    {mockUser.name}
                                </p>
                                <p className="text-xs text-slate-400 truncate">{mockUser.email}</p>
                            </div>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-slate-400 hover:text-white hover:bg-white/10">
                                <LogOut className="h-4 w-4" />
                            </Button>
                        </div>
                        <div className="mt-2 flex justify-end">
                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button variant="ghost" size="sm" className="text-slate-400 hover:text-white hover:bg-white/10 text-xs gap-2">
                                        <Globe className="h-3 w-3" />
                                        {i18n.language === 'ru' ? 'Русский' : 'English'}
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent align="end" className="bg-white text-slate-900">
                                    <DropdownMenuItem onClick={() => changeLanguage('ru')}>
                                        <span className="mr-2">🇷🇺</span> Русский
                                        {i18n.language === 'ru' && <Check className="ml-auto h-4 w-4" />}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => changeLanguage('en')}>
                                        <span className="mr-2">🇬🇧</span> English
                                        {i18n.language === 'en' && <Check className="ml-auto h-4 w-4" />}
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>
            </SheetContent>
        </Sheet>
    );
}

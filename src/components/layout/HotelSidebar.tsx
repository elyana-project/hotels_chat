import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { ChevronDown, ChevronRight, LogOut, Star, User, Globe, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { mockUser, mockHotel } from "@/data/mockHotelData";
import { useAuth } from "@/context/AuthContext";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
    DropdownMenuSub,
    DropdownMenuSubContent,
    DropdownMenuSubTrigger,
    DropdownMenuPortal,
} from "@/components/ui/dropdown-menu";
import { useTranslation } from "react-i18next";

interface MenuItem {
    key: string;
    label: string;
    path?: string;
    children?: MenuItem[];
    roles?: string[]; // Allowed roles
}

// Moved menuItems creation into component or a hook to use translations

export function HotelSidebar() {
    const location = useLocation();
    const { user, switchRole } = useAuth();
    const [expandedItems, setExpandedItems] = useState<string[]>(["hotel"]);
    const { i18n } = useTranslation();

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

    const { t } = useTranslation();

    const menuItems: MenuItem[] = [
        {
            key: "hotel",
            label: t('menu.hotel'),
            roles: ["admin", "partner", "user"],
            children: [
                { key: "rooms", label: t('menu.rooms'), path: "/hotel/rooms", roles: ["admin", "partner", "user"] },
                { key: "info", label: t('menu.hotelInfo'), path: "/hotel/info", roles: ["admin", "partner", "user"] },
            ],
        },
        { key: "dialogues", label: t('menu.dialogues'), path: "/dialogues", roles: ["admin", "partner", "user"] },
        { key: "ai-settings", label: t('menu.aiSettings'), path: "/ai-settings", roles: ["admin", "partner"] },
        { key: "widget", label: t('menu.widget'), path: "/widget", roles: ["admin", "partner"] },
        { key: "telegram", label: t('menu.telegram'), path: "/telegram", roles: ["admin", "partner"] },
    ];

    // Filter items based on user role
    const filteredItems = menuItems.filter(item => {
        if (!user) return false;
        if (item.roles && !item.roles.includes(user.role)) return false;
        return true;
    }).map(item => {
        // Filter children if present
        if (item.children) {
            return {
                ...item,
                children: item.children.filter(child => {
                    if (!user) return false;
                    if (child.roles && !child.roles.includes(user.role)) return false;
                    return true;
                })
            };
        }
        return item;
    });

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
                                "text-sm font-medium transition-colors",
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
                    <Link to={item.path || "#"}>
                        <div
                            className={cn(
                                "flex items-center px-4 py-2.5 transition-all duration-200",
                                "hover:bg-white/5",
                                depth > 0 && "pl-8",
                                "border-l-2 border-transparent",
                                active && "bg-[#8b7355]/10 border-[#8b7355]"
                            )}
                        >
                            <span
                                className={cn(
                                    "text-sm font-medium transition-colors",
                                    active ? "text-[#8b7355]" : "text-slate-300"
                                )}
                            >
                                {item.label}
                            </span>
                        </div>
                    </Link>
                )}

                {/* Children */}
                {hasChildren && isExpanded && (
                    <div className="animate-in slide-in-from-top-2 duration-200">
                        {item.children!.map((child) => renderMenuItem(child, depth + 1))}
                    </div>
                )}
            </div>
        );
    };

    if (!user) return null;

    return (
        <aside className="hidden md:flex fixed left-0 top-0 z-40 h-screen w-[240px] bg-[#1e2a3b] flex-col">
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
            <nav className="flex-1 overflow-y-auto py-2 scroll-on-hover">
                {filteredItems.map((item) => renderMenuItem(item))}
            </nav>

            {/* User Info & Role Switcher */}
            <div className="p-3 border-t border-white/10">
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <div className="flex items-center gap-3 cursor-pointer hover:bg-white/5 p-2 rounded-md transition-colors">
                            <Avatar className="h-9 w-9">
                                <AvatarImage src={mockUser.avatar} />
                                <AvatarFallback className="bg-slate-600 text-white text-xs">
                                    {user.name.slice(0, 2).toUpperCase()}
                                </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0 text-left">
                                <p className="text-sm font-medium text-white truncate">
                                    {user.name}
                                </p>
                                <p className="text-xs text-[#8b7355] truncate capitalize">{user.role}</p>
                            </div>
                            <User className="h-4 w-4 text-slate-400" />
                        </div>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end" className="w-56 bg-white text-slate-900">
                        <DropdownMenuLabel>Сменить роль (Demo)</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => switchRole('admin')}>
                            Администратор
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => switchRole('partner')}>
                            Партнер (Владелец)
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => switchRole('user')}>
                            Пользователь (Сотрудник)
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuSub>
                            <DropdownMenuSubTrigger>
                                <Globe className="mr-2 h-4 w-4" />
                                <span>Язык (Language)</span>
                            </DropdownMenuSubTrigger>
                            <DropdownMenuPortal>
                                <DropdownMenuSubContent className="bg-white text-slate-900">
                                    <DropdownMenuItem onClick={() => changeLanguage('ru')}>
                                        <span className="mr-2">🇷🇺</span> Русский
                                        {i18n.language === 'ru' && <Check className="ml-auto h-4 w-4" />}
                                    </DropdownMenuItem>
                                    <DropdownMenuItem onClick={() => changeLanguage('en')}>
                                        <span className="mr-2">🇬🇧</span> English
                                        {i18n.language === 'en' && <Check className="ml-auto h-4 w-4" />}
                                    </DropdownMenuItem>
                                </DropdownMenuSubContent>
                            </DropdownMenuPortal>
                        </DropdownMenuSub>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem className="text-red-600">
                            <LogOut className="mr-2 h-4 w-4" />
                            <span>Выйти</span>
                        </DropdownMenuItem>
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </aside>
    );
}

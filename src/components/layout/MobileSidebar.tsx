import { Link, useLocation } from "react-router-dom";
import {
  User,
  LayoutGrid,
  Key,
  History,
  CreditCard,
  LogIn,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent } from "@/components/ui/sheet";
import wmtaiLogo from "@/assets/wmtai-logo.svg";

const menuItems = [
  { key: "myPage", label: "Моя страница", icon: User, path: "/dashboard" },
  { key: "models", label: "Модели ИИ", icon: LayoutGrid, path: "/models" },
  { key: "apiKeys", label: "Ключи API", icon: Key, path: "/api-keys" },
  { key: "requests", label: "История запросов", icon: History, path: "/requests" },
  { key: "billing", label: "Платежи", icon: CreditCard, path: "/billing" },
];

interface MobileSidebarProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function MobileSidebar({ open, onOpenChange }: MobileSidebarProps) {
  const location = useLocation();

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="left" className="w-[280px] p-0 bg-white">
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center px-6 border-b border-slate-100">
            <Link to="/" className="flex items-center" onClick={() => onOpenChange(false)}>
              <img src={wmtaiLogo} alt="WMT" className="h-6 w-auto" />
              <span className="ml-2.5 bg-gray-100 text-gray-500 text-[10px] px-1.5 py-0.5 rounded font-semibold tracking-wider">
                API
              </span>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
            {menuItems.map((item) => {
              const isActive = location.pathname === item.path;
              const Icon = item.icon;

              return (
                <Link
                  key={item.key}
                  to={item.path}
                  onClick={() => onOpenChange(false)}
                >
                  <div
                    className={cn(
                      "flex items-center gap-3 px-4 py-3 rounded-xl",
                      isActive && "bg-wmt-orange/10 text-wmt-orange"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-5 w-5 flex-shrink-0",
                        isActive ? "text-wmt-orange" : "text-slate-400"
                      )}
                    />
                    <span
                      className={cn(
                        "text-sm font-medium truncate",
                        isActive ? "text-wmt-orange" : "text-slate-600"
                      )}
                    >
                      {item.label}
                    </span>
                  </div>
                </Link>
              );
            })}
          </nav>

          {/* Bottom section */}
          <div className="p-4 border-t border-slate-100">
            <Button
              variant="outline"
              className="w-full rounded-lg border-wmt-orange text-wmt-orange bg-white hover:bg-white hover:text-wmt-orange font-medium h-10"
            >
              <LogIn className="h-4 w-4 mr-2" />
              Войти в систему
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

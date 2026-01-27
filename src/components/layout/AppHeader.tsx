import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ContactModal } from "@/components/ContactModal";
import wmtaiLogo from "@/assets/wmtai-logo.svg";

interface AppHeaderProps {
  onToggleSidebar?: () => void;
}

export function AppHeader({ onToggleSidebar }: AppHeaderProps) {
  const navigate = useNavigate();
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <header className="h-16 border-b border-slate-100 bg-white sticky top-0 z-30">
        <div className="flex h-full items-center justify-between">
          {/* Mobile: Logo + Burger */}
          <div className="md:hidden flex items-center justify-between w-full px-4">
            {/* Logo */}
            <Link to="/" className="flex items-center">
              <img src={wmtaiLogo} alt="WMT" className="h-6 w-auto" />
              <span className="ml-2.5 bg-gray-100 text-gray-500 text-[10px] px-1.5 py-0.5 rounded font-semibold tracking-wider">
                API
              </span>
            </Link>
            
            {/* Burger menu */}
            {onToggleSidebar && (
              <Button
                variant="ghost"
                size="icon"
                onClick={onToggleSidebar}
                className="h-10 w-10"
              >
                <Menu className="h-5 w-5 text-slate-600" />
              </Button>
            )}
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8 ml-[26px]">
            <Button
              className="text-sm font-medium text-white bg-wmt-orange rounded-full px-4 py-1.5 h-auto hover:brightness-110 hover:shadow-md transition-all"
              onClick={() => navigate('/dashboard')}
            >
              Демо
            </Button>
            <Link
              to="/models"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Цены
            </Link>
            <a
              href="https://wmt-ai.ru/"
              target="_blank"
              rel="noreferrer"
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              О нас
            </a>
            <button
              onClick={() => setIsModalOpen(true)}
              className="text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
            >
              Документация
            </button>
          </nav>

          {/* Desktop: Личный кабинет button */}
          <div className="hidden md:flex items-center pr-6">
            <Button 
              className="bg-slate-900 hover:bg-slate-800 rounded-full px-5 h-9 text-sm text-white"
              onClick={() => setIsModalOpen(true)}
            >
              Личный кабинет
            </Button>
          </div>
        </div>
      </header>

      <ContactModal open={isModalOpen} onOpenChange={setIsModalOpen} />
    </>
  );
}

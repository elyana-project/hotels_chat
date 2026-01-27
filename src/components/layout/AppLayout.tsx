import { ReactNode, useState } from "react";
import { AppSidebar } from "./AppSidebar";
import { AppHeader } from "./AppHeader";
import { MobileSidebar } from "./MobileSidebar";

interface AppLayoutProps {
  children: ReactNode;
}

export function AppLayout({ children }: AppLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* Desktop Sidebar */}
      <AppSidebar />
      
      {/* Mobile Sidebar (Sheet) */}
      <MobileSidebar open={sidebarOpen} onOpenChange={setSidebarOpen} />
      
      {/* Main Content */}
      <div className="pl-0 md:pl-[240px]">
        <AppHeader onToggleSidebar={() => setSidebarOpen(true)} />
        <main className="animate-fade-in">{children}</main>
      </div>
    </div>
  );
}

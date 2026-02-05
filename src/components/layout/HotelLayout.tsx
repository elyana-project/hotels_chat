import { ReactNode, useState } from "react";
import { HotelSidebar } from "./HotelSidebar";
import { HotelMobileSidebar } from "./HotelMobileSidebar";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";

interface HotelLayoutProps {
    children: ReactNode;
}

export function HotelLayout({ children }: HotelLayoutProps) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="min-h-screen bg-slate-50">
            {/* Desktop Sidebar */}
            <HotelSidebar />

            {/* Mobile Sidebar (Sheet) */}
            <HotelMobileSidebar open={sidebarOpen} onOpenChange={setSidebarOpen} />

            {/* Main Content */}
            <div className="pl-0 md:pl-[240px]">
                {/* Mobile Header */}
                <header className="md:hidden sticky top-0 z-30 bg-white border-b border-slate-200 h-14 flex items-center px-4">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setSidebarOpen(true)}
                        className="mr-2"
                    >
                        <Menu className="h-5 w-5" />
                    </Button>
                </header>

                <main className="animate-fade-in p-6">{children}</main>
            </div>
        </div>
    );
}

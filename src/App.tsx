import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "@/hooks/useTheme";
import { AuthProvider } from "@/context/AuthContext";


import { HotelLayout } from "@/components/layout/HotelLayout";

// Hotel management pages
import HotelRooms from "./pages/hotel/HotelRooms";
import HotelInfo from "./pages/hotel/HotelInfo";
import Dialogues from "./pages/Dialogues";
import AISettings from "./pages/AISettings";
import Widget from "./pages/Widget";
import TelegramSettings from "./pages/TelegramSettings";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <ThemeProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <Routes>
              {/* Redirect root to Hotel Dialogues */}
              <Route path="/" element={<Navigate to="/dialogues" replace />} />

              {/* Hotel Management Routes */}
              <Route path="/hotel" element={<Navigate to="/hotel/rooms" replace />} />
              <Route path="/hotel/rooms" element={<HotelLayout><HotelRooms /></HotelLayout>} />
              <Route path="/hotel/info" element={<HotelLayout><HotelInfo /></HotelLayout>} />
              <Route path="/dialogues" element={<HotelLayout><Dialogues /></HotelLayout>} />
              <Route path="/ai-settings" element={<HotelLayout><AISettings /></HotelLayout>} />
              <Route path="/widget" element={<HotelLayout><Widget /></HotelLayout>} />
              <Route path="/telegram" element={<HotelLayout><TelegramSettings /></HotelLayout>} />
              <Route path="*" element={<Navigate to="/dialogues" replace />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </ThemeProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;

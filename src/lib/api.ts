
// ... (previous imports)
import {
    Booking, RoomCategory, Hotel,
    AISettings, WidgetSettings, EmailSettings
} from "@/types/hotel";

export const api = {
    // Bookings
    getBookings: async (): Promise<Booking[]> => {
        const res = await fetch("/api/bookings");
        if (!res.ok) throw new Error("Failed to fetch bookings");
        return res.json();
    },

    createBooking: async (bookingData: any): Promise<Booking> => {
        const res = await fetch("/api/bookings", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(bookingData),
        });
        if (!res.ok) throw new Error("Failed to create booking");
        return res.json();
    },

    // Rooms
    getRooms: async (): Promise<RoomCategory[]> => {
        const res = await fetch("/api/rooms");
        if (!res.ok) throw new Error("Failed to fetch rooms");
        return res.json();
    },

    // Hotel Info
    getHotel: async (): Promise<Hotel> => {
        const res = await fetch("/api/hotel");
        if (!res.ok) throw new Error("Failed to fetch hotel info");
        return res.json();
    },

    updateHotel: async (hotelData: Partial<Hotel>): Promise<Hotel> => {
        const res = await fetch("/api/hotel", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(hotelData),
        });
        if (!res.ok) throw new Error("Failed to update hotel info");
        return res.json();
    },

    // AI Settings
    getAISettings: async (): Promise<AISettings> => {
        const res = await fetch("/api/settings/ai");
        if (!res.ok) throw new Error("Failed to fetch AI settings");
        return res.json();
    },

    updateAISettings: async (settings: Partial<AISettings>): Promise<AISettings> => {
        const res = await fetch("/api/settings/ai", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(settings),
        });
        if (!res.ok) throw new Error("Failed to update AI settings");
        return res.json();
    },

    // Widget Settings
    getWidgetSettings: async (): Promise<WidgetSettings> => {
        const res = await fetch("/api/settings/widget");
        if (!res.ok) throw new Error("Failed to fetch widget settings");
        return res.json();
    },

    updateWidgetSettings: async (settings: Partial<WidgetSettings>): Promise<WidgetSettings> => {
        const res = await fetch("/api/settings/widget", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(settings),
        });
        if (!res.ok) throw new Error("Failed to update widget settings");
        return res.json();
    },

    // Email Settings
    getEmailSettings: async (): Promise<EmailSettings> => {
        const res = await fetch("/api/settings/email");
        if (!res.ok) throw new Error("Failed to fetch email settings");
        return res.json();
    },

    updateEmailSettings: async (settings: Partial<EmailSettings>): Promise<EmailSettings> => {
        const res = await fetch("/api/settings/email", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(settings),
        });
        if (!res.ok) throw new Error("Failed to update email settings");
        return res.json();
    },

    // Dialogues
    getDialogues: async () => {
        const res = await fetch("/api/dialogues");
        if (!res.ok) throw new Error("Failed to fetch dialogues");
        return res.json();
    },

    sendMessage: async (dialogueId: string, content: string, sender: 'user' | 'contact' | 'system' = 'user', senderName?: string) => {
        const res = await fetch(`/api/dialogues/${dialogueId}/messages`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content, sender, senderName }),
        });
        if (!res.ok) throw new Error("Failed to send message");
        return res.json();
    },

    // Tariffs
    getTariffs: async () => {
        const res = await fetch("/api/tariffs");
        if (!res.ok) throw new Error("Failed to fetch tariffs");
        return res.json();
    },
    createTariff: async (data: any) => {
        const res = await fetch("/api/tariffs", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Failed to create tariff");
        return res.json();
    },
    updateTariff: async (id: string, data: any) => {
        const res = await fetch(`/api/tariffs/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Failed to update tariff");
        return res.json();
    },
    deleteTariff: async (id: string) => {
        const res = await fetch(`/api/tariffs/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Failed to delete tariff");
        return res.json();
    },

    // Services
    getServices: async () => {
        const res = await fetch("/api/services");
        if (!res.ok) throw new Error("Failed to fetch services");
        return res.json();
    },
    createService: async (data: any) => {
        const res = await fetch("/api/services", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Failed to create service");
        return res.json();
    },
    updateService: async (id: string, data: any) => {
        const res = await fetch(`/api/services/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Failed to update service");
        return res.json();
    },
    deleteService: async (id: string) => {
        const res = await fetch(`/api/services/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Failed to delete service");
        return res.json();
    },

    // Service Groups
    getServiceGroups: async () => {
        const res = await fetch("/api/service-groups");
        if (!res.ok) throw new Error("Failed to fetch service groups");
        return res.json();
    },
    createServiceGroup: async (data: any) => {
        const res = await fetch("/api/service-groups", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Failed to create service group");
        return res.json();
    },
    updateServiceGroup: async (id: string, data: any) => {
        const res = await fetch(`/api/service-groups/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error("Failed to update service group");
        return res.json();
    },
    deleteServiceGroup: async (id: string) => {
        const res = await fetch(`/api/service-groups/${id}`, { method: "DELETE" });
        if (!res.ok) throw new Error("Failed to delete service group");
        return res.json();
    }
};

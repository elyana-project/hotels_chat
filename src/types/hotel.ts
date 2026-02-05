// ==========================================
// Hotel Management System - Type Definitions
// ==========================================

// User Roles
export type UserRole = 'admin' | 'user' | 'partner';

// User
export interface User {
    id: string;
    email: string;
    name: string;
    role: UserRole;
    avatar?: string;
    createdAt: Date;
    hotels: string[]; // hotel IDs
}

// Hotel
export interface Hotel {
    id: string;
    name: string;
    description: string;
    address: string;
    city: string;
    country: string;
    phone: string;
    email: string;
    website?: string;
    logo?: string;
    images: string[];
    amenities: string[];
    checkInTime: string;
    checkOutTime: string;
    additionalInfo: string;
    serviceDirections: ServiceDirection[];
    commissionPercent: number; // default 4%
    createdAt: Date;
    updatedAt: Date;
}

// Service Direction (свадьбы, банкеты и т.д.)
export interface ServiceDirection {
    id: string;
    hotelId: string;
    name: string;
    description: string;
    isActive: boolean;
}

// Room Category
export interface RoomCategory {
    id: string;
    hotelId: string;
    name: string;
    description: string;
    images: string[];
    maxGuests: number;
    area: number; // m²
    bedType: string;
    viewType: string;
    amenities: RoomAmenity[];
    features: RoomFeature[];
    isActive: boolean;
    sortOrder: number;
}

// Room Amenity Categories
export interface RoomAmenity {
    category: string;
    items: string[];
}

// Room Features (from the reference images)
export interface RoomFeature {
    category: string;
    value: string;
}

// Tariff
export interface Tariff {
    id: string;
    hotelId: string;
    roomCategoryId: string;
    name: string;
    description: string;
    pricePerNight: number;
    currency: string;
    validFrom: Date;
    validTo: Date;
    conditions: string[];
    cancellationPolicy: string;
    mealPlan: MealPlan;
    isActive: boolean;
}

export type MealPlan = 'RO' | 'BB' | 'HB' | 'FB' | 'AI'; // Room Only, Breakfast, Half Board, Full Board, All Inclusive

// Booking
export interface Booking {
    id: string;
    hotelId: string;
    roomCategoryId: string;
    tariffId: string;
    guestName: string;
    guestEmail: string;
    guestPhone: string;
    checkIn: Date;
    checkOut: Date;
    guestsCount: number;
    totalPrice: number;
    commission: number;
    status: BookingStatus;
    channel: BookingChannel;
    notes?: string;
    createdAt: Date;
    updatedAt: Date;
}

export type BookingStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed';
export type BookingChannel = 'website' | 'telegram' | 'email' | 'phone';

// Dialogue/Chat
export interface Dialogue {
    id: string;
    hotelId: string;
    guestName?: string;
    guestEmail?: string;
    channel: BookingChannel;
    status: DialogueStatus;
    isBookingInProgress: boolean;
    messages: ChatMessage[];
    createdAt: Date;
    updatedAt: Date;
}

export type DialogueStatus = 'active' | 'resolved' | 'archived';

export interface ChatMessage {
    id: string;
    dialogueId: string;
    sender: 'guest' | 'ai' | 'operator';
    content: string;
    attachments?: string[];
    timestamp: Date;
}

// AI Settings
export interface AISettings {
    id: string;
    hotelId: string;

    // Global settings (for admin)
    globalPrompt: string;

    // Hotel-specific settings
    hotelPrompt: string; // Role and description
    greeting: string; // First message
    exampleDialogues: ExampleDialogue[];

    // Configuration
    supportedLanguages: string[];
    memoryEnabled: boolean;
    maxDialoguesInMemory: number;

    // Booking trigger settings
    bookingTriggerKeywords: string[];
    bookingInterruptMessage: string;
    bookingUrl?: string; // External booking module URL

    // Scenarios / Service Identification
    scenarios?: AIScenario[];

    createdAt: Date;
    updatedAt: Date;
}

export interface AIScenario {
    id: string;
    name: string; // e.g. "Свадьба", "Корпоратив"
    keywords: string[]; // e.g. "свадьба", "банкет"
    prompt: string; // Specific instructions
    isActive: boolean;
}

export interface ExampleDialogue {
    id: string;
    question: string;
    answer: string;
}

// Widget Settings
export interface WidgetSettings {
    id: string;
    hotelId: string;
    scriptCode: string;

    // Desktop positioning
    desktopPosition: WidgetPosition;
    desktopOffsetX: number;
    desktopOffsetY: number;

    // Mobile positioning
    mobilePosition: WidgetPosition;
    mobileOffsetX: number;
    mobileOffsetY: number;

    // Styling
    primaryColor: string;
    welcomeMessage: string;

    isActive: boolean;
}

export type WidgetPosition = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';

// Email Settings
export interface EmailSettings {
    id: string;
    hotelId: string;
    senderName: string;
    senderEmail: string;

    // Templates
    confirmationTemplate: EmailTemplate;
    reminderTemplate: EmailTemplate;
    followUpTemplate: EmailTemplate;

    // Timing
    reminderDaysBefore: number;
    followUpDaysAfter: number;

    isActive: boolean;
}

export interface EmailTemplate {
    subject: string;
    body: string;
    isActive: boolean;
}

// Telegram Settings (placeholder for future)
export interface TelegramSettings {
    id: string;
    hotelId: string;
    botToken?: string;
    botUsername?: string;
    isActive: boolean;
}

// Analytics
export interface Analytics {
    totalBookings: number;
    pendingBookings: number;
    confirmedBookings: number;
    cancelledBookings: number;
    totalRevenue: number;
    totalCommission: number;
    averageBookingValue: number;
    dialoguesCount: number;
    conversionRate: number;
}

// Room amenity categories based on reference images
export const ROOM_AMENITY_CATEGORIES = [
    { key: 'pets', label: 'Размещение с питомцами' },
    { key: 'video_audio', label: 'Видео/аудио' },
    { key: 'electronics', label: 'Электроника' },
    { key: 'bathroom', label: 'Ванная комната' },
    { key: 'view', label: 'Внешняя территория и вид из окон' },
    { key: 'internet', label: 'Интернет/телефония' },
    { key: 'beds', label: 'Кровати' },
    { key: 'furniture', label: 'Мебель' },
    { key: 'other', label: 'Прочее' },
] as const;

// Electronics options from reference
export const ELECTRONICS_OPTIONS = [
    'usb порт', 'будильник', 'вентилятор',
    'весы', 'духовка', 'духовой шкаф',
    'кондиционер', 'кофеварка', 'кофемашина',
    'кулер', 'кулер на этаже', 'международная розетка',
    'микроволновая печь', 'мини-холодильник', 'морозильная камера',
    'настольные лампы', 'обогреватель', 'персональный компьютер',
    'планшет', 'плита для приготовления пищи', 'радио',
    'светильник', 'сенсорные панели для управления освещением', 'система безопасности',
    'система умный дом', 'сплит-система', 'система климат-контроля',
    'умная колонка', 'умные весы', 'сушильный шкаф',
    'факс', 'фанкойл', 'утюг',
    'фригобар', 'холодильник', 'фен',
    'электронные замки', '', 'часы-будильник',
] as const;

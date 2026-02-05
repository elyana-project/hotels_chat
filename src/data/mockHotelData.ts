import type {
    Hotel,
    RoomCategory,
    Tariff,
    Booking,
    Dialogue,
    AISettings,
    WidgetSettings,
    EmailSettings,
    User,
    Analytics,
} from '@/types/hotel';

// Demo Hotel
export const mockHotel: Hotel = {
    id: 'hotel-1',
    name: 'Барнхаус на Оке',
    description: 'Эко-модули на берегу Оки - "Барнхаусы". Принимают Гостей с 1 июня 2023г. На месте, где были расположены палатки. Теперь здесь мини-домики с удобствами, кондиционером.',
    address: 'ул. Речная, 15',
    city: 'Серпухов',
    country: 'Россия',
    phone: '+7 (495) 123-45-67',
    email: 'info@barnhaus-oka.ru',
    website: 'https://barnhaus-oka.ru',
    images: [
        'https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800',
        'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
    ],
    amenities: ['Wi-Fi', 'Парковка', 'Ресторан', 'Мангал', 'Река рядом'],
    checkInTime: '14:00',
    checkOutTime: '12:00',
    additionalInfo: 'Площадь - 20 кв.м. Санузел, посуда, чайник, мини-холодильник, фен. Дополнительное место для ребенка расположено на антресолях. До берега реки все те же 30-100 метров.',
    serviceDirections: [
        {
            id: 'sd-1',
            hotelId: 'hotel-1',
            name: 'Свадьбы',
            description: 'Организация свадебных торжеств на природе',
            isActive: true,
        },
        {
            id: 'sd-2',
            hotelId: 'hotel-1',
            name: 'Банкеты',
            description: 'Проведение банкетов и корпоративных мероприятий',
            isActive: true,
        },
    ],
    commissionPercent: 4.0,
    createdAt: new Date('2023-01-01'),
    updatedAt: new Date('2024-01-15'),
};

// Room Categories
export const mockRoomCategories: RoomCategory[] = [
    {
        id: 'room-1',
        hotelId: 'hotel-1',
        name: 'Барнхаус Стандарт',
        description: 'Эко-модули на берегу Оки - "Барнхаусы". Принимают Гостей с 1 июня 2023г. На месте, где были расположены палатки. Теперь здесь мини-домики с удобствами, кондиционером. Площадь - 20 кв.м. Санузел, посуда, чайник, мини-холодильник, фен.',
        images: [
            'https://images.unsplash.com/photo-1587061949409-02df41d5e562?w=800',
            'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=800',
            'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
        ],
        maxGuests: 2,
        area: 20,
        bedType: 'Двуспальная кровать',
        viewType: 'Вид на реку',
        amenities: [
            { category: 'Электроника', items: ['кондиционер', 'мини-холодильник', 'светильник', 'фен'] },
            { category: 'Ванная комната', items: ['водонагреватель', 'душевая кабина', 'раковина', 'унитаз'] },
            { category: 'Мебель', items: ['багажная тумба', 'барная стойка', 'вешалки-плечики', 'зеркало', 'стул', 'шкаф для одежды'] },
            { category: 'Прочее', items: ['косметическое зеркало', 'мангал', 'набор посуды', 'стаканы', 'столовые приборы', 'уборка номера', 'чайник', 'чайный набор'] },
        ],
        features: [
            { category: 'Кровати', value: 'двуспальная кровать' },
            { category: 'Вид из окон', value: 'вид на реку' },
        ],
        isActive: true,
        sortOrder: 1,
    },
    {
        id: 'room-2',
        hotelId: 'hotel-1',
        name: 'Барнхаус Премиум',
        description: 'Улучшенный эко-модуль с расширенной террасой и панорамным остеклением. Площадь - 35 кв.м. Все удобства плюс собственная сауна.',
        images: [
            'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800',
            'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800',
        ],
        maxGuests: 4,
        area: 35,
        bedType: 'Двуспальная кровать + диван',
        viewType: 'Панорамный вид на реку',
        amenities: [
            { category: 'Электроника', items: ['кондиционер', 'мини-холодильник', 'светильник', 'фен', 'телевизор'] },
            { category: 'Ванная комната', items: ['водонагреватель', 'душевая кабина', 'раковина', 'унитаз', 'сауна'] },
            { category: 'Мебель', items: ['багажная тумба', 'диван', 'вешалки-плечики', 'зеркало', 'стул', 'шкаф для одежды', 'терраса'] },
        ],
        features: [
            { category: 'Кровати', value: 'двуспальная кровать + диван' },
            { category: 'Вид из окон', value: 'панорамный вид на реку' },
        ],
        isActive: true,
        sortOrder: 2,
    },
];

// Tariffs
export const mockTariffs: Tariff[] = [
    {
        id: 'tariff-1',
        hotelId: 'hotel-1',
        roomCategoryId: 'room-1',
        name: 'Стандартный тариф',
        description: 'Базовый тариф без питания',
        pricePerNight: 5500,
        currency: 'RUB',
        validFrom: new Date('2024-01-01'),
        validTo: new Date('2024-12-31'),
        conditions: ['Предоплата 50%', 'Бесплатная отмена за 3 дня'],
        cancellationPolicy: 'Бесплатная отмена за 3 дня до заезда',
        mealPlan: 'RO',
        isActive: true,
    },
    {
        id: 'tariff-2',
        hotelId: 'hotel-1',
        roomCategoryId: 'room-1',
        name: 'С завтраком',
        description: 'Тариф с включенным завтраком',
        pricePerNight: 6800,
        currency: 'RUB',
        validFrom: new Date('2024-01-01'),
        validTo: new Date('2024-12-31'),
        conditions: ['Предоплата 50%', 'Бесплатная отмена за 3 дня', 'Завтрак включен'],
        cancellationPolicy: 'Бесплатная отмена за 3 дня до заезда',
        mealPlan: 'BB',
        isActive: true,
    },
    {
        id: 'tariff-3',
        hotelId: 'hotel-1',
        roomCategoryId: 'room-2',
        name: 'Премиум тариф',
        description: 'Премиум размещение с завтраком',
        pricePerNight: 12000,
        currency: 'RUB',
        validFrom: new Date('2024-01-01'),
        validTo: new Date('2024-12-31'),
        conditions: ['Предоплата 100%', 'Бесплатная отмена за 7 дней', 'Завтрак включен', 'Сауна включена'],
        cancellationPolicy: 'Бесплатная отмена за 7 дней до заезда',
        mealPlan: 'BB',
        isActive: true,
    },
    {
        id: 'tariff-4',
        hotelId: 'hotel-1',
        roomCategoryId: 'room-2',
        name: 'Полный пансион',
        description: 'Премиум размещение с полным питанием',
        pricePerNight: 15000,
        currency: 'RUB',
        validFrom: new Date('2024-01-01'),
        validTo: new Date('2024-12-31'),
        conditions: ['Предоплата 100%', 'Бесплатная отмена за 7 дней', 'Полный пансион', 'Сауна включена'],
        cancellationPolicy: 'Бесплатная отмена за 7 дней до заезда',
        mealPlan: 'FB',
        isActive: true,
    },
];

// Demo Bookings
export const mockBookings: Booking[] = [
    {
        id: '8183-157576',
        hotelId: 'hotel-1',
        roomCategoryId: 'room-1',
        tariffId: 'tariff-1',
        guestName: 'Иванов Иван Иванович',
        guestEmail: 'ivanov@example.com',
        guestPhone: '+7 (999) 123-45-67',
        checkIn: new Date('2024-12-21'),
        checkOut: new Date('2024-12-23'),
        guestsCount: 2,
        totalPrice: 2700,
        commission: 108,
        status: 'confirmed',
        channel: 'website',
        createdAt: new Date('2024-12-17'),
        updatedAt: new Date('2024-12-17'),
    },
    {
        id: '8183-157575',
        hotelId: 'hotel-1',
        roomCategoryId: 'room-1',
        tariffId: 'tariff-2',
        guestName: 'Петров Петр',
        guestEmail: 'petrov@example.com',
        guestPhone: '+7 (999) 234-56-78',
        checkIn: new Date('2024-12-21'),
        checkOut: new Date('2024-12-24'),
        guestsCount: 2,
        totalPrice: 6120,
        commission: 244.8,
        status: 'confirmed',
        channel: 'telegram',
        createdAt: new Date('2024-12-17'),
        updatedAt: new Date('2024-12-17'),
    },
    {
        id: '8183-157574',
        hotelId: 'hotel-1',
        roomCategoryId: 'room-2',
        tariffId: 'tariff-3',
        guestName: 'Сидорова Мария',
        guestEmail: 'sidorova@example.com',
        guestPhone: '+7 (999) 345-67-89',
        checkIn: new Date('2024-12-21'),
        checkOut: new Date('2024-12-22'),
        guestsCount: 3,
        totalPrice: 3000,
        commission: 120,
        status: 'pending',
        channel: 'website',
        createdAt: new Date('2024-12-17'),
        updatedAt: new Date('2024-12-17'),
    },
    {
        id: '8183-157573',
        hotelId: 'hotel-1',
        roomCategoryId: 'room-1',
        tariffId: 'tariff-1',
        guestName: 'Козлов Алексей',
        guestEmail: 'kozlov@example.com',
        guestPhone: '+7 (999) 456-78-90',
        checkIn: new Date('2024-12-21'),
        checkOut: new Date('2024-12-23'),
        guestsCount: 2,
        totalPrice: 3000,
        commission: 120,
        status: 'confirmed',
        channel: 'email',
        createdAt: new Date('2024-12-17'),
        updatedAt: new Date('2024-12-17'),
    },
    {
        id: '8183-157432',
        hotelId: 'hotel-1',
        roomCategoryId: 'room-2',
        tariffId: 'tariff-4',
        guestName: 'Новикова Елена',
        guestEmail: 'novikova@example.com',
        guestPhone: '+7 (999) 567-89-01',
        checkIn: new Date('2024-12-22'),
        checkOut: new Date('2024-12-25'),
        guestsCount: 4,
        totalPrice: 4000,
        commission: 160,
        status: 'pending',
        channel: 'website',
        createdAt: new Date('2024-12-17'),
        updatedAt: new Date('2024-12-17'),
    },
    {
        id: '8183-157431',
        hotelId: 'hotel-1',
        roomCategoryId: 'room-1',
        tariffId: 'tariff-2',
        guestName: 'Федоров Дмитрий',
        guestEmail: 'fedorov@example.com',
        guestPhone: '+7 (999) 678-90-12',
        checkIn: new Date('2024-12-18'),
        checkOut: new Date('2024-12-20'),
        guestsCount: 2,
        totalPrice: 3000,
        commission: 120,
        status: 'cancelled',
        channel: 'telegram',
        createdAt: new Date('2024-12-17'),
        updatedAt: new Date('2024-12-18'),
    },
    {
        id: '8183-157430',
        hotelId: 'hotel-1',
        roomCategoryId: 'room-1',
        tariffId: 'tariff-1',
        guestName: 'Морозов Сергей',
        guestEmail: 'morozov@example.com',
        guestPhone: '+7 (999) 789-01-23',
        checkIn: new Date('2024-12-18'),
        checkOut: new Date('2024-12-21'),
        guestsCount: 2,
        totalPrice: 4000,
        commission: 160,
        status: 'confirmed',
        channel: 'website',
        createdAt: new Date('2024-12-17'),
        updatedAt: new Date('2024-12-17'),
    },
];

// Demo Dialogues
export const mockDialogues: Dialogue[] = [
    {
        id: 'dialog-1',
        hotelId: 'hotel-1',
        guestName: 'Иванов Иван',
        guestEmail: 'ivanov@example.com',
        channel: 'website',
        status: 'active',
        isBookingInProgress: false,
        messages: [
            {
                id: 'msg-1',
                dialogueId: 'dialog-1',
                sender: 'ai',
                content: 'Здравствуйте! Добро пожаловать в Барнхаус на Оке. Чем могу помочь?',
                timestamp: new Date('2024-12-17T10:00:00'),
            },
            {
                id: 'msg-2',
                dialogueId: 'dialog-1',
                sender: 'guest',
                content: 'Здравствуйте! Хотел бы узнать про свободные номера на выходные.',
                timestamp: new Date('2024-12-17T10:01:00'),
            },
            {
                id: 'msg-3',
                dialogueId: 'dialog-1',
                sender: 'ai',
                content: 'Конечно! На эти выходные у нас есть свободные Барнхаусы:\n\n• Стандарт — от 5 500 ₽/ночь\n• Премиум — от 12 000 ₽/ночь\n\nОба с видом на реку. Хотите узнать подробнее о каком-то варианте?',
                timestamp: new Date('2024-12-17T10:01:30'),
            },
        ],
        createdAt: new Date('2024-12-17T10:00:00'),
        updatedAt: new Date('2024-12-17T10:01:30'),
    },
    {
        id: 'dialog-2',
        hotelId: 'hotel-1',
        guestName: 'Мария',
        channel: 'telegram',
        status: 'resolved',
        isBookingInProgress: false,
        messages: [
            {
                id: 'msg-4',
                dialogueId: 'dialog-2',
                sender: 'ai',
                content: 'Здравствуйте! Добро пожаловать в Барнхаус на Оке. Чем могу помочь?',
                timestamp: new Date('2024-12-16T15:00:00'),
            },
            {
                id: 'msg-5',
                dialogueId: 'dialog-2',
                sender: 'guest',
                content: 'Можно ли с собакой приехать?',
                timestamp: new Date('2024-12-16T15:02:00'),
            },
            {
                id: 'msg-6',
                dialogueId: 'dialog-2',
                sender: 'ai',
                content: 'Да, мы принимаем гостей с домашними питомцами! Уточните, пожалуйста, размер собаки. Для крупных пород может потребоваться дополнительное согласование.',
                timestamp: new Date('2024-12-16T15:02:15'),
            },
        ],
        createdAt: new Date('2024-12-16T15:00:00'),
        updatedAt: new Date('2024-12-16T15:02:15'),
    },
];

// AI Settings
export const mockAISettings: AISettings = {
    id: 'ai-1',
    hotelId: 'hotel-1',
    globalPrompt: `Ты — ИИ-менеджер по бронированию отеля. Твоя задача — помогать гостям с вопросами о номерах, услугах и бронировании.

Общие правила:
- Будь вежливым и дружелюбным
- Отвечай кратко и по существу
- Не выдумывай информацию, которой нет в базе знаний
- При переходе к бронированию запрашивай: даты заезда/выезда, количество гостей
- Давай ответы "сверху вниз" — сначала краткий ответ, потом детали
- Сообщения не должны быть длиннее видимой части экрана
- Если есть ещё информация — намекни об этом`,
    hotelPrompt: `Ты — виртуальный помощник отеля "Барнхаус на Оке". Мы предлагаем уютные эко-модули на берегу Оки с видом на реку.

Наши особенности:
- Современные мини-домики с удобствами
- Близость к реке (30-100 метров)
- Возможность отдыха с питомцами
- Организация свадеб и банкетов`,
    greeting: 'Здравствуйте! 👋 Добро пожаловать в Барнхаус на Оке. Я помогу подобрать номер и ответить на ваши вопросы. Чем могу быть полезен?',
    exampleDialogues: [
        {
            id: 'ex-1',
            question: 'Какие у вас есть номера?',
            answer: 'У нас два типа барнхаусов:\n\n• **Стандарт** — уютный домик 20 м², от 5 500 ₽/ночь\n• **Премиум** — просторный 35 м² с сауной, от 12 000 ₽/ночь\n\nОба с видом на реку. О каком рассказать подробнее?',
        },
        {
            id: 'ex-2',
            question: 'Можно с собакой?',
            answer: 'Да, мы принимаем гостей с питомцами! 🐕 Уточните размер собаки — для крупных пород нужно дополнительное согласование.',
        },
    ],
    supportedLanguages: ['ru', 'en'],
    memoryEnabled: true,
    maxDialoguesInMemory: 10,
    bookingTriggerKeywords: ['забронировать', 'бронь', 'заказать', 'хочу номер', 'свободные даты'],
    bookingInterruptMessage: 'Вы находитесь в процессе бронирования. Хотите продолжить оформление или вернуться к вопросам? Если нужно ответить на вопросы, бронирование можно будет начать заново.',
    createdAt: new Date('2024-01-01'),
    updatedAt: new Date('2024-01-15'),
};

// Widget Settings
export const mockWidgetSettings: WidgetSettings = {
    id: 'widget-1',
    hotelId: 'hotel-1',
    scriptCode: `<script>
  (function() {
    var w = window;
    var d = document;
    var s = d.createElement('script');
    s.src = 'https://widget.barnhaus-oka.ru/chat.js';
    s.async = true;
    s.onload = function() {
      w.BarnhausChat.init({
        hotelId: 'hotel-1',
        position: 'bottom-right'
      });
    };
    d.body.appendChild(s);
  })();
</script>`,
    desktopPosition: 'bottom-right',
    desktopOffsetX: 20,
    desktopOffsetY: 20,
    mobilePosition: 'bottom-right',
    mobileOffsetX: 10,
    mobileOffsetY: 10,
    primaryColor: '#FF6B35',
    welcomeMessage: 'Здравствуйте! Чем могу помочь?',
    isActive: true,
};

// Email Settings
export const mockEmailSettings: EmailSettings = {
    id: 'email-1',
    hotelId: 'hotel-1',
    senderName: 'Барнхаус на Оке',
    senderEmail: 'booking@barnhaus-oka.ru',
    confirmationTemplate: {
        subject: 'Подтверждение бронирования в Барнхаус на Оке',
        body: `Здравствуйте!

Спасибо за ваш выбор нашего отеля! Подтверждаем ваше бронирование:

Даты проживания: {{checkIn}} — {{checkOut}}
Номер: {{roomCategory}}
Гости: {{guestsCount}} человек

Если у вас есть вопросы или пожелания, пожалуйста, свяжитесь с нами. Мы будем рады видеть вас!

С уважением, команда Барнхаус на Оке`,
        isActive: true,
    },
    reminderTemplate: {
        subject: 'Напоминание о заезде в Барнхаус на Оке',
        body: `Здравствуйте!

Напоминаем, что ваш заезд в наш отель запланирован на {{checkIn}}. Мы с нетерпением ждем вашей встречи!

Если у вас возникнут вопросы или вы захотите воспользоваться дополнительными услугами нашего отеля, пожалуйста, обращайтесь — мы всегда готовы помочь и сделать ваше пребывание максимально комфортным.

До скорой встречи!

Барнхаус на Оке`,
        isActive: true,
    },
    followUpTemplate: {
        subject: 'Спасибо за ваш визит в Барнхаус на Оке',
        body: `Здравствуйте!

Спасибо, что выбрали наш отель для вашего проживания. Надеемся, вам понравилось у нас!

Будем рады видеть вас снова. Если у вас есть пожелания или предложения, пожалуйста, поделитесь ими — ваш отзыв очень важен для нас.

С наилучшими пожеланиями, команда Барнхаус на Оке`,
        isActive: true,
    },
    reminderDaysBefore: 3,
    followUpDaysAfter: 2,
    isActive: true,
};

// Current User
export const mockUser: User = {
    id: 'user-1',
    email: 'admin@barnhaus-oka.ru',
    name: 'Администратор',
    role: 'admin',
    createdAt: new Date('2023-01-01'),
    hotels: ['hotel-1'],
};

// Analytics
export const mockAnalytics: Analytics = {
    totalBookings: 2173,
    pendingBookings: 12,
    confirmedBookings: 21,
    cancelledBookings: 19,
    totalRevenue: 89306095.77,
    totalCommission: 31435725.86,
    averageBookingValue: 41100,
    dialoguesCount: 856,
    conversionRate: 23.5,
};

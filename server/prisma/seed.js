const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const prisma = new PrismaClient({
    datasources: {
        db: {
            url: process.env.DATABASE_URL
        }
    }
});

async function main() {
    console.log('Seeding database...');

    // --- Seed Hotel ---
    let hotel = await prisma.hotel.findFirst({
        where: { name: 'Барнхаус на Оке' }
    });

    if (!hotel) {
        hotel = await prisma.hotel.create({
            data: {
                name: 'Барнхаус на Оке',
                description: 'Эко-отель с панорамным видом на реку',
                city: 'Серпухов',
                country: 'Россия',
            }
        });
        console.log('Created hotel:', hotel.name);
    } else {
        console.log('Hotel already exists:', hotel.name);
    }

    // --- Seed Room Categories & Tariffs ---
    const roomCategories = [
        {
            name: 'Стандарт',
            basePrice: 5000,
            capacity: 2,
            tariffs: [
                { name: 'Базовый тариф', pricePerNight: 5000, mealPlan: 'RO' }
            ]
        },
        {
            name: 'Люкс с купелью',
            basePrice: 8000,
            capacity: 2,
            tariffs: [
                { name: 'Все включено', pricePerNight: 12000, mealPlan: 'AI' }
            ]
        }
    ];

    for (const rc of roomCategories) {
        const existingRc = await prisma.roomCategory.findFirst({
            where: { hotelId: hotel.id, name: rc.name }
        });

        if (!existingRc) {
            await prisma.roomCategory.create({
                data: {
                    hotelId: hotel.id,
                    name: rc.name,
                    basePrice: rc.basePrice,
                    capacity: rc.capacity,
                    tariffs: {
                        create: rc.tariffs
                    }
                }
            });
            console.log('Created room category:', rc.name);
        }
    }

    // --- Seed AI Settings ---
    const existingAISettings = await prisma.aISettings.findUnique({ where: { hotelId: hotel.id } });
    if (!existingAISettings) {
        await prisma.aISettings.create({
            data: {
                hotelId: hotel.id,
                globalPrompt: `Ты — ИИ-менеджер по бронированию отеля. Твоя задача — помогать гостям с вопросами о номерах, услугах и бронировании.`,
                hotelPrompt: `Ты — виртуальный помощник отеля "Барнхаус на Оке". Мы предлагаем уютные эко-модули на берегу Оки с видом на реку.`,
                greeting: 'Здравствуйте! 👋 Добро пожаловать в Барнхаус на Оке. Я помогу подобрать номер и ответить на ваши вопросы. Чем могу быть полезен?',
                exampleDialogues: [
                    {
                        question: 'Какие у вас есть номера?',
                        answer: 'У нас два типа барнхаусов:\n\n• **Стандарт** — уютный домик 20 м², от 5 500 ₽/ночь\n• **Премиум** — просторный 35 м² с сауной, от 12 000 ₽/ночь'
                    }
                ],
                supportedLanguages: ['ru', 'en'],
                memoryEnabled: true,
                maxDialoguesInMemory: 10,
                bookingTriggerKeywords: ['забронировать', 'бронь', 'заказать', 'хочу номер', 'свободные даты'],
                bookingInterruptMessage: 'Вы находитесь в процессе бронирования. Хотите продолжить оформление или вернуться к вопросам?'
            }
        });
        console.log('Created AI Settings');
    }

    // --- Seed Widget Settings ---
    const existingWidgetSettings = await prisma.widgetSettings.findUnique({ where: { hotelId: hotel.id } });
    if (!existingWidgetSettings) {
        await prisma.widgetSettings.create({
            data: {
                hotelId: hotel.id,
                scriptCode: '<script src="..."></script>',
                desktopPosition: 'bottom-right',
                mobilePosition: 'bottom-right',
                primaryColor: '#FF6B35',
                welcomeMessage: 'Здравствуйте! Чем могу помочь?',
                isActive: true
            }
        });
        console.log('Created Widget Settings');
    }

    // --- Seed Email Settings ---
    const existingEmailSettings = await prisma.emailSettings.findUnique({ where: { hotelId: hotel.id } });
    if (!existingEmailSettings) {
        await prisma.emailSettings.create({
            data: {
                hotelId: hotel.id,
                senderName: 'Барнхаус на Оке',
                senderEmail: 'booking@barnhaus-oka.ru',
                confirmationTemplate: {
                    subject: 'Подтверждение бронирования',
                    body: 'Здравствуйте! Ваша бронь подтверждена.',
                    isActive: true
                },
                reminderTemplate: {
                    subject: 'Напоминание о заезде',
                    body: 'Ждем вас!',
                    isActive: true
                },
                followUpTemplate: {
                    subject: 'Спасибо за визит',
                    body: 'Оставьте отзыв.',
                    isActive: true
                }
            }
        });
        console.log('Created Email Settings');
    }
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });

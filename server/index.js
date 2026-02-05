const express = require('express');
const cors = require('cors');
const { PrismaClient } = require('@prisma/client');
require('dotenv').config();

const app = express();
const prisma = new PrismaClient();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Basic health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', message: 'Server is running' });
});

// --- API Endpoints ---

// Get all room categories (for availability check)
app.get('/api/rooms', async (req, res) => {
    try {
        const rooms = await prisma.roomCategory.findMany({
            include: { tariffs: true }
        });
        res.json(rooms);
    } catch (error) {
        console.error('Error fetching rooms:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get all bookings
app.get('/api/bookings', async (req, res) => {
    try {
        const bookings = await prisma.booking.findMany({
            include: {
                guest: true,
                roomCategory: true,
                hotel: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        // Transform to match frontend expected format if needed
        // The frontend expects: guestName, guestEmail, guestPhone directly on booking object
        // But coming from DB they are nested in 'guest'. We can map them.
        const formattedBookings = bookings.map(b => ({
            ...b,
            guestName: b.guest.name,
            guestEmail: b.guest.email,
            guestPhone: b.guest.phone,
            checkIn: b.checkIn,
            checkOut: b.checkOut,
            createdAt: b.createdAt
        }));

        res.json(formattedBookings);
    } catch (error) {
        console.error('Error fetching bookings:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Create a booking
app.post('/api/bookings', async (req, res) => {
    try {
        const {
            guestName,
            guestEmail,
            guestPhone,
            roomCategoryId,
            checkIn,
            checkOut,
            totalPrice,
            source
        } = req.body;

        // 1. Find or create guest
        let guest = await prisma.guest.findFirst({
            where: {
                OR: [
                    { email: guestEmail },
                    { phone: guestPhone }
                ]
            }
        });

        if (!guest) {
            guest = await prisma.guest.create({
                data: {
                    name: guestName,
                    email: guestEmail,
                    phone: guestPhone
                }
            });
        }

        // 2. Get hotel ID (assuming single hotel for checking, or passed in body)
        // For MVP we can just pick the first hotel if not specified or get from room category
        const roomCategory = await prisma.roomCategory.findUnique({
            where: { id: roomCategoryId }
        });

        if (!roomCategory) {
            return res.status(404).json({ error: 'Room category not found' });
        }

        // 3. Create booking
        const booking = await prisma.booking.create({
            data: {
                checkIn: new Date(checkIn),
                checkOut: new Date(checkOut),
                totalPrice: parseFloat(totalPrice),
                status: 'confirmed',
                source: source || 'direct',
                guestId: guest.id,
                roomCategoryId: roomCategoryId,
                hotelId: roomCategory.hotelId
            }
        });

        res.json(booking);
    } catch (error) {
        console.error('Error creating booking:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// --- Settings Endpoints ---

// Helper to get hotel ID (simplified for MVP)
const getHotelId = async () => {
    const hotel = await prisma.hotel.findFirst();
    return hotel ? hotel.id : null;
};

// AI Settings
app.get('/api/settings/ai', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        if (!hotelId) return res.status(404).json({ error: 'Hotel not found' });

        const settings = await prisma.aISettings.findUnique({
            where: { hotelId }
        });
        res.json(settings || {});
    } catch (error) {
        console.error('Error fetching AI settings:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.put('/api/settings/ai', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        if (!hotelId) return res.status(404).json({ error: 'Hotel not found' });

        const settings = await prisma.aISettings.upsert({
            where: { hotelId },
            update: req.body,
            create: { ...req.body, hotelId }
        });
        res.json(settings);
    } catch (error) {
        console.error('Error updating AI settings:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Widget Settings
app.get('/api/settings/widget', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        if (!hotelId) return res.status(404).json({ error: 'Hotel not found' });

        const settings = await prisma.widgetSettings.findUnique({
            where: { hotelId }
        });
        res.json(settings || {});
    } catch (error) {
        console.error('Error fetching Widget settings:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.put('/api/settings/widget', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        if (!hotelId) return res.status(404).json({ error: 'Hotel not found' });

        const settings = await prisma.widgetSettings.upsert({
            where: { hotelId },
            update: req.body,
            create: { ...req.body, hotelId }
        });
        res.json(settings);
    } catch (error) {
        console.error('Error updating Widget settings:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Email Settings
app.get('/api/settings/email', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        if (!hotelId) return res.status(404).json({ error: 'Hotel not found' });

        const settings = await prisma.emailSettings.findUnique({
            where: { hotelId }
        });
        res.json(settings || {});
    } catch (error) {
        console.error('Error fetching Email settings:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.put('/api/settings/email', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        if (!hotelId) return res.status(404).json({ error: 'Hotel not found' });

        const settings = await prisma.emailSettings.upsert({
            where: { hotelId },
            update: req.body,
            create: { ...req.body, hotelId }
        });
        res.json(settings);
    } catch (error) {
        console.error('Error updating Email settings:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Hotel Info
app.get('/api/hotel', async (req, res) => {
    try {
        const hotel = await prisma.hotel.findFirst({
            include: { roomCategories: { include: { tariffs: true } } }
        });
        res.json(hotel);
    } catch (error) {
        console.error('Error fetching hotel:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.put('/api/hotel', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        if (!hotelId) return res.status(404).json({ error: 'Hotel not found' });

        const { id, ...data } = req.body; // Remove ID from body if present
        const hotel = await prisma.hotel.update({
            where: { id: hotelId },
            data: data
        });
        res.json(hotel);
    } catch (error) {
        console.error('Error updating hotel:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Dialogues API
app.get('/api/dialogues', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        if (!hotelId) return res.status(404).json({ error: 'Hotel not found' });

        const dialogues = await prisma.dialogue.findMany({
            where: { hotelId },
            orderBy: { updatedAt: 'desc' }
        });
        res.json(dialogues);
    } catch (error) {
        console.error('Error fetching dialogues:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/dialogues/:id/messages', async (req, res) => {
    try {
        const { id } = req.params;
        const { content, sender, senderName } = req.body;

        const dialogue = await prisma.dialogue.findUnique({ where: { id } });
        if (!dialogue) return res.status(404).json({ error: 'Dialogue not found' });

        const newMessage = {
            id: Date.now().toString(),
            content,
            sender, // 'user' (hotel) or 'contact' (guest) or 'system'
            senderName,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            date: new Date().toLocaleDateString()
        };

        const currentMessages = Array.isArray(dialogue.messages) ? dialogue.messages : [];
        const updatedMessages = [...currentMessages, newMessage];

        const updatedDialogue = await prisma.dialogue.update({
            where: { id },
            data: {
                messages: updatedMessages,
                updatedAt: new Date(),
                // Update specific fields if needed, e.g. lastMessage
            }
        });

        res.json(updatedDialogue);
    } catch (error) {
        console.error('Error sending message:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// --- Tariff API ---
app.get('/api/tariffs', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        const roomCategories = await prisma.roomCategory.findMany({ where: { hotelId } });
        const roomCategoryIds = roomCategories.map(r => r.id);

        const tariffs = await prisma.tariff.findMany({
            where: { roomCategoryId: { in: roomCategoryIds } },
            orderBy: { createdAt: 'desc' }
        });
        res.json(tariffs);
    } catch (error) {
        console.error('Error fetching tariffs:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/tariffs', async (req, res) => {
    try {
        const tariff = await prisma.tariff.create({ data: req.body });
        res.json(tariff);
    } catch (error) {
        console.error('Error creating tariff:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.put('/api/tariffs/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const tariff = await prisma.tariff.update({
            where: { id },
            data: req.body
        });
        res.json(tariff);
    } catch (error) {
        console.error('Error updating tariff:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.delete('/api/tariffs/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.tariff.delete({ where: { id } });
        res.json({ success: true });
    } catch (error) {
        console.error('Error deleting tariff:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// --- Services API ---
app.get('/api/services', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        const services = await prisma.service.findMany({
            where: { hotelId },
            include: { group: true },
            orderBy: { createdAt: 'desc' }
        });
        res.json(services);
    } catch (error) {
        console.error('Error fetching services:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/services', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        const service = await prisma.service.create({ data: { ...req.body, hotelId } });
        res.json(service);
    } catch (error) {
        console.error('Error creating service:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.put('/api/services/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const service = await prisma.service.update({
            where: { id },
            data: req.body
        });
        res.json(service);
    } catch (error) {
        console.error('Error updating service:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.delete('/api/services/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.service.delete({ where: { id } });
        res.json({ success: true });
    } catch (error) {
        console.error('Error deleting service:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// --- Service Groups API ---
app.get('/api/service-groups', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        const groups = await prisma.serviceGroup.findMany({
            where: { hotelId },
            include: { _count: { select: { services: true } } },
            orderBy: { name: 'asc' }
        });
        const formattedGroups = groups.map(g => ({
            ...g,
            servicesCount: g._count.services
        }));
        res.json(formattedGroups);
    } catch (error) {
        console.error('Error fetching service groups:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.post('/api/service-groups', async (req, res) => {
    try {
        const hotelId = await getHotelId();
        const group = await prisma.serviceGroup.create({ data: { ...req.body, hotelId } });
        res.json({ ...group, servicesCount: 0 });
    } catch (error) {
        console.error('Error creating service group:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.put('/api/service-groups/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const group = await prisma.serviceGroup.update({
            where: { id },
            data: req.body,
            include: { _count: { select: { services: true } } }
        });
        res.json({ ...group, servicesCount: group._count.services });
    } catch (error) {
        console.error('Error updating service group:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.delete('/api/service-groups/:id', async (req, res) => {
    try {
        const { id } = req.params;
        await prisma.serviceGroup.delete({ where: { id } });
        res.json({ success: true });
    } catch (error) {
        console.error('Error deleting service group:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});

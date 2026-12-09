import 'dotenv';
import { PrismaClient, Role } from '../src/generated/prisma/client';
import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import bcrypt from 'bcrypt';
import dotenv from "dotenv";

dotenv.config();
const adapter = new PrismaMariaDb(process.env.DATABASE_URL!);
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('Start seeding...');

    const adminPassword = await bcrypt.hash('admin123', 10);
    const customerPassword = await bcrypt.hash('customer123', 10);

    await prisma.user.upsert({
        where: { email: 'admin@webstore.com' },
        update: {},
        create: {
            email: 'admin@webstore.com',
            password_hash: adminPassword,
            role: Role.admin,
        },
    });

    await prisma.user.upsert({
        where: { email: 'customer@webstore.com' },
        update: {},
        create: {
            email: 'customer@webstore.com',
            password_hash: customerPassword,
            role: Role.customer,
        },
    });

    await prisma.promoCode.upsert({
        where: { code: 'SAVE10' },
        update: { is_active: true, discount_percentage: 10 },
        create: {
            code: 'SAVE10',
            discount_percentage: 10,
            is_active: true,
        },
    });

    const existingProducts = await prisma.product.count();

    if (existingProducts === 0) {
        await prisma.product.createMany({
            data: [
                {
                    title: 'Portable Bluetooth Speaker',
                    category: 'Audio',
                    description: "Take your music anywhere with this powerful portable speaker. Delivers rich, immersive sound with deep bass. Waterproof design perfect for outdoor adventures and pool parties.",
                    price: 129.99,
                    rating: 3.5,
                    rating_base: 'Based on 327 reviews',
                    stock_quantity: 15,
                    specs: {
                        OutputPower: "20W",
                        BatteryLife: "15 hours",
                        WaterRating:  "IPX7",
                        Bluetooth: "5.2",
                        Range: "30 meters",
                        Charging: "USB-C"
                    },
                    images: [
                        'https://picsum.photos/seed/kb1/800/600',
                        'https://picsum.photos/seed/kb2/800/600',
                        'https://picsum.photos/seed/kb3/800/600',
                    ],
                },
                {
                    title: 'Premium Wireless Headphones',
                    category: 'Audio',
                    description: "Experience immersive audio with our premium wireless headphones. Featuring advanced noise cancellation, 40-hour battery life, and studio-quality sound. Perfect for music enthusiasts and professionals who demand the best audio experience.",
                    price: 299.99,
                    rating: 5,
                    rating_base: 'Based on 327 reviews',
                    stock_quantity: 10,
                    specs: {
                        BatteryLife: "40 hours",
                        Connectivity: "Bluetooth 5.3",
                        NoiseCancellation: "Active ANC",
                        DriverSize: "40mm",
                        Weight: "250g",
                        ChargingTime: "2 hours"
                    },
                    images: [
                        'https://picsum.photos/seed/mouse1/800/600',
                        'https://picsum.photos/seed/mouse2/800/600',
                        'https://picsum.photos/seed/mouse3/800/600',
                    ],
                },
                {
                    title: 'Professional DSLR Camera',
                    category: 'Photography',
                    description: "Capture stunning images with this professional-grade DSLR camera. Features a full-frame sensor, 4K video recording, and exceptional low-light performance. Perfect for serious photographers and videographers.",
                    price: 2499.99,
                    rating: 5,
                    rating_base: 'Based on 327 reviews',
                    stock_quantity: 5,
                    specs: {
                        Sensor: "45MP Full-Frame",
                        Video: "4K 60fps",
                        ISORange: "100-51200",
                        AutofocusPoints: "693",
                        BurstSpeed: "10 fps",
                        Display: `3.2" Tilting Touchscreen`
                    },
                    images: [
                        'https://picsum.photos/seed/hp1/800/600',
                        'https://picsum.photos/seed/hp2/800/600',
                        'https://picsum.photos/seed/hp3/800/600',
                    ],
                },
            ],
        });
    }

    console.log('Seeding finished.');
}

main()
    .catch((e) => {
        console.error(e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
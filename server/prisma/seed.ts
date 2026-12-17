import {prisma} from "../src/lib/prisma";
import {Role} from '../src/generated/prisma/enums';
import bcrypt from 'bcrypt';


async function main() {
    console.log('Start seeding...');

    const adminPassword = await bcrypt.hash('admin123', 10);
    const customerPassword = await bcrypt.hash('customer123', 10);

    await prisma.user.upsert({
        where: {email: 'admin@webstore.com'},
        update: {},
        create: {
            email: 'admin@webstore.com',
            password_hash: adminPassword,
            role: Role.admin,
        },
    });

    await prisma.user.upsert({
        where: {email: 'customer@webstore.com'},
        update: {},
        create: {
            email: 'customer@webstore.com',
            password_hash: customerPassword,
            role: Role.customer,
        },
    });

    await prisma.promoCode.upsert({
        where: {code: 'SAVE10'},
        update: {is_active: true, discount_percentage: 10},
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
                        WaterRating: "IPX7",
                        Bluetooth: "5.2",
                        Range: "30 meters",
                        Charging: "USB-C"
                    },
                    images: [
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524837/Speaker-1.jpg',
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524838/Speaker-2.webp',
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524838/Speaker-3.avif',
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
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524818/Headphones-1.jpg',
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524820/Headphones-2.jpg',
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524829/Headphones-3.jpg',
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
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524799/Camera-1.jpg',
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524807/Camera-2.webp',
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524811/Camera-3.jpg',
                    ],
                },
                {
                    title: 'Professional Laptop Pro',
                    category: 'Computers',
                    description: "Powerful performance meets sleek design in this professional laptop. Equipped with the latest processor, stunning display, and all-day battery life. Ideal for creative professionals and power users.",
                    price: 1899.99,
                    rating: 4.5,
                    rating_base: 'Based on 327 reviews',
                    stock_quantity: 4,
                    specs: {
                        Processor: "Intel Core i9",
                        RAM: "32GB DDR5",
                        Storage: "1TB SSD",
                        Display: `15.6" 4K OLED`,
                        Graphics: "NVIDIA RTX 4060",
                        Battery: "12 hours"
                    },
                    images: [
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524829/Laptop-1.jpg',
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524830/Laptop-2.jpg',
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524837/Laptop-3.jpg',
                    ],
                },
                {
                    title: "Smart Fitness Watch Ultra",
                    category: "Wearables",
                    description: "Track your fitness goals with precision and style. Features advanced health monitoring, GPS tracking, and a vibrant always-on display. Water-resistant and built for active lifestyles.",
                    price: 449.99,
                    rating: 4,
                    rating_base: 'Based on 327 reviews',
                    stock_quantity: 13,
                    specs: {
                        Display: `1.9" AMOLED`,
                        BatteryLife: "7 days",
                        WaterResistance: "50m",
                        GPS: "Built-in",
                        HealthSensors: "Heart Rate, SpO2, ECG",
                        Compatibility: "iOS & Android"
                    },
                    images: [
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524838/Watch-1.jpg',
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524838/Watch-2.webp',
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524839/Watch-3.jpg',
                    ],
                },
                {
                    title: "Ultra-Thin Tablet Pro",
                    category: "Tablets",
                    description: "Experience productivity and entertainment on a stunning display. This ultra-thin tablet features powerful performance, all-day battery, and support for stylus input. Perfect for work and play.",
                    price: 799.99,
                    rating: 4.5,
                    rating_base: 'Based on 327 reviews',
                    stock_quantity: 75,
                    specs: {
                        Display: `12.9" Liquid Retina`,
                        Processor: "M2 Chip",
                        Storage: "256GB",
                        RAM: "8GB",
                        Battery: "10 hours",
                        StylusSupport: "Yes"
                    },
                    images: [
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524838/Tablet-1.jpg',
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524838/Tablet-2.jpg',
                        'https://res.cloudinary.com/ojv9f4rh/image/upload/v1797524838/Tablet-3.webp',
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
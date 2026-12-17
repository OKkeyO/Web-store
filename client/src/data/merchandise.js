import speakerImg from "../images/products/Speaker-1.jfif";
import headphonesImg from "../images/products/Headphones-1.jfif";
import laptopImg from "../images/products/Laptop-1.jfif";
import tabletImg from "../images/products/Tablet-1.jfif";
import watchImg from "../images/products/Watch-1.jfif";
import cameraImg from "../images/products/Camera-1.jfif";


export const products = [
    {
        id:1,
        name: "Portable Bluetooth Speaker",
        category: "Audio",
        images: [
            speakerImg,
            speakerImg,
            speakerImg
            ],
        rating: 3.5,
        ratingBase: "Based on 327 reviews",
        cost: 129.99,
        description: "Take your music anywhere with this powerful portable speaker. Delivers rich, immersive sound with deep bass. Waterproof design perfect for outdoor adventures and pool parties.",
        specs: {
            OutputPower: "20W",
            BatteryLife: "15 hours",
            WaterRating:  "IPX7",
            Bluetooth: "5.2",
            Range: "30 meters",
            Charging: "USB-C"
        }
    },
    {
        id: 2,
        name: "Premium Wireless Headphones",
        category: "Audio",
        images: [
            headphonesImg,
            headphonesImg,
            headphonesImg
            ],
        rating: 5,
        ratingBase: "Based on 327 reviews",
        cost: 299.99,
        description: "Experience immersive audio with our premium wireless headphones. Featuring advanced noise cancellation, 40-hour battery life, and studio-quality sound. Perfect for music enthusiasts and professionals who demand the best audio experience.",
        specs: {
            BatteryLife: "40 hours",
            Connectivity: "Bluetooth 5.3",
            NoiseCancellation: "Active ANC",
            DriverSize: "40mm",
            Weight: "250g",
            ChargingTime: "2 hours"
        }
    },
    {
        id: 3,
        name: "Professional DSLR Camera",
        category: "Photography",
        images: [
            cameraImg,
            cameraImg,
            cameraImg
            ],
        rating: 5,
        ratingBase: "Based on 327 reviews",
        cost: 2499.99,
        description: "Capture stunning images with this professional-grade DSLR camera. Features a full-frame sensor, 4K video recording, and exceptional low-light performance. Perfect for serious photographers and videographers.",
        specs: {
            Sensor: "45MP Full-Frame",
            Video: "4K 60fps",
            ISORange: "100-51200",
            AutofocusPoints: "693",
            BurstSpeed: "10 fps",
            Display: `3.2" Tilting Touchscreen`
        }
    },
    {
        id: 4,
        name: "Professional Laptop Pro",
        category: "Computers",
        images: [
            laptopImg,
            laptopImg,
            laptopImg
            ],
        rating: 4.5,
        ratingBase: "Based on 327 reviews",
        cost: 1899.99,
        description: "Powerful performance meets sleek design in this professional laptop. Equipped with the latest processor, stunning display, and all-day battery life. Ideal for creative professionals and power users.",
        specs: {
            Processor: "Intel Core i9",
            RAM: "32GB DDR5",
            Storage: "1TB SSD",
            Display: `15.6" 4K OLED`,
            Graphics: "NVIDIA RTX 4060",
            Battery: "12 hours"
        }
    },
    {
        id: 5,
        name: "Smart Fitness Watch Ultra",
        category: "Wearables",
        images: [
            watchImg,
            watchImg,
            watchImg
            ],
        rating: 4,
        ratingBase: "Based on 327 reviews",
        cost: 449.99,
        description: "Track your fitness goals with precision and style. Features advanced health monitoring, GPS tracking, and a vibrant always-on display. Water-resistant and built for active lifestyles.",
        specs: {
            Display: `1.9" AMOLED`,
            BatteryLife: "7 days",
            WaterResistance: "50m",
            GPS: "Built-in",
            HealthSensors: "Heart Rate, SpO2, ECG",
            Compatibility: "iOS & Android"
        }
    },
    {
        id: 6,
        name: "Ultra-Thin Tablet Pro",
        category: "Tablets",
        images: [
            tabletImg,
            tabletImg,
            tabletImg
            ],
        rating: 4.5,
        ratingBase: "Based on 327 reviews",
        cost: 799.99,
        description: "Experience productivity and entertainment on a stunning display. This ultra-thin tablet features powerful performance, all-day battery, and support for stylus input. Perfect for work and play.",
        specs: {
            Display: `12.9" Liquid Retina`,
            Processor: "M2 Chip",
            Storage: "256GB",
            RAM: "8GB",
            Battery: "10 hours",
            StylusSupport: "Yes"
        }
    },
]
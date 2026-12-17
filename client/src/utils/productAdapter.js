import speakerImg from '../images/products/Speaker-1.jfif';
import headphonesImg from '../images/products/Headphones-1.jfif';
import laptopImg from '../images/products/Laptop-1.jfif';
import tabletImg from '../images/products/Tablet-1.jfif';
import watchImg from '../images/products/Watch-1.jfif';
import cameraImg from '../images/products/Camera-1.jfif';

const fallbackImages = [
    speakerImg,
    headphonesImg,
    cameraImg,
    laptopImg,
    watchImg,
    tabletImg,
];

export function normalizeProduct(raw, index = 0) {
    const images =
        Array.isArray(raw.images) && raw.images.length > 0
            ? raw.images.map((img) =>
                typeof img === 'string' && img.startsWith('http')
                    ? img
                    : fallbackImages[index % fallbackImages.length]
            )
            : [fallbackImages[index % fallbackImages.length]];

    const priceNum = Number(raw.price ?? raw.cost ?? 0);

    return {
        ...raw,
        id: raw.id,
        name: raw.title ?? raw.name ?? 'Без названия',
        title: raw.title ?? raw.name ?? 'Без названия',
        cost: Number.isNaN(priceNum) ? 0 : priceNum,
        price: Number.isNaN(priceNum) ? 0 : priceNum,
        rating: Number(raw.rating ?? 0),
        ratingBase: raw.rating_base ?? raw.ratingBase ?? '',
        category: raw.category ?? '',
        description: raw.description ?? '',
        specs: raw.specs ?? {},
        stock_quantity: Number(raw.stock_quantity ?? 0),
        images,
    };
}
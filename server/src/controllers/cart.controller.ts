import { Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../lib/prisma';

const addItemSchema = z.object({
    productId: z.coerce.number().int().positive(),
    quantity: z.coerce.number().int().min(1).max(999).optional().default(1),
});

const updateItemSchema = z.object({
    quantity: z.coerce.number().int().min(1).max(999),
});

const applyPromoSchema = z.object({
    code: z.string().trim().min(1, 'Введите промокод'),
});

async function getOrCreateCart(userId: number) {
    let cart = await prisma.cart.findUnique({
        where: { userId },
        include: {
            items: {
                include: {
                    product: true,
                },
                orderBy: { id: 'asc' },
            },
        },
    });

    if (!cart) {
        cart = await prisma.cart.create({
            data: { userId },
            include: {
                items: {
                    include: {
                        product: true,
                    },
                },
            },
        });
    }

    return cart;
}

function calculateSubtotal(items: Array<{ quantity: number; product: { price: unknown } }>) {
    const total = items.reduce((sum, item) => {
        const priceNum = Number(item.product.price);
        return sum + priceNum * item.quantity;
    }, 0);
    return Number(total.toFixed(2));
}

export const getCart = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const cart = await getOrCreateCart(userId);
        const subtotal = calculateSubtotal(cart.items);

        return res.status(200).json({
            id: cart.id,
            userId: cart.userId,
            items: cart.items,
            subtotal,
        });
    } catch (error) {
        console.error('Get cart error:', error);
        return res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
};

export const addCartItem = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const parsed = addItemSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                message: 'Ошибка валидации',
                errors: z.flattenError(parsed.error),
            });
        }

        const { productId, quantity } = parsed.data;

        const product = await prisma.product.findUnique({ where: { id: productId } });
        if (!product) {
            return res.status(404).json({ message: 'Товар не найден' });
        }

        const cart = await getOrCreateCart(userId);
        const existingItem = await prisma.cartItem.findUnique({
            where: {
                cartId_productId: {
                    cartId: cart.id,
                    productId,
                },
            },
        });

        const newQuantity = existingItem ? existingItem.quantity + quantity : quantity;
        if (product.stock_quantity > 0 && newQuantity > product.stock_quantity) {
            return res.status(400).json({
                message: `Недостаточно товара на складе (доступно: ${product.stock_quantity})`,
            });
        }

        if (existingItem) {
            await prisma.cartItem.update({
                where: { id: existingItem.id },
                data: { quantity: newQuantity },
            });
        } else {
            await prisma.cartItem.create({
                data: {
                    cartId: cart.id,
                    productId,
                    quantity,
                },
            });
        }

        const updatedCart = await getOrCreateCart(userId);
        return res.status(201).json({
            id: updatedCart.id,
            userId: updatedCart.userId,
            items: updatedCart.items,
            subtotal: calculateSubtotal(updatedCart.items),
        });
    } catch (error) {
        console.error('Add cart item error:', error);
        return res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
};

export const updateCartItem = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const itemId = Number(req.params.id);
        if (!Number.isInteger(itemId) || itemId <= 0) {
            return res.status(400).json({ message: 'Некорректный ID позиции корзины' });
        }

        const parsed = updateItemSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                message: 'Ошибка валидации',
                errors: z.flattenError(parsed.error),
            });
        }

        const cart = await getOrCreateCart(userId);
        const item = await prisma.cartItem.findFirst({
            where: { id: itemId, cartId: cart.id },
            include: { product: true },
        });

        if (!item) {
            return res.status(404).json({ message: 'Позиция не найдена в вашей корзине' });
        }

        if (item.product.stock_quantity > 0 && parsed.data.quantity > item.product.stock_quantity) {
            return res.status(400).json({
                message: `Недостаточно товара на складе (доступно: ${item.product.stock_quantity})`,
            });
        }

        await prisma.cartItem.update({
            where: { id: item.id },
            data: { quantity: parsed.data.quantity },
        });

        const updatedCart = await getOrCreateCart(userId);
        return res.status(200).json({
            id: updatedCart.id,
            userId: updatedCart.userId,
            items: updatedCart.items,
            subtotal: calculateSubtotal(updatedCart.items),
        });
    } catch (error) {
        console.error('Update cart item error:', error);
        return res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
};

export const deleteCartItem = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const itemId = Number(req.params.id);
        if (!Number.isInteger(itemId) || itemId <= 0) {
            return res.status(400).json({ message: 'Некорректный ID позиции корзины' });
        }

        const cart = await getOrCreateCart(userId);
        const item = await prisma.cartItem.findFirst({
            where: { id: itemId, cartId: cart.id },
        });

        if (!item) {
            return res.status(404).json({ message: 'Позиция не найдена в вашей корзине' });
        }

        await prisma.cartItem.delete({ where: { id: item.id } });

        const updatedCart = await getOrCreateCart(userId);
        return res.status(200).json({
            id: updatedCart.id,
            userId: updatedCart.userId,
            items: updatedCart.items,
            subtotal: calculateSubtotal(updatedCart.items),
        });
    } catch (error) {
        console.error('Delete cart item error:', error);
        return res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
};

export const applyPromoCode = async (req: Request, res: Response) => {
    try {
        const userId = req.user!.userId;
        const parsed = applyPromoSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                message: 'Ошибка валидации',
                errors: z.flattenError(parsed.error),
            });
        }

        const normalizedCode = parsed.data.code.toUpperCase();
        const promo = await prisma.promoCode.findUnique({
            where: { code: normalizedCode },
        });

        if (!promo || !promo.is_active) {
            return res.status(400).json({ message: 'Промокод недействителен или неактивен' });
        }

        const cart = await getOrCreateCart(userId);
        const subtotal = calculateSubtotal(cart.items);
        const discountAmount = Number(((subtotal * promo.discount_percentage) / 100).toFixed(2));
        const totalPrice = Number(Math.max(0, subtotal - discountAmount).toFixed(2));

        return res.status(200).json({
            promoCode: promo.code,
            discountPercentage: promo.discount_percentage,
            subtotal,
            discountAmount,
            totalPrice,
        });
    } catch (error) {
        console.error('Apply promo error:', error);
        return res.status(500).json({ message: 'Внутренняя ошибка сервера' });
    }
};
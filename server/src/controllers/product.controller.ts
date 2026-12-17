import {Request, Response} from 'express';
import {z} from 'zod';
import {prisma} from '../lib/prisma';
import {cacheClient, buildProductsCacheKey} from '../lib/memcached'
import {Prisma} from '../generated/prisma/client';

const querySchema = z.object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(12),
    search: z.string().trim().optional(),
    min_price: z.coerce.number().min(0).optional(),
    max_price: z.coerce.number().min(0).optional(),
    min_rating: z.coerce.number().min(0).max(5).optional(),
    sort_by: z.enum(['price', 'title']).default('title'),
    order: z.enum(['asc', 'desc']).default('asc'),
});

const jsonValueSchema: z.ZodType<Prisma.InputJsonValue> = z.lazy(() =>
    z.union([
        z.string(),
        z.number(),
        z.boolean(),
        z.record(z.string(), jsonValueSchema),
        z.array(jsonValueSchema),
    ])
);

const productCreateSchema = z.object({
    title: z.string().trim().min(1).max(100),
    description: z.string().trim().min(1),
    price: z.coerce.number().positive(),
    rating: z.coerce.number().min(0).max(5).optional().default(0),
    images: z.array(z.string().trim().min(1)).min(1),
    specs: jsonValueSchema.optional().default({}),
    stock_quantity: z.coerce.number().int().min(0).optional().default(0),
    category: z.string().trim().min(1).max(50),
    rating_base: z.string().trim().min(1).max(100),
});

const productUpdateSchema = productCreateSchema.partial();

export const getProducts = async (req: Request, res: Response) => {
    try {
        const parsed = querySchema.safeParse(req.query);
        if (!parsed.success) {
            return res.status(400).json({
                message: 'Некорректные query-параметры',
                errors: z.flattenError(parsed.error)
            });
        }

        const cacheKey = buildProductsCacheKey(parsed.data);
        const cached = await cacheClient.get<{
            items: unknown[];
            meta: {
                total_items: number;
                total_pages: number;
                current_page: number;
                limit: number;
            };
        }>(cacheKey);

        if (cached) {
            return res.status(200).json(cached);
        }

        const {
            page,
            limit,
            search,
            min_price,
            max_price,
            min_rating,
            sort_by,
            order,
        } = parsed.data;

        const where: Prisma.ProductWhereInput = {};

        if (search) {
            where.OR = [
                {title: {contains: search}},
                {description: {contains: search}},
            ];
        }

        if (min_price !== undefined || max_price !== undefined) {
            where.price = {};
            if (min_price !== undefined) {
                where.price.gte = min_price;
            }
            if (max_price !== undefined) {
                where.price.lte = max_price;
            }
        }

        if (min_rating !== undefined) {
            where.rating = {gte: min_rating};
        }

        const orderBy: Prisma.ProductOrderByWithRelationInput = {
            [sort_by]: order,
        };

        const skip = (page - 1) * limit;
        const take = limit;

        const [items, total_items] = await Promise.all([
            prisma.product.findMany({
                where,
                orderBy,
                skip,
                take,
            }),
            prisma.product.count({where}),
        ]);

        const total_pages = total_items === 0 ? 0 : Math.ceil(total_items / limit);

        const responseBody = {
            items,
            meta: {
                total_items,
                total_pages,
                current_page: page,
                limit,
            },
        };

        await cacheClient.set(cacheKey, responseBody, 90);
        return res.status(200).json(responseBody);
    } catch (err) {
        console.error('Get products error:', err);
        return res.status(500).json({message: 'Внутренняя ошибка сервера'});
    }
}

export const getProduct = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({message: 'Некорректный ID товара'});
        }
        const product = await prisma.product.findUnique({
            where: {id},
        });

        if (!product) {
            return res.status(404).json({message: 'Товар не найден'});
        }

        return res.status(200).json({product});
    } catch (err) {
        console.error('Get product error:', err);
        return res.status(500).json({message: 'Внутренняя ошибка сервера'});
    }
}

export const createProduct = async (req: Request, res: Response) => {
    try {
        const parsed = productCreateSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                message: 'Ошибка валидации товара',
                errors: z.flattenError(parsed.error),
            });
        }

        const product = await prisma.product.create({
            data: {
                title: parsed.data.title,
                description: parsed.data.description,
                price: parsed.data.price,
                rating: parsed.data.rating,
                images: parsed.data.images,
                specs: parsed.data.specs,
                stock_quantity: parsed.data.stock_quantity,
                category: parsed.data.category,
                rating_base: parsed.data.rating_base,
            },
        });

        await cacheClient.invalidateCatalog();

        return res.status(200).json({product});
    } catch (err) {
        console.error('Create product error:', err);
        return res.status(500).json({message: 'Внутренняя ошибка сервера'});
    }
}

export const updateProduct = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({message: 'Некорректный ID товара'});
        }

        const parsed = productUpdateSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                message: 'Ошибка валидации товара',
                errors: z.flattenError(parsed.error),
            });
        }

        const existing = await prisma.product.findUnique({where: {id}});
        if (!existing) {
            return res.status(404).json({message: 'Товар не найден'});
        }

        const product = await prisma.product.update({
            where: {id},
            data: {
                ...(parsed.data.title !== undefined ? {title: parsed.data.title} : {}),
                ...(parsed.data.category !== undefined ? {category: parsed.data.category} : {}),
                ...(parsed.data.rating_base !== undefined ? {rating_base: parsed.data.rating_base} : {}),
                ...(parsed.data.description !== undefined ? {description: parsed.data.description} : {}),
                ...(parsed.data.price !== undefined ? {price: parsed.data.price} : {}),
                ...(parsed.data.rating !== undefined ? {rating: parsed.data.rating} : {}),
                ...(parsed.data.images !== undefined ? {images: parsed.data.images} : {}),
                ...(parsed.data.specs !== undefined ? {specs: parsed.data.specs} : {}),
                ...(parsed.data.stock_quantity !== undefined ? {stock_quantity: parsed.data.stock_quantity} : {}),
            },
        });
        await cacheClient.invalidateCatalog();

        return res.status(200).json({product});
    } catch (err) {
        console.error('Update product error:', err);
        return res.status(500).json({message: 'Внутренняя ошибка сервера'});
    }
}

export const deleteProduct = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id);
        if (!Number.isInteger(id) || id <= 0) {
            return res.status(400).json({message: 'Некорректный ID товара'});
        }

        const existing = await prisma.product.findUnique({where: {id}});
        if (!existing) {
            return res.status(404).json({message: 'Товар не найден'});
        }

        await prisma.$transaction(async (tx) => {
            await tx.cartItem.deleteMany({where: {productId: id}});
            await tx.product.delete({where: {id}});
        });

        await cacheClient.invalidateCatalog();

        return res.status(200).json({message: 'Товар удалён'});
    } catch (err) {
        console.error('Delete product error:', err);
        return res.status(500).json({message: 'Внутренняя ошибка сервера'});
    }
}
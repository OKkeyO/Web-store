import {Request, Response} from 'express';
import {z} from 'zod';
import {prisma} from '../lib/prisma';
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

export const getProducts = async (req: Request, res: Response) => {
    try {
        const parsed = querySchema.safeParse(req.query);
        if (!parsed.success) {
            return res.status(400).json({
                message: 'Некорректные query-параметры',
                errors: z.flattenError(parsed.error)
            });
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

        return res.status(200).json({
            items,
            meta: {
                total_items,
                total_pages,
                current_page: page,
                limit,
            },
        });
    } catch (err) {
        console.error('Get products error:', err);
        return res.status(500).json({message: 'Внутренняя ошибка сервера'});
    }
}
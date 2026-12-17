import {Request, Response} from "express";
import bcrypt from "bcrypt";
import {z} from "zod";
import {prisma} from "../lib/prisma";
import {Role} from "../generated/prisma/enums";
import jwt from 'jsonwebtoken';

const minLength = 6

const registerSchema = z.object({
    email: z.email('Некоректный формат email'),
    password: z.string().min(minLength, `Пароль должен быть не короче ${minLength} символов`)
});

const loginSchema = z.object({
    email: z.email('Некоректный формат email'),
    password: z.string().min(1, 'Введите пароль')
})

export const register = async (req: Request, res: Response) => {
    try {
        const parsed = registerSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                message: 'Ошибка валидации',
                errors: z.flattenError(parsed.error)
            });
        }

        const {email, password} = parsed.data;

        const existingUser = await prisma.user.findUnique({where: {email: email}});

        if (existingUser) {
            return res.status(409).json({message: 'Пользователь с таким email уже существует'})
        }

        const passwordHash = await bcrypt.hash(password, 10);

        const user = await prisma.user.create({
            data: {
                email,
                password_hash: passwordHash,
                role: Role.customer
            },
            select: {
                id: true,
                email: true,
                role: true,
                created_at: true
            }
        });

        return res.status(200).json({user});
    } catch (err) {
        console.error('Register error:', err);
        return res.status(500).json({message: 'Внутренняя ошибка сервера'});
    }
}

export const login = async (req: Request, res: Response) => {
    try {
        const parsed = loginSchema.safeParse(req.body);
        if (!parsed.success) {
            return res.status(400).json({
                message: 'Ошибка валидации',
                errors: z.flattenError(parsed.error)
            });
        }

        const {email, password} = parsed.data;

        const user = await prisma.user.findUnique({where: {email: email}});

        if (!user) {
            return res.status(401).json({message: 'Неверный email или пароль'});
        }

        const isPasswordValid = await bcrypt.compare(password, user.password_hash);

        if (!isPasswordValid) {
            return res.status(401).json({message: 'Неверный email или пароль'});
        }

        const secret = process.env.JWT_SECRET;
        if (!secret) {
            console.error('JWT_SECRET is not defined');
            return res.status(500).json({message: 'Ошибка конфигурации сервера'});
        }

        const token = jwt.sign(
            {userId: user.id, role: user.role},
            secret,
            {expiresIn: '10m'}
        );

        return res.status(200).json({
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role
            },
        });

    } catch (err) {
        console.error('Login error:', err);
        return res.status(500).json({message: 'Внутренняя ошибка сервера'});
    }
}
import {Request, Response, NextFunction} from 'express';
import jwt from 'jsonwebtoken';
import {Role} from '../generated/prisma/enums';

export interface AuthPayload {
    userId: number;
    role: Role;
}

declare global {
    namespace Express {
        interface Request {
            user?: AuthPayload;
        }
    }
}

export const authenticate = (req: Request, res: Response, next: NextFunction) => {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        return res.status(401).json({message: 'Требуется токен авторизации'});
    }

    const token = authHeader.split(' ')[1];
    const secret = process.env.JWT_SECRET;

    if (!token || !secret) {
        return res.status(401).json({message: 'Некорректный токен'});
    }

    try {
        const decoded = jwt.verify(token, secret) as AuthPayload;
        req.user = {
            userId: decoded.userId,
            role: decoded.role,
        };
        return next();
    } catch {
        return res.status(401).json({message: 'Недействительный или просроченный токен'});
    }
};

export const authorize = (...allowedRoles: Role[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user) {
            return res.status(401).json({ message: 'Пользователь не аутентифицирован' });
        }

        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({ message: 'Недостаточно прав доступа' });
        }

        return next();
    };
};

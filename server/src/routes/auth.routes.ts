import {Router} from 'express';
import {register, login} from "../controllers/auth.controller";
import { authenticate, authorize } from '../middlewares/auth.middleware';
import {Role} from '../generated/prisma/enums'

const router = Router();

router.post('/register', register);
router.post('/login', login);

router.delete('/:id', authenticate, authorize(Role.admin), (req, res) => {
    res.json({ message: `Удаление товара ${req.params.id}` });
});

export default router;

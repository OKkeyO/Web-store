import {Router} from 'express';
import {getCart, addCartItem, updateCartItem, deleteCartItem, applyPromoCode} from '../controllers/cart.controller';
import {authenticate} from '../middlewares/auth.middleware';

const router = Router();

router.use(authenticate);

router.get('/', getCart);
router.post('/items', addCartItem);
router.patch('/items/:id', updateCartItem);
router.delete('/items/:id', deleteCartItem);
router.post('/apply-promo', applyPromoCode);

export default router;
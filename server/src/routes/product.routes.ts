import {Router} from 'express';
import {getProducts, createProduct, deleteProduct, updateProduct, getProduct} from '../controllers/product.controller';
import {authenticate, authorize} from '../middlewares/auth.middleware';
import {Role} from '../generated/prisma/enums';

const router = Router();

router.get('/', getProducts);
router.get('/:id', getProduct);
router.post('/', authenticate, authorize(Role.admin), createProduct);
router.put('/:id', authenticate, authorize(Role.admin), updateProduct);
router.delete('/:id', authenticate, authorize(Role.admin), deleteProduct);

export default router;
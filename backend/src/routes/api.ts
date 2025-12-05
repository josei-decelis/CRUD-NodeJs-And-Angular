import { Router } from 'express';
import { getHealth } from '../controllers/health.controller';
import { ProductController } from '../controllers/product.controller';

const router = Router();

router.get('/health', getHealth);

const productController = new ProductController();

// Productos
router.get('/products', (req, res) => productController.list(req, res));
router.post('/products', (req, res) => productController.create(req, res));
router.delete('/products/:id', (req, res) => productController.delete(req, res));
router.put('/products/:id', (req, res) => productController.update(req, res));


export default router;

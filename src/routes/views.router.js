import { Router } from 'express';
import { getProducts } from '../managers/ProductManager.js';

const router = Router();

// lista estática de productos
router.get('/', async (req, res) => {
  const products = await getProducts();
  res.render('home', { products });
});

// se actualiza por websocket
router.get('/realtimeproducts', async (req, res) => {
  const products = await getProducts();
  res.render('realTimeProducts', { products });
});

export default router;

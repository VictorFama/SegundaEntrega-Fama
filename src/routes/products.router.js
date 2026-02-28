import { Router } from 'express';
import { getProducts, getProductById, addProduct, updateProduct, deleteProduct } from '../managers/ProductManager.js';

const router = Router();

// Listo todos los productos
router.get('/', async (req, res) => {
  try {
    const productsData = await getProducts();
    res.json({ status: 'success', payload: productsData });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Obtengo producto por id
router.get('/:pid', async (req, res) => {
  try {
    const productId = parseInt(req.params.pid);
    const product = await getProductById(productId);
    if (!product) {
      return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    }
    res.json({ status: 'success', payload: product });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Agrego nuevo producto
router.post('/', async (req, res) => {
  try {
    const newProduct = await addProduct(req.body);
    res.status(201).json({ status: 'success', payload: newProduct });
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message });
  }
});

// Actualizo producto
router.put('/:pid', async (req, res) => {
  try {
    const updatedProduct = await updateProduct(parseInt(req.params.pid), req.body);
    if (!updatedProduct) {
      return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    }
    res.json({ status: 'success', payload: updatedProduct });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

// Elimino producto
router.delete('/:pid', async (req, res) => {
  try {
    const deletedProduct = await deleteProduct(parseInt(req.params.pid));
    if (!deletedProduct) {
      return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    }
    res.json({ status: 'success', message: 'Producto eliminado' });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

export default router;
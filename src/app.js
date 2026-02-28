import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { engine } from 'express-handlebars';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import viewsRouter from './routes/views.router.js';
import { getProducts, addProduct, deleteProduct } from './managers/ProductManager.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

// Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', join(__dirname, 'views'));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(join(__dirname, '../public')));

// Rutas
app.use('/', viewsRouter);
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// Socket.io
io.on('connection', async (socket) => {
  console.log('Cliente conectado');

  // Enviar lista actual al conectarse
  const products = await getProducts();
  socket.emit('products', products);

  // Agregar producto
  socket.on('addProduct', async (productData) => {
    try {
      await addProduct(productData);
      const updatedProducts = await getProducts();
      io.emit('products', updatedProducts);
    } catch (error) {
      socket.emit('error', error.message);
    }
  });

  // Eliminar producto
  socket.on('deleteProduct', async (id) => {
    try {
      await deleteProduct(id);
      const updatedProducts = await getProducts();
      io.emit('products', updatedProducts);
    } catch (error) {
      socket.emit('error', error.message);
    }
  });
});

httpServer.listen(8080, () => {
  console.log('Servidor escuchando en puerto 8080');
});

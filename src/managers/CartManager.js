import fs from 'fs';

const path = './src/data/carts.json';

// Leo los carritos del archivo
const getCarts = async () => {
  try {
    const data = await fs.promises.readFile(path, 'utf-8');
    const cartData = JSON.parse(data);
    return cartData.payload;
  } catch (error) {
    return [];
  }
};

// Creo carrito
const createCart = async () => {
  try {
    const cartsData = await getCarts();
    const newCart = {
      id: cartsData.length > 0 ? Math.max(...cartsData.map(c => c.id)) + 1 : 1,
      products: []
    };
    cartsData.push(newCart);
    await fs.promises.writeFile(path, JSON.stringify({ payload: cartsData }, null, 2));
    return newCart;
  } catch (error) {
    console.error('Error al crear carrito:', error);
    throw error;
  }
};

// Obtengo carrito por id
const getCartById = async (id) => {
  try {
    const cartsData = await getCarts();
    return cartsData.find(c => c.id === id);
  } catch (error) {
    console.error('Error al obtener carrito:', error);
    return null;
  }
};

// Agrego producto al carrito
const addProductToCart = async (cartId, productId) => {
  try {
    const cartsData = await getCarts();
    const cart = cartsData.find(c => c.id === cartId);
    if (!cart) return null;
    const product = cart.products.find(p => p.product === productId);
    if (product) {
      product.quantity += 1;
    } else {
      cart.products.push({ product: productId, quantity: 1 });
    }
    await fs.promises.writeFile(path, JSON.stringify({ payload: cartsData }, null, 2));
    return cart;
  } catch (error) {
    console.error('Error al agregar producto al carrito:', error);
    throw error;
  }
};

export { createCart, getCartById, addProductToCart, getCarts };
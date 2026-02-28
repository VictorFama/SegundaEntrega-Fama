import fs from 'fs';

const path = './src/data/products.json';

// Obtengo los productos del archivo
const getProducts = async () => {
  try {
    const data = await fs.promises.readFile(path, 'utf-8');
    const productData = JSON.parse(data);
    return productData.payload;
  } catch (error) {
    return [];
  }
};

// Obtengo producto por ID
const getProductById = async (id) => {
  try {
    const productsData = await getProducts();
    return productsData.find(p => p.id === id);
  } catch (error) {
    console.error('Error al obtener producto:', error);
    return null;
  }
};

// Agrego producto
const addProduct = async (productData) => {
  try {
    const products = await getProducts();
    
    if (!productData.title || !productData.description || !productData.code || 
        !productData.price || !productData.stock || !productData.category) {
      throw new Error('Todos los campos son obligatorios');
    }

    const newProduct = {
      id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
      title: productData.title,
      description: productData.description,
      code: productData.code,
      price: productData.price,
      status: true,
      stock: productData.stock,
      category: productData.category,
      thumbnails: productData.thumbnails || []
    };

    products.push(newProduct);
    await fs.promises.writeFile(path, JSON.stringify({ payload: products }, null, 2));
    return newProduct;
  } catch (error) {
    console.error('Error al agregar producto:', error);
    throw error;
  }
};

// Actualizo producto
const updateProduct = async (id, updateData) => {
  try {
    const productsData = await getProducts();
    const product = productsData.find(p => p.id === id);
    
    if (!product) return null;

    if (updateData.title) product.title = updateData.title;
    if (updateData.description) product.description = updateData.description;
    if (updateData.code) product.code = updateData.code;
    if (updateData.price) product.price = updateData.price;
    if (updateData.status !== undefined) product.status = updateData.status;
    if (updateData.stock) product.stock = updateData.stock;
    if (updateData.category) product.category = updateData.category;
    if (updateData.thumbnails) product.thumbnails = updateData.thumbnails;

    await fs.promises.writeFile(path, JSON.stringify({ payload: productsData }, null, 2));
    return product;
  } catch (error) {
    console.error('Error al actualizar producto:', error);
    throw error;
  }
};

// Elimino producto
const deleteProduct = async (id) => {
  try {
    const productsData = await getProducts();
    const product = productsData.filter(p => p.id !== id);
    
    if (productsData.length === product.length) return false;

    await fs.promises.writeFile(path, JSON.stringify({ payload: product }, null, 2));
    return true;
  } catch (error) {
    console.error('Error al eliminar producto:', error);
    throw error;
  }
};

export { getProducts, getProductById, addProduct, updateProduct, deleteProduct };
const socket = io();

// actualiza la lista de productos en pantalla cuando el servidor emite cambios
socket.on('products', (products) => {
  const list = document.getElementById('product-list');
  list.innerHTML = products.map(p =>
    `<li><strong>${p.title}</strong> - $${p.price} | Stock: ${p.stock} | Categoría: ${p.category} | ID: ${p.id}</li>`
  ).join('');
});

// agrego un nuevo porducto
document.getElementById('add-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const product = {
    title: document.getElementById('title').value,
    description: document.getElementById('description').value,
    code: document.getElementById('code').value,
    price: Number(document.getElementById('price').value),
    stock: Number(document.getElementById('stock').value),
    category: document.getElementById('category').value
  };
  socket.emit('addProduct', product);
  e.target.reset();
});

// elimino un producto por id
document.getElementById('delete-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = Number(document.getElementById('delete-id').value);
  socket.emit('deleteProduct', id);
  e.target.reset();
});

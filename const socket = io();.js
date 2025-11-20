const socket = io();

// Función para renderizar productos
function renderProducts(products) {
    const productList = document.getElementById('productList');
    if (!productList) return;

    if (products.length === 0) {
        productList.innerHTML = '<p>No hay productos disponibles.</p>';
        return;
    }

    productList.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <h3>${product.title}</h3>
            <p><strong>Descripción:</strong> ${product.description}</p>
            <p><strong>Código:</strong> ${product.code}</p>
            <p class="price">$${product.price}</p>
            <p><strong>Stock:</strong> ${product.stock}</p>
            ${product.thumbnail ? `<img src="${product.thumbnail}" alt="${product.title}" style="max-width: 100%; margin-top: 10px;">` : ''}
            <button class="btn btn-danger" onclick="deleteProduct(${product.id})">Eliminar</button>
        </div>
    `).join('');
}

// Escuchar actualización de productos
socket.on('products', (products) => {
    renderProducts(products);
});

// Escuchar producto creado
socket.on('productCreated', (product) => {
    console.log('Producto creado:', product);
});

// Escuchar producto eliminado
socket.on('productDeleted', (productId) => {
    console.log('Producto eliminado:', productId);
});

// Escuchar errores
socket.on('error', (error) => {
    alert('Error: ' + error.message);
});

// Formulario para crear producto
const productForm = document.getElementById('productForm');
if (productForm) {
    productForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const productData = {
            title: document.getElementById('title').value,
            description: document.getElementById('description').value,
            price: document.getElementById('price').value,
            code: document.getElementById('code').value,
            stock: document.getElementById('stock').value,
            thumbnail: document.getElementById('thumbnail').value || ''
        };

        // Enviar por WebSocket
        socket.emit('createProduct', productData);
        
        // Limpiar formulario
        productForm.reset();
    });
}

// Función para eliminar producto
window.deleteProduct = function(productId) {
    if (confirm('¿Estás seguro de eliminar este producto?')) {
        socket.emit('deleteProduct', productId);
    }
};
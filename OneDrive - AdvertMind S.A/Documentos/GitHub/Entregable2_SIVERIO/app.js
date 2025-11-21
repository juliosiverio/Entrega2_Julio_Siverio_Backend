const listaCitas = JSON.parse(localStorage.getItem('citas')) || [];
import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { engine } from 'express-handlebars';
import viewsRouter from './src/routes/views.router.js';
import productsRouter from './src/routes/products.router.js';
import ProductManager from './src/models/ProductManager.js';

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer);

// Configuración de Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './src/views');

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('./src/public'));

// Crear UNA SOLA instancia de ProductManager
const productManager = new ProductManager();

// Pasar la instancia a las rutas mediante app.locals
app.locals.productManager = productManager;

// Pasar io a las rutas
app.set('io', io);

// Rutas
app.use('/', viewsRouter);
app.use('/api/products', productsRouter);

// WebSocket
io.on('connection', (socket) => {
  console.log('Cliente conectado:', socket.id);

  // Enviar lista inicial de productos
  socket.emit('products', productManager.getProducts());

  // Escuchar creación de producto
  socket.on('createProduct', async (productData) => {
    try {
      const newProduct = productManager.addProduct(productData);
      // Emitir a todos los clientes conectados
      io.emit('productCreated', newProduct);
      io.emit('products', productManager.getProducts());
    } catch (error) {
      socket.emit('error', { message: error.message });
    }
  });

  // Escuchar eliminación de producto
  socket.on('deleteProduct', async (productId) => {
    try {
      await productManager.deleteProduct(productId);
      // Emitir a todos los clientes conectados
      io.emit('productDeleted', productId);
      io.emit('products', productManager.getProducts());
    } catch (error) {
      socket.emit('error', { message: error.message });
    }
  });

  socket.on('disconnect', () => {
    console.log('Cliente desconectado:', socket.id);
  });
});

const PORT = 8080;
httpServer.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

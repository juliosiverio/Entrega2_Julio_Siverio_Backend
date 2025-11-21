import { Router } from 'express';

const router = Router();

// POST para crear producto (conectado con Socket.io)
router.post('/', (req, res) => {
  try {
    const productManager = req.app.locals.productManager;
    const newProduct = productManager.addProduct(req.body);
    
    // Obtener el servidor io desde app
    const io = req.app.get('io');
    if (io) {
      // Emitir a todos los clientes conectados
      io.emit('productCreated', newProduct);
      io.emit('products', productManager.getProducts());
    }
    
    res.status(201).json({ status: 'success', data: newProduct });
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message });
  }
});

// DELETE para eliminar producto (conectado con Socket.io)
router.delete('/:id', (req, res) => {
  try {
    const productManager = req.app.locals.productManager;
    const productId = parseInt(req.params.id);
    productManager.deleteProduct(productId);
    
    // Obtener el servidor io desde app
    const io = req.app.get('io');
    if (io) {
      // Emitir a todos los clientes conectados
      io.emit('productDeleted', productId);
      io.emit('products', productManager.getProducts());
    }
    
    res.json({ status: 'success', message: 'Producto eliminado' });
  } catch (error) {
    res.status(404).json({ status: 'error', message: error.message });
  }
});

// GET para obtener todos los productos
router.get('/', (req, res) => {
  const productManager = req.app.locals.productManager;
  const products = productManager.getProducts();
  res.json({ status: 'success', data: products });
});

export default router;
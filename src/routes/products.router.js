import { Router } from 'express';

const router = Router();

// Este router usa la instancia compartida de ProductManager y el servidor io

// POST para crear producto
router.post('/', (req, res) => {
    try {
        const productManager = req.productManager; // Instancia compartida
        const io = req.io; // Servidor io compartido

        const newProduct = productManager.addProduct(req.body);

        if (io) {
            io.emit('productCreated', newProduct);
            io.emit('products', productManager.getProducts());
        }

        res.status(201).json({ status: 'success', data: newProduct });
    } catch (error) {
        res.status(400).json({ status: 'error', message: error.message });
    }
});

// DELETE para eliminar producto
router.delete('/:id', (req, res) => {
    try {
        const productManager = req.productManager; // Instancia compartida
        const io = req.io; // Servidor io compartido

        // El ID debe ser un entero si ProductManager lo espera
        const productId = parseInt(req.params.id); 
        productManager.deleteProduct(productId);

        if (io) {
            io.emit('productDeleted', productId);
            io.emit('products', productManager.getProducts());
        }

        res.json({ status: 'success', message: 'Producto eliminado' });
    } catch (error) {
        res.status(404).json({ status: 'error', message: error.message });
    }
});

// GET para obtener todos los productos (API)
router.get('/', (req, res) => {
    const products = req.productManager.getProducts();
    res.json({ status: 'success', data: products });
});

export default router;
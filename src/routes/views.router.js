import { Router } from 'express';

const router = Router();

// Este router usa la instancia compartida de ProductManager en el objeto req

router.get('/', (req, res) => {
    // Usar la instancia compartida (req.productManager)
    const products = req.productManager.getProducts();
    res.render('home', { products });
});

router.get('/realtimeproducts', (req, res) => {
    // Usar la instancia compartida (req.productManager)
    const products = req.productManager.getProducts();
    res.render('realTimeProducts', { products });
});

export default router;
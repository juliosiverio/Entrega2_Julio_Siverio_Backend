import { Router } from 'express';

const router = Router();

router.get('/', (req, res) => {
  const productManager = req.app.locals.productManager;
  const products = productManager.getProducts();
  res.render('home', { products });
});

router.get('/realtimeproducts', (req, res) => {
  const productManager = req.app.locals.productManager;
  const products = productManager.getProducts();
  res.render('realTimeProducts', { products });
});

export default router;
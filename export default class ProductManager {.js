export default class ProductManager {
  constructor() {
    this.products = [];
    this.nextId = 1;
  }

  addProduct(productData) {
    const { title, description, price, thumbnail, code, stock } = productData;

    // Validaciones
    if (!title || !description || !price || !code || !stock) {
      throw new Error('Todos los campos son obligatorios');
    }

    if (this.products.some(p => p.code === code)) {
      throw new Error('El código del producto ya existe');
    }

    const newProduct = {
      id: this.nextId++,
      title,
      description,
      price: parseFloat(price),
      thumbnail: thumbnail || '',
      code,
      stock: parseInt(stock),
      status: true
    };

    this.products.push(newProduct);
    return newProduct;
  }

  getProducts() {
    return this.products;
  }

  getProductById(id) {
    const product = this.products.find(p => p.id === id);
    if (!product) {
      throw new Error('Producto no encontrado');
    }
    return product;
  }

  deleteProduct(id) {
    const index = this.products.findIndex(p => p.id === id);
    if (index === -1) {
      throw new Error('Producto no encontrado');
    }
    this.products.splice(index, 1);
    return true;
  }
}
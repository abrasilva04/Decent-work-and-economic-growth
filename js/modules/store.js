import { saveToStorage, loadFromStorage } from '../utils/storage.js';
export const Store = {
  state: { products: [], sales: [], currentView: 'home', editProductId: null },
  init() {
    const products = loadFromStorage('gestao_facil_products');
    const sales = loadFromStorage('gestao_facil_sales');
    this.state.products = products || this.defaultProducts();
    this.state.sales = sales || [];
    this.state.products = this.state.products.map(p => ({ ...p, quantity: Number(p.quantity||0), costPrice: Number(p.costPrice||0), sellPrice: Number(p.sellPrice||0) }));
  },
  save() {
    saveToStorage('gestao_facil_products', this.state.products);
    saveToStorage('gestao_facil_sales', this.state.sales);
  },
  defaultProducts() {
    return [
      { id: 1, name: 'Bolo de Fubá', quantity: 20, costPrice: 5.00, sellPrice: 12.00, category: 'Confeitaria' },
      { id: 2, name: 'Torta de Limão', quantity: 3, costPrice: 8.50, sellPrice: 19.90, category: 'Confeitaria' },
      { id: 3, name: 'Salgado de Queijo', quantity: 45, costPrice: 1.50, sellPrice: 3.50, category: 'Salgados' }
    ];
  },
  addProduct(product) { this.state.products.push(product); this.save(); },
  updateProduct(product) { this.state.products = this.state.products.map(p => p.id === product.id ? product : p); this.save(); },
  deleteProduct(id) { this.state.products = this.state.products.filter(p => p.id !== id); this.save(); },
  registerSale(sale) { const product = this.state.products.find(p => p.id === sale.productId); if (product) product.quantity -= sale.quantity; this.state.sales.push(sale); this.save(); }
};
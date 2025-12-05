import { Store } from '../modules/store.js';
export function renderSalesView(){
  const options = Store.state.products.map(p=>`<option value="${p.id}" data-price="${p.sellPrice}">${p.name} (${p.quantity} em estoque)</option>`).join('');
  return `
  <section class="card">
    <h3 class="text-lg font-semibold">Registrar Venda</h3>
    <form id="sale-form" class="mt-3">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
        <select name="productId" id="productId" class="p-3 border rounded" required>${options}</select>
        <input name="quantity" id="sale-quantity" type="number" min="1" value="1" class="p-3 border rounded" required />
        <div class="p-3 border rounded center"><div>Total: <span id="sale-total">R$ 0,00</span></div></div>
      </div>
      <div class="mt-3"><button type="submit" class="px-3 py-2 bg-primary text-white rounded">Registrar</button></div>
    </form>
  </section>`;
}
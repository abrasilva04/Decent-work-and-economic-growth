import { Store } from '../modules/store.js';
export function renderProductsView(){
  const rows = Store.state.products.map(p=>`
    <div class="card flex items-center justify-between mb-3">
      <div>
        <div class="font-bold">${p.name} ${p.quantity <= 5 ? '<span class="text-low-stock font-semibold"> (BAIXO)</span>':''}</div>
        <div class="small text-gray-500">${p.category} • Estoque: ${p.quantity} • Lucro/un: R$ ${ (p.sellPrice - p.costPrice).toFixed(2) }</div>
      </div>
      <div class="flex space-x-2">
        <button class="px-3 py-2 border rounded" onclick="editProduct(${p.id})">Editar</button>
        <button class="px-3 py-2 border rounded text-red-600" onclick="removeProduct(${p.id})">Excluir</button>
      </div>
    </div>
  `).join('');
  return `
  <section id="products-section">
    <div class="card mb-4 flex justify-between items-center">
      <h3 class="text-lg font-semibold">Produtos (${Store.state.products.length})</h3>
      <div class="flex space-x-2">
        <button onclick="openAddProduct()" class="px-3 py-2 bg-primary text-white rounded">Novo Produto</button>
        <button onclick="exportCSV()" class="px-3 py-2 border rounded">Exportar CSV</button>
      </div>
    </div>
    ${rows}
  </section>`;
}
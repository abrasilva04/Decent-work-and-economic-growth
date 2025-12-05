import { Store } from '../modules/store.js';
export function renderProductForm(editId=null){
  const prod = editId ? Store.state.products.find(p=>p.id===editId) : { name:'', quantity:0, costPrice:0, sellPrice:0, category:'' };
  return `
  <section class="card">
    <h3 class="text-lg font-semibold">${editId?'Editar Produto':'Novo Produto'}</h3>
    <form id="product-form" class="mt-3">
      <input type="hidden" name="id" value="${prod.id||''}" />
      <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
        <input name="name" placeholder="Nome" value="${prod.name||''}" class="p-3 border rounded" required />
        <input name="category" placeholder="Categoria" value="${prod.category||''}" class="p-3 border rounded" />
        <input type="number" name="quantity" placeholder="Estoque" value="${prod.quantity||0}" class="p-3 border rounded" min="0" />
        <input type="number" step="0.01" name="costPrice" placeholder="Custo" value="${prod.costPrice||0}" class="p-3 border rounded" />
        <input type="number" step="0.01" name="sellPrice" placeholder="Preço venda" value="${prod.sellPrice||0}" class="p-3 border rounded" />
      </div>
      <div class="mt-3 flex space-x-2">
        <button type="button" onclick="navigateView('products')" class="px-3 py-2 border rounded">Cancelar</button>
        <button type="submit" class="px-3 py-2 bg-primary text-white rounded">${editId?'Salvar':'Cadastrar'}</button>
      </div>
    </form>
  </section>`;
}
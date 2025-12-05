import { Store } from '../modules/store.js';
export function renderReportsView(){
  const totalSold = Store.state.sales.reduce((s,sal)=>s+ (sal.totalSalePrice||0),0);
  const totalProfit = Store.state.sales.reduce((s,sal)=>s+ (sal.profit||0),0);
  return `
  <section class="card">
    <h3 class="text-lg font-semibold">Relatórios</h3>
    <div class="mt-3 grid grid-cols-1 md:grid-cols-3 gap-3">
      <div class="p-3 bg-white rounded shadow">Total Vendido<br><strong>R$ ${totalSold.toFixed(2)}</strong></div>
      <div class="p-3 bg-white rounded shadow">Lucro Estimado<br><strong>R$ ${totalProfit.toFixed(2)}</strong></div>
      <div class="p-3 bg-white rounded shadow">Produtos Rastreáveis<br><strong>${Store.state.products.length}</strong></div>
    </div>
  </section>`;
}
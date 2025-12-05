import { Store } from './modules/store.js';
import { renderProductsView } from './components/products.js';
import { renderProductForm } from './components/productForm.js';
import { renderSalesView } from './components/sales.js';
import { renderReportsView } from './components/reports.js';

window.navigateView = function(view, payload){
  const container = document.getElementById('app-content');
  if(!container) return;
  if(view==='home'){ container.innerHTML = ''; }
  if(view==='products'){ container.innerHTML = renderProductsView(); bindProductsEvents(); }
  if(view==='addProduct'){ container.innerHTML = renderProductForm(); bindProductForm(); }
  if(view==='editProduct'){ container.innerHTML = renderProductForm(payload); bindProductForm(payload); }
  if(view==='sales'){ container.innerHTML = renderSalesView(); bindSalesEvents(); }
  if(view==='reports'){ container.innerHTML = renderReportsView(); }
  window.scrollTo({top:0,behavior:'smooth'});
};

function bindProductsEvents(){
  window.openAddProduct = ()=> navigateView('addProduct');
  window.editProduct = (id)=> navigateView('editProduct', id);
  window.removeProduct = (id)=>{ if(confirm('Excluir produto?')){ Store.deleteProduct(id); window.navigateView('products'); } };
  window.exportCSV = ()=>{
    const rows = Store.state.products;
    const csv = rows.map(r=>`${r.id};${r.name};${r.category};${r.quantity};${r.costPrice};${r.sellPrice}`).join('\n');
    const blob = new Blob([csv],{type:'text/csv;charset=utf-8;'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download='produtos.csv'; a.click(); URL.revokeObjectURL(url);
  };
}

function bindProductForm(editId){
  const form = document.getElementById('product-form');
  if(!form) return;
  form.addEventListener('submit',(e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());
    const product = {
      id: data.id ? Number(data.id) : Date.now(),
      name: data.name,
      category: data.category,
      quantity: Number(data.quantity||0),
      costPrice: Number(data.costPrice||0),
      sellPrice: Number(data.sellPrice||0)
    };
    if(editId) Store.updateProduct(product); else Store.addProduct(product);
    navigateView('products');
  });
}

function bindSalesEvents(){
  const form = document.getElementById('sale-form');
  const select = document.getElementById('productId');
  const quantity = document.getElementById('sale-quantity');
  const total = document.getElementById('sale-total');
  if(select && quantity && total){
    const calc = ()=>{ const price = Number(select.options[select.selectedIndex]?.dataset?.price||0); const q = Number(quantity.value||0); total.textContent = 'R$ '+(price*q).toFixed(2); };
    select.addEventListener('change',calc);
    quantity.addEventListener('input',calc);
    calc();
  }
  if(form){
    form.addEventListener('submit',(e)=>{
      e.preventDefault();
      const fd = new FormData(form);
      const sale = {
        id: Date.now(),
        productId: Number(fd.get('productId')),
        quantity: Number(fd.get('quantity')),
        totalSalePrice: Number(fd.get('quantity')) * Number(select.options[select.selectedIndex].dataset.price),
        profit: (Number(fd.get('quantity')) * (Number(select.options[select.selectedIndex].dataset.price) - (Store.state.products.find(p=>p.id===Number(fd.get('productId')))?.costPrice||0))),
        date: new Date().toISOString().substring(0,10)
      };
      Store.registerSale(sale);
      navigateView('sales');
    });
  }
}

window.addEventListener('DOMContentLoaded',()=>{ setTimeout(()=> navigateView('products'), 80); });
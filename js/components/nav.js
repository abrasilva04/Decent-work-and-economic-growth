export function renderNav(isMobile=false){
  return `
  <div class="card flex items-center justify-between">
    <div class="flex items-center space-x-3">
      <h1 class="text-xl font-bold text-primary">Gestão Fácil</h1>
      <span class="text-sm text-gray-500">PME / Food-Tech</span>
    </div>
    <div class="hidden md:flex items-center space-x-2">
      <button onclick="navigateView('home')" class="px-3 py-2 rounded hover:bg-gray-100">Início</button>
      <button onclick="navigateView('products')" class="px-3 py-2 rounded hover:bg-gray-100">Produtos</button>
      <button onclick="navigateView('sales')" class="px-3 py-2 rounded hover:bg-gray-100">Vendas</button>
      <button onclick="navigateView('reports')" class="px-3 py-2 rounded hover:bg-gray-100">Relatórios</button>
    </div>
    ${isMobile?`<div class="flex justify-center space-x-4 w-full"><button onclick="navigateView('home')">🏠</button><button onclick="navigateView('products')">🍰</button><button onclick="navigateView('sales')">💸</button><button onclick="navigateView('reports')">📊</button></div>`:''}
  </div>
  `;
}
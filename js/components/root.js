import { renderNav } from './nav.js';
import { renderHome } from './home.js';
export function renderApp(stateful){
  return `
  <div class="container mx-auto p-4">
    ${renderNav()}
    <main class="mt-6">
      ${renderHome()}
      <div id="app-content" class="mt-6"></div>
    </main>
    <div class="navbar">${renderNav(true)}</div>
  </div>
  `;
}
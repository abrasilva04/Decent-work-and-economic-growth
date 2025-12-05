import { Store } from './modules/store.js';
import { renderApp } from './components/root.js';
import './bootstrap.js'; // side-effect bindings

Store.init();
document.getElementById('root').innerHTML = renderApp(Store.state);
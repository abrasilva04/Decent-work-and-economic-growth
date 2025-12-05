# Gestão Fácil — Pro 2025

Versão modularizada e pronta para rodar no VS Code (Live Server) e GitHub Pages.

## Como usar
1. Baixe e extraia o projeto.
2. Abra a pasta no VS Code.
3. Instale a extensão Live Server e abra `index.html` com Live Server.

Ou rode um servidor simples:

```
python -m http.server 8000
```

## Estrutura
- index.html
- css/styles.css
- js/app.js -> importa módulos em js/components e js/modules

## Notas
- Armazenamento: localStorage (chaves: gestao_facil_products, gestao_facil_sales)
- Projeto sem build tool (Tailwind via CDN)

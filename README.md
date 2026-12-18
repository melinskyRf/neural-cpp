# NeuralC++

Demonstração de um ambiente de programação em C++ com exemplos e prévia de editor.

## Como explorar

A página inicial apresenta trechos de código. Abra `/studio` para explorar a área de trabalho e compare o resultado visual com os exemplos.

## Desenvolvimento local

O projeto usa React, TypeScript e Vite. Use Node.js 22.13+ e npm. Na raiz do repositório, execute

```sh
npm ci --legacy-peer-deps
```

Inicie com `npm run dev` e abra o endereço indicado pelo terminal.

## Onde alterar

- [Estrutura da aplicação](src/App.tsx)
- [`src/pages/Studio.tsx`](src/pages/Studio.tsx)
- [Dependências e comandos](package.json)

A demonstração serve para avaliar a interface. A execução de código e a geração por um modelo externo exigem serviços próprios.

## Validação e publicação

Use `npm test` para rodar a suíte local. Use `npm run lint` para verificar o código. Gere a versão de produção com `npm run build`. Publique o conteúdo de `dist/`. Configure o servidor para devolver `index.html` ao abrir uma rota do aplicativo diretamente.

# Contador de Cliques

Aplicação React simples que implementa um contador de cliques. Cada clique no botão incrementa o contador em um.

## Tecnologias

- React
- Create React App

## Estrutura

- `src/Contador.js` — componente funcional com estado (`useState`) e função de incremento.
- `src/App.js` — componente raiz que renderiza o `Contador`.
- `src/index.js` — ponto de entrada da aplicação.

## Como executar localmente

```bash
npm install
npm start
```

A aplicação ficará disponível em `http://localhost:3000`.

## Funcionamento

O componente `Contador` mantém um estado `count` inicializado em `0`. Ao clicar no botão "Clique aqui", a função `incrementarContador` é chamada, incrementando o valor de `count` em `1` a cada clique.

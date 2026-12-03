# qa-e2e-playwright

![Playwright E2E](https://github.com/aledomicianos/qa-e2e-playwright/actions/workflows/playwright.yml/badge.svg)

Suíte E2E em **Playwright + TypeScript** para o e-commerce de treino [SauceDemo](https://www.saucedemo.com), rodando em **GitHub Actions**.

## Problema e risco de negócio
Login e checkout são os fluxos que geram receita. Uma regressão neles significa venda perdida, então a suíte prioriza esses dois caminhos e seus erros mais comuns.

## Estratégia de teste
| Área | O que cobre | Por quê |
|---|---|---|
| Login | sucesso, usuário bloqueado, senha errada, campos vazios | porta de entrada, erros precisam ser claros |
| Checkout | compra completa, validação de formulário, contador do carrinho | fluxo de receita |

- **Page Object Model + fixtures**: testes legíveis, seletores num só lugar.
- **Seletores por `data-test`** (`getByTestId`), mais estáveis que CSS/XPath.
- **Tag `@smoke`** para rodar um subconjunto rápido: `npx playwright test --grep @smoke`.
- **Desktop e mobile** (Chromium e Pixel 7) no config; no CI só Chromium para manter o pipeline rápido.

## Como rodar
```bash
npm install
npx playwright install chromium
npm test
npm run report   # abre o relatório HTML
```

## Trade-offs
- Retry limitado a 1 e só no CI: prefiro corrigir flakiness a mascará-la.
- Aplicação de terceiros: não controlo dados nem deploys, então não há testes de banco ou de API.

## O que eu faria com mais tempo
- Testes visuais com `toHaveScreenshot`.
- Verificação de acessibilidade com `@axe-core/playwright`.
- Sharding no CI conforme a suíte crescer.

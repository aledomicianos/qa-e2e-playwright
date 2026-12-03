import { test, USERS } from './fixtures';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(USERS.standard.user, USERS.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('compra completa de um item @smoke', async ({ inventoryPage, checkoutPage }) => {
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.expectCartCount(1);
    await inventoryPage.openCart();
    await checkoutPage.start();
    await checkoutPage.fillCustomer('Ana', 'Silva', '06654-000');
    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });

  test('checkout sem dados do cliente é bloqueado', async ({ inventoryPage, checkoutPage }) => {
    await inventoryPage.addToCart('sauce-labs-bike-light');
    await inventoryPage.openCart();
    await checkoutPage.start();
    await checkoutPage.fillCustomer('', '', '');
    await checkoutPage.expectError(/First Name is required/i);
  });

  test('contador do carrinho acompanha múltiplos itens', async ({ inventoryPage }) => {
    await inventoryPage.addToCart('sauce-labs-backpack');
    await inventoryPage.addToCart('sauce-labs-onesie');
    await inventoryPage.expectCartCount(2);
  });
});

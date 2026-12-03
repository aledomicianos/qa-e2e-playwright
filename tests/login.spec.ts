import { test, USERS } from './fixtures';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => loginPage.goto());

  test('usuário válido acessa o catálogo @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(USERS.standard.user, USERS.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('usuário bloqueado vê mensagem de erro', async ({ loginPage }) => {
    await loginPage.login(USERS.locked.user, USERS.locked.password);
    await loginPage.expectError(/locked out/i);
  });

  test('senha incorreta não autentica', async ({ loginPage }) => {
    await loginPage.login(USERS.standard.user, 'senha_errada');
    await loginPage.expectError(/do not match/i);
  });

  test('campos vazios exigem username', async ({ loginPage }) => {
    await loginPage.login('', '');
    await loginPage.expectError(/Username is required/i);
  });
});

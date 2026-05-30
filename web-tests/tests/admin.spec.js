// admin.spec.js
// Pruebas E2E — Módulo Admin (Gestión de Usuarios) OrangeHRM
// Técnica: Análisis de valores límite

const { test, expect } = require('@playwright/test');

const URL_LOGIN  = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
const URL_ADMIN  = 'https://opensource-demo.orangehrmlive.com/web/index.php/admin/viewSystemUsers';

async function loginComoAdmin(page) {
  await page.goto(URL_LOGIN);
  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();
  await expect(page).toHaveURL(/dashboard/);
}

test.describe('CP-011 a CP-015 — Gestión de Usuarios Admin', () => {

  test('CP-011: Navegar al módulo Admin y ver lista de usuarios', async ({ page }) => {
    await loginComoAdmin(page);

    // Navegar al módulo Admin
    await page.locator('a[href="/web/index.php/admin/viewAdminModule"]').click();
    await expect(page).toHaveURL(/admin/);
    await expect(page.locator('.oxd-table')).toBeVisible();
  });

  test('CP-012: Lista de usuarios del sistema se carga correctamente', async ({ page }) => {
    await loginComoAdmin(page);
    await page.goto(URL_ADMIN);

    // Esperar a que la tabla cargue completamente
    await expect(page.locator('.oxd-table-header')).toBeVisible({ timeout: 10000 });
    await expect(page.locator('.oxd-table-body')).toBeVisible();

    // Verificar que hay filas en el cuerpo de la tabla
    const filas = page.locator('.oxd-table-body .oxd-table-row');
    await expect(filas.first()).toBeVisible({ timeout: 8000 });
    const cantidad = await filas.count();
    expect(cantidad).toBeGreaterThan(0);
  });

  test('CP-013: Buscar usuario "Admin" en el módulo de usuarios', async ({ page }) => {
    await loginComoAdmin(page);
    await page.goto(URL_ADMIN);

    // Buscar por username
    const inputUsername = page.locator('input.oxd-input').first();
    await inputUsername.fill('Admin');
    await page.locator('button[type="submit"]').click();

    await page.waitForTimeout(1500);
    await expect(page.locator('.oxd-table-body')).toBeVisible();
  });

  test('CP-014: Módulo Admin muestra botón para agregar usuario', async ({ page }) => {
    await loginComoAdmin(page);
    await page.goto(URL_ADMIN);

    // Verificar que existe el botón "Add"
    const btnAdd = page.locator('button:has-text("Add")');
    await expect(btnAdd).toBeVisible();
    await expect(btnAdd).toBeEnabled();
  });

  test('CP-015: Verificar acceso denegado al cerrar sesión', async ({ page }) => {
    await loginComoAdmin(page);

    // Cerrar sesión
    await page.locator('.oxd-userdropdown-tab').click();
    await page.locator('a:has-text("Logout")').click();

    // Debe redirigir al login
    await expect(page).toHaveURL(/auth\/login/);
    await expect(page.locator('input[name="username"]')).toBeVisible();
  });

});

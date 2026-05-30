// login.spec.js
// Pruebas E2E — Módulo de Autenticación OrangeHRM
// Técnica: Partición de equivalencia

const { test, expect } = require('@playwright/test');

const URL_LOGIN = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

test.describe('CP-001 a CP-005 — Autenticación / Login', () => {

  test('CP-001: Login exitoso con credenciales válidas (Admin)', async ({ page }) => {
    await page.goto(URL_LOGIN);

    // Verificar que la página de login cargó
    await expect(page).toHaveTitle(/OrangeHRM/);
    await expect(page.locator('.orangehrm-login-title')).toBeVisible();

    // Ingresar credenciales válidas
    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('admin123');
    await page.locator('button[type="submit"]').click();

    // Verificar redirección al dashboard
    await expect(page).toHaveURL(/dashboard/);
    await expect(page.locator('.oxd-topbar-header-breadcrumb')).toBeVisible();
  });

  test('CP-002: Login con usuario inválido → mensaje de error', async ({ page }) => {
    await page.goto(URL_LOGIN);

    await page.locator('input[name="username"]').fill('UsuarioInexistente');
    await page.locator('input[name="password"]').fill('claveErronea');
    await page.locator('button[type="submit"]').click();

    // Debe mostrar mensaje de error, NO redirigir al dashboard
    await expect(page.locator('.oxd-alert-content-text')).toBeVisible();
    await expect(page).not.toHaveURL(/dashboard/);
  });

  test('CP-003: Login con contraseña incorrecta → mensaje de error', async ({ page }) => {
    await page.goto(URL_LOGIN);

    await page.locator('input[name="username"]').fill('Admin');
    await page.locator('input[name="password"]').fill('wrongpassword');
    await page.locator('button[type="submit"]').click();

    await expect(page.locator('.oxd-alert-content-text')).toBeVisible();
    await expect(page).not.toHaveURL(/dashboard/);
  });

  test('CP-004: Login con campos vacíos → validación de campos requeridos', async ({ page }) => {
    await page.goto(URL_LOGIN);

    // Hacer clic sin llenar campos
    await page.locator('button[type="submit"]').click();

    // Debe mostrar mensajes de validación
    const errores = page.locator('.oxd-input-field-error-message');
    await expect(errores.first()).toBeVisible();
  });

  test('CP-005: Página de login carga correctamente', async ({ page }) => {
    await page.goto(URL_LOGIN);

    // Verificar elementos clave de la UI
    await expect(page.locator('input[name="username"]')).toBeVisible();
    await expect(page.locator('input[name="password"]')).toBeVisible();
    await expect(page.locator('button[type="submit"]')).toBeEnabled();
    await expect(page.locator('.orangehrm-login-logo')).toBeVisible();
  });

});

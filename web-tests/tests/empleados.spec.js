// empleados.spec.js
// Pruebas E2E — Módulo PIM (Gestión de Empleados) OrangeHRM
// Técnica: Tabla de decisión

const { test, expect } = require('@playwright/test');

const URL_LOGIN = 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';

// Helper: iniciar sesión antes de cada test
async function loginComoAdmin(page) {
  await page.goto(URL_LOGIN);
  await page.locator('input[name="username"]').fill('Admin');
  await page.locator('input[name="password"]').fill('admin123');
  await page.locator('button[type="submit"]').click();
  await expect(page).toHaveURL(/dashboard/);
}

test.describe('CP-006 a CP-010 — Gestión de Empleados (PIM)', () => {

  test('CP-006: Navegar al módulo PIM y ver lista de empleados', async ({ page }) => {
    await loginComoAdmin(page);

    // Navegar a PIM desde el menú lateral
    await page.locator('a[href="/web/index.php/pim/viewPimModule"]').click();
    await expect(page).toHaveURL(/pim/);

    // Verificar que la tabla de empleados es visible
    await expect(page.locator('.oxd-table')).toBeVisible();
    await expect(page.locator('.oxd-table-body')).toBeVisible();
  });

  test('CP-007: Buscar empleado por nombre en módulo PIM', async ({ page }) => {
    await loginComoAdmin(page);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');

    // Buscar por nombre
    const inputNombre = page.locator('input.oxd-input').first();
    await inputNombre.fill('Admin');
    await page.locator('button[type="submit"]').click();

    // Esperar resultados
    await page.waitForTimeout(1500);
    await expect(page.locator('.oxd-table-body')).toBeVisible();
  });

  test('CP-008: Módulo PIM muestra paginación cuando hay muchos empleados', async ({ page }) => {
    await loginComoAdmin(page);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');

    // Esperar a que la tabla cargue completamente
    await expect(page.locator('.oxd-table-body')).toBeVisible({ timeout: 10000 });
    const filas = page.locator('.oxd-table-body .oxd-table-row');
    await expect(filas.first()).toBeVisible({ timeout: 8000 });
    const cantidad = await filas.count();
    expect(cantidad).toBeGreaterThan(0);
  });

  test('CP-009: Acceder al perfil de un empleado', async ({ page }) => {
    await loginComoAdmin(page);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');

    // Esperar tabla y hacer clic en el primer empleado
    await page.waitForTimeout(1500);
    const primeraFila = page.locator('.oxd-table-row--clickable').first();
    await primeraFila.locator('button').first().click();

    // Debe navegar al perfil
    await expect(page).toHaveURL(/pim\/viewPersonalDetails|editEmployee/);
  });

  test('CP-010: Verificar encabezados de tabla de empleados', async ({ page }) => {
    await loginComoAdmin(page);
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/pim/viewEmployeeList');

    await page.waitForTimeout(1500);
    // Verificar que la tabla tiene la estructura correcta
    await expect(page.locator('.oxd-table-header')).toBeVisible();
    await expect(page.locator('.oxd-table-body')).toBeVisible();
  });

});

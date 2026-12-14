import { test, expect } from "@playwright/test";

const BASE_URL = "https://practicesoftwaretesting.com";

test.beforeEach(async ({ page }) => {
  await page.goto(BASE_URL);
});

// TS-UI-01 - Abrir página principal
test("TS-UI-01 - La página principal carga correctamente", async ({ page }) => {
  await expect(page).toHaveTitle(/Practice|Toolshop/i);

  await expect(
    page.locator('[data-test="product-name"]').first(),
  ).toBeVisible();

  console.log("TS-UI-01: Página principal cargada correctamente");
});

// TS-UI-02 - Buscar producto
test("TS-UI-02 - Buscar producto", async ({ page }) => {
  // Ingresar el producto que queremos buscar
  await page.locator('[data-test="search-query"]').fill("Pliers");

  // Ejecutar la búsqueda
  await page.locator('[data-test="search-submit"]').click();

  // Esperar a que aparezcan los resultados
  await expect(
    page.locator('[data-test="product-name"]').first(),
  ).toBeVisible();

  // Obtener los nombres de los productos
  const products = await page
    .locator('[data-test="product-name"]')
    .allTextContents();

  console.log("Productos encontrados:", products);

  // Validar que existan resultados
  expect(products.length).toBeGreaterThan(0);

  // Validar que al menos un resultado coincida con la búsqueda
  const matchingProducts = products.filter((product) =>
    product.toLowerCase().includes("pliers"),
  );

  expect(matchingProducts.length).toBeGreaterThan(0);

  console.log("Productos relacionados con Pliers:", matchingProducts);

  console.log("TS-UI-02: Búsqueda completada correctamente");
});

// TS-UI-03 - Filtrar por categoría
test("TS-UI-03 - Filtrar productos por categoría", async ({ page }) => {
  await page.locator('[data-test="nav-categories"]').click();

  await page.locator('[data-test="nav-hand-tools"]').click();

  await expect(page).toHaveURL(/category\/hand-tools/);

  await expect(
    page.locator('[data-test="product-name"]').first(),
  ).toBeVisible();

  const products = await page
    .locator('[data-test="product-name"]')
    .allTextContents();

  console.log("Productos de Hand Tools:", products);

  expect(products.length).toBeGreaterThan(0);

  console.log("TS-UI-03: Filtro por categoría aplicado correctamente");
});

// TS-UI-04 - Iniciar sesión correctamente

// TS-UI-04 - Iniciar sesión correctamente
test("TS-UI-04 - Iniciar sesión correctamente", async ({ page }) => {
  await page.goto("https://practicesoftwaretesting.com/");

  // Abrir formulario de login
  await page.locator('a[href="/auth/login"]').click();

  await expect(page).toHaveURL(/auth\/login/);

  // Ingresar credenciales válidas de Customer 2
  await page
    .locator('[data-test="email"]')
    .fill("customer2@practicesoftwaretesting.com");

  await page.locator('[data-test="password"]').fill("welcome01");

  // Hacer clic en iniciar sesión
  await page.locator('[data-test="login-submit"]').click();

  // Esperar respuesta de la aplicación
  await page.waitForTimeout(3000);

  // Mostrar resultados en consola
  console.log("========== RESULTADO TS-UI-04 ==========");
  console.log("URL después del login:", page.url());

  // Validar inicio de sesión exitoso
  await expect(page).toHaveURL(/\/account/);

  console.log("TS-UI-04: Inicio de sesión completado correctamente");
});

// TS-UI-05 - Login con credenciales incorrectas
test("TS-UI-05 - Login con credenciales incorrectas", async ({ page }) => {
  // Acceder al formulario de login
  await page.locator('a[href="/auth/login"]').first().click();

  await expect(page).toHaveURL(/auth\/login/);

  // Ingresar credenciales incorrectas
  await page.locator('[data-test="email"]').fill("incorrecto@example.com");

  await page.locator('[data-test="password"]').fill("Incorrecta123");

  // Enviar formulario
  await page.locator('[data-test="login-submit"]').click();

  // Validar mensaje de error
  await expect(page.locator("body")).toContainText("Invalid email or password");

  const mensaje = await page.locator("body").innerText();

  console.log("========== RESULTADO TS-UI-05 ==========");
  console.log("URL:", page.url());
  console.log("Mensaje mostrado:", mensaje);

  console.log("TS-UI-05: Credenciales incorrectas rechazadas correctamente");
});

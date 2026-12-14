import { test, expect } from "@playwright/test";

test("TY-UI-01 - La página principal carga correctamente", async ({ page }) => {
  await page.goto("https://testyard.onrender.com/");

  await expect(page).toHaveTitle(/TestYard/i);
});

test("TY-UI-02 - Completar formulario correctamente", async ({ page }) => {
  await page.goto("https://testyard.onrender.com/practice/inputs");

  // Completar información personal
  await page.getByRole("textbox", { name: "First name *" }).fill("Lola");
  await page.getByRole("textbox", { name: "Email *" }).fill("lola@gmail.com");
  await page.getByRole("textbox", { name: "Phone *" }).fill("9988007766");
  await page.getByRole("textbox", { name: "Last name" }).fill("Sanchez");
  await page
    .getByRole("textbox", { name: "min 8 characters" })
    .fill("lola1234");
  await page.getByRole("spinbutton", { name: "Age *" }).fill("18");
  await page.getByRole("textbox", { name: "Address" }).fill("Costa Rica");

  // Seleccionar opciones
  await page.getByTestId("gender-female").check();
  await page.getByTestId("country").selectOption("Canada");
  await page.getByTestId("newsletter").check();
  await page.getByTestId("hobby-cooking").check();

  // Enviar formulario
  await page.getByTestId("submit").click();

  // Mostrar información en consola
  console.log("========== TY-UI-02 - FORMULARIO ==========");
  console.log("Nombre: Lola Sanchez");
  console.log("Email: lola@gmail.com");
  console.log("Teléfono: 9988007766");
  console.log("Edad: 18");
  console.log("País: Canada");
  console.log("Formulario enviado correctamente");
});

test("TY-UI-03 - Verificar que First name no sea obligatorio", async ({
  page,
}) => {
  await page.goto("https://testyard.onrender.com/practice/inputs");

  const firstName = page.getByRole("textbox", {
    name: "First name *",
  });

  const submitButton = page.getByTestId("submit");

  // Verificar que el campo esté vacío
  await expect(firstName).toHaveValue("");

  // Verificar si el campo es obligatorio
  const isRequired = await firstName.evaluate((element) => element.required);

  // Intentar enviar el formulario
  await submitButton.click();

  // Mostrar resultados
  console.log("========== TY-UI-03 - FORMULARIO VACÍO ==========");
  console.log("First name es obligatorio:", isRequired);
  console.log("Resultado esperado: false");

  // Validaciones
  expect(isRequired).toBe(false);
  await expect(firstName).toHaveValue("");

  console.log("Validación completada correctamente");
});

test("TY-UI-04 - Interactuar con dropdown", async ({ page }) => {
  await page.goto("https://testyard.onrender.com/practice/inputs");

  // Identificar el dropdown
  const countryDropdown = page.getByTestId("country");

  // Seleccionar un país
  await countryDropdown.selectOption("Canada");

  // Verificar que la opción quedó seleccionada
  await expect(countryDropdown).toHaveValue("Canada");

  // Mostrar resultado en consola
  console.log("========== TY-UI-04 - DROPDOWN ==========");
  console.log("País seleccionado: Canada");
  console.log("Dropdown funciona correctamente");
});

test("TY-UI-05 - Validar contenido dinámico", async ({ page }) => {
  await page.goto("https://testyard.onrender.com/practice/dynamic-loading");

  const startButton = page.getByRole("button", { name: "Start" }).first();

  const dynamicElement = page.getByRole("heading", {
    name: "Hello World!",
  });

  await expect(dynamicElement).toBeHidden();

  await startButton.click();

  await expect(dynamicElement).toBeVisible();

  console.log("========== TY-UI-05 - CONTENIDO DINÁMICO ==========");
  console.log("Botón Start presionado correctamente");
  console.log("Elemento Hello World! visible");
  console.log("Contenido dinámico cargado correctamente");
});

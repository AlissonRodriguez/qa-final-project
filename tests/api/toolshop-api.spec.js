import { test, expect } from "@playwright/test";

const BASE_URL = "https://api.practicesoftwaretesting.com";

test("TS-01 - Consultar lista de productos", async ({ request }) => {
  const response = await request.get(`${BASE_URL}/products`);

  const body = await response.json();

  console.log("\n========== TS-01 - CONSULTAR PRODUCTOS ==========");
  console.log("Status:", response.status());
  console.log("Cantidad de productos:", body.data?.length);
  console.log("Respuesta:", JSON.stringify(body, null, 2));

  expect(response.status()).toBe(200);
  expect(body.data).toBeInstanceOf(Array);
  expect(body.data.length).toBeGreaterThan(0);
});

test("TS-02 - Consultar categorías", async ({ request }) => {
  const response = await request.get(`${BASE_URL}/categories`);

  const body = await response.json();

  console.log("\n========== TS-02 - CONSULTAR CATEGORÍAS ==========");
  console.log("Status:", response.status());
  console.log("Cantidad de categorías:", body.length);
  console.log("Respuesta:", JSON.stringify(body, null, 2));

  expect(response.status()).toBe(200);
  expect(body).toBeInstanceOf(Array);
  expect(body.length).toBeGreaterThan(0);
});

test("TS-03 - Consultar marcas", async ({ request }) => {
  const response = await request.get(`${BASE_URL}/brands`);

  const body = await response.json();

  console.log("\n========== TS-03 - CONSULTAR MARCAS ==========");
  console.log("Status:", response.status());
  console.log("Cantidad de marcas:", body.length);
  console.log("Respuesta:", JSON.stringify(body, null, 2));

  expect(response.status()).toBe(200);
  expect(body).toBeInstanceOf(Array);
  expect(body.length).toBeGreaterThan(0);
});

test("TS-04 - Consultar un producto específico", async ({ request }) => {
  // Primero consultamos los productos para obtener un ID válido
  const productsResponse = await request.get(`${BASE_URL}/products`);

  expect(productsResponse.status()).toBe(200);

  const productsBody = await productsResponse.json();
  const productId = productsBody.data[0].id;

  // Consultamos el producto por su ID
  const response = await request.get(`${BASE_URL}/products/${productId}`);

  const body = await response.json();

  console.log("\n========== TS-04 - CONSULTAR PRODUCTO ESPECÍFICO ==========");
  console.log("ID del producto:", productId);
  console.log("Status:", response.status());
  console.log("Producto consultado:", JSON.stringify(body, null, 2));

  expect(response.status()).toBe(200);
  expect(body.id).toBe(productId);
  expect(body.name).toBeTruthy();
});

test("TS-05 - Validar autenticación con credenciales incorrectas", async ({
  request,
}) => {
  const invalidCredentials = {
    email: "usuario.incorrecto@example.com",
    password: "WrongPassword123!",
  };

  const response = await request.post(`${BASE_URL}/users/login`, {
    data: invalidCredentials,
  });

  const body = await response.json();

  console.log("\n========== TS-05 - AUTENTICACIÓN INCORRECTA ==========");
  console.log(
    "Credenciales enviadas:",
    JSON.stringify(
      { email: invalidCredentials.email, password: "********" },
      null,
      2,
    ),
  );
  console.log("Status:", response.status());
  console.log("Respuesta de error:", JSON.stringify(body, null, 2));

  expect(response.status()).toBe(401);
});

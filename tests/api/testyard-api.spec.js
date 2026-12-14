import { test, expect } from "@playwright/test";

test("Crear un usuario", async ({ request }) => {
  const userData = {
    name: "QA Student",
    job: "QA Engineer",
    email: `qa-${Date.now()}@example.com`,
  };

  const response = await request.post(
    "https://testyard.onrender.com/api/users",
    {
      headers: {
        "X-Sandbox": process.env.TESTYARD_SANDBOX_ID,
      },
      data: userData,
    },
  );

  const body = await response.json();

  console.log("\n========== CREAR USUARIO ==========");
  console.log("Datos enviados:", JSON.stringify(userData, null, 2));
  console.log("Status:", response.status());
  console.log("Usuario creado:", JSON.stringify(body, null, 2));

  expect(response.status()).toBe(201);
  expect(body).toBeTruthy();
});

test("Consultar lista de usuarios", async ({ request }) => {
  const response = await request.get(
    "https://testyard.onrender.com/api/users",
    {
      headers: {
        "X-Sandbox": process.env.TESTYARD_SANDBOX_ID,
      },
    },
  );

  const body = await response.json();

  console.log("\n========== LISTAR USUARIOS ==========");
  console.log("Status:", response.status());
  console.log("Cantidad de usuarios:", body.data?.length);
  console.log("Lista de usuarios:", JSON.stringify(body, null, 2));

  expect(response.status()).toBe(200);
  expect(body).toBeTruthy();
  expect(body.success).toBe(true);
  expect(body.data).toBeInstanceOf(Array);
});

test("Consultar un usuario específico", async ({ request }) => {
  // Crear usuario para obtener un ID válido
  const createResponse = await request.post(
    "https://testyard.onrender.com/api/users",
    {
      headers: {
        "X-Sandbox": process.env.TESTYARD_SANDBOX_ID,
      },
      data: {
        name: "QA Student GET",
        job: "QA Engineer",
        email: `qa-get-${Date.now()}@example.com`,
      },
    },
  );

  expect(createResponse.status()).toBe(201);

  const createdUser = await createResponse.json();
  const userId = createdUser.data.id;

  // Consultar usuario por ID
  const response = await request.get(
    `https://testyard.onrender.com/api/users/${userId}`,
    {
      headers: {
        "X-Sandbox": process.env.TESTYARD_SANDBOX_ID,
      },
    },
  );

  const body = await response.json();

  console.log("\n========== CONSULTAR USUARIO ==========");
  console.log("ID consultado:", userId);
  console.log("Status:", response.status());
  console.log("Respuesta:", JSON.stringify(body, null, 2));

  expect(response.status()).toBe(200);
  expect(body.success).toBe(true);
  expect(body.data).toBeTruthy();
  expect(body.data.id).toBe(userId);
  expect(body.data.name).toBe("QA Student GET");
  expect(body.data.job).toBe("QA Engineer");
});

test("Actualizar un usuario", async ({ request }) => {
  // Crear usuario para obtener un ID válido
  const createResponse = await request.post(
    "https://testyard.onrender.com/api/users",
    {
      headers: {
        "X-Sandbox": process.env.TESTYARD_SANDBOX_ID,
      },
      data: {
        name: "QA Student PATCH",
        job: "QA Engineer",
        email: `qa-patch-${Date.now()}@example.com`,
      },
    },
  );

  expect(createResponse.status()).toBe(201);

  const createdUser = await createResponse.json();
  const userId = createdUser.data.id;

  // Datos que se enviarán para actualizar
  const updateData = {
    job: "Senior QA Engineer",
  };

  const response = await request.patch(
    `https://testyard.onrender.com/api/users/${userId}`,
    {
      headers: {
        "X-Sandbox": process.env.TESTYARD_SANDBOX_ID,
      },
      data: updateData,
    },
  );

  const body = await response.json();

  console.log("\n========== ACTUALIZAR USUARIO ==========");
  console.log("ID actualizado:", userId);
  console.log("Datos enviados:", JSON.stringify(updateData, null, 2));
  console.log("Status:", response.status());
  console.log("Usuario actualizado:", JSON.stringify(body, null, 2));

  expect(response.status()).toBe(200);
  expect(body.success).toBe(true);
  expect(body.data.id).toBe(userId);
  expect(body.data.job).toBe("Senior QA Engineer");
});

test("Validar respuesta de error al crear un usuario sin datos obligatorios", async ({
  request,
}) => {
  const invalidData = {
    name: "",
    job: "",
  };

  const response = await request.post(
    "https://testyard.onrender.com/api/users",
    {
      headers: {
        "X-Sandbox": process.env.TESTYARD_SANDBOX_ID,
      },
      data: invalidData,
    },
  );

  const body = await response.json();

  console.log("\n========== VALIDAR ERROR DE CREACIÓN ==========");
  console.log(
    "Datos inválidos enviados:",
    JSON.stringify(invalidData, null, 2),
  );
  console.log("Status:", response.status());
  console.log("Respuesta de error:", JSON.stringify(body, null, 2));

  expect(response.status()).toBe(400);
  expect(body.success).toBe(false);
});

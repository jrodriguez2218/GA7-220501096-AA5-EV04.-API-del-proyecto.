# GA7-220501096-AA5-EV04. API del proyecto

Testing de la API del backend de **FinanzApp** con la herramienta **Postman**.

- **Programa:** Análisis y Desarrollo de Software (ADSO), SENA
- **Evidencia:** GA7-220501096-AA5-EV04. API del proyecto
- **Ficha:** 3186635
- **Aprendices:**
  - Johan Camilo Rodríguez Bautista
  - Juan David Salamanca Cristancho
  - Santiago Cepeda Fonseca
- **API probada:** la construida en la evidencia AA5-EV03 (Node.js + Express)

## Video del testing

Video con el testing de la API en Postman: https://youtu.be/7M4mzc9rEv4

## Contenido del repositorio

| Ruta | Descripción |
|---|---|
| `index.js` | Código de la API (servidor Express) |
| `package.json` | Dependencias del proyecto (`express`, `cors`) |
| `postman/FinanzApp_API.postman_collection.json` | Colección de Postman con las peticiones y las pruebas automáticas |
| `docs/ENDPOINTS.md` | Lista de los endpoints de la API con ejemplos |
| `docs/Documento_Pruebas_API_FinanzApp.docx` | Documento con las pruebas realizadas |
| `docs/pantallazos/` | Pantallazos del testing en Postman |

## Cómo ejecutar la API

Requisitos: Node.js 18 o superior.

```bash
npm install
npm start
```

El servidor queda disponible en `http://localhost:3000`.

## Endpoints

| Método | Endpoint | Descripción | Respuestas |
|---|---|---|---|
| GET | `/api/usuarios` | Lista los usuarios registrados | 200 |
| POST | `/api/transacciones` | Registra una transacción (ingreso o gasto) | 201 |
| GET | `/api/cuentas/{id}/saldo` | Consulta el saldo de una cuenta | 200, 404 |

El detalle con los cuerpos de petición y de respuesta está en [docs/ENDPOINTS.md](docs/ENDPOINTS.md).

## Pruebas con Postman

1. Iniciar la API con `npm start`.
2. En Postman: **Import** → seleccionar `postman/FinanzApp_API.postman_collection.json`.
3. Ejecutar cada petición con **Send** y revisar la pestaña **Test Results**, o ejecutar toda la colección con **Run collection**.

La colección usa la variable `baseUrl` (`http://localhost:3000`) y contiene 5 casos de prueba con 14 validaciones automáticas:

| Caso | Petición | Resultado esperado |
|---|---|---|
| CP-01 | GET `/api/usuarios` | 200, arreglo de usuarios con `id_usuario`, `nombre` y `correo` |
| CP-02 | POST `/api/transacciones` (ingreso) | 201, mensaje de éxito e `id_transaccion` |
| CP-03 | POST `/api/transacciones` (gasto) | 201, `id_transaccion` consecutivo |
| CP-04 | GET `/api/cuentas/101/saldo` | 200, cuenta 101 con `saldo_actual` |
| CP-05 | GET `/api/cuentas/999/saldo` | 404, "Cuenta no encontrada" |

**Resultado:** 5 de 5 peticiones y 14 de 14 validaciones aprobadas.

La colección también se puede ejecutar desde la terminal con Newman:

```bash
npx newman run postman/FinanzApp_API.postman_collection.json
```

## Evidencia del testing

Ejecución de la colección completa con el Collection Runner de Postman (14 pruebas aprobadas, 0 errores):

![Collection Runner](docs/pantallazos/runner_1.png)

![Collection Runner](docs/pantallazos/runner_2.png)

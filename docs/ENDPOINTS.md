# Endpoints de la API - FinanzApp

```text
ENDPOINTS DE LA API - FinanzApp (backend-finanzapp)
Evidencia GA7-220501096-AA5-EV04
==================================================

URL base (local): http://localhost:3000
Formato de datos: JSON
Arranque del servidor: npm install  y luego  node index.js

--------------------------------------------------
1. Obtener usuarios
--------------------------------------------------
Método:   GET
Endpoint: http://localhost:3000/api/usuarios
Body:     No aplica
Respuesta 200 OK:
[
  { "id_usuario": 1, "nombre": "Santiago", "correo": "santiago@gmail.com" }
]

--------------------------------------------------
2. Registrar transacción
--------------------------------------------------
Método:   POST
Endpoint: http://localhost:3000/api/transacciones
Header:   Content-Type: application/json
Body (ejemplo):
{
  "id_cuenta": 101,
  "tipo": "ingreso",
  "monto": 150000,
  "descripcion": "Pago de nómina"
}
Respuesta 201 Created:
{ "mensaje": "Transacción registrada con éxito", "id_transaccion": 1 }

--------------------------------------------------
3. Consultar saldo por ID de cuenta
--------------------------------------------------
Método:   GET
Endpoint: http://localhost:3000/api/cuentas/{id}/saldo
Ejemplo:  http://localhost:3000/api/cuentas/101/saldo
Parámetro de ruta: id (número de la cuenta)
Respuesta 200 OK:
{ "id_cuenta": 101, "saldo_actual": 450000 }
Respuesta 404 Not Found (cuenta inexistente, ej. /api/cuentas/999/saldo):
{ "mensaje": "Cuenta no encontrada" }
```

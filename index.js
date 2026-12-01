const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// Base de datos simulada en memoria
let usuarios = [{ id_usuario: 1, nombre: "Santiago", correo: "santiago@gmail.com" }];
let cuentas = [{ id_cuenta: 101, saldo_actual: 450000 }];
let transacciones = [];

// Servicio 1: Obtener usuarios (GET)
app.get('/api/usuarios', (req, res) => {
    res.status(200).json(usuarios);
});

// Servicio 2: Registrar transacción (POST)
app.post('/api/transacciones', (req, res) => {
    const { id_cuenta, tipo, monto, descripcion } = req.body;
    
    const nuevaTransaccion = { 
        id_transaccion: transacciones.length + 1, 
        id_cuenta, 
        tipo, 
        monto, 
        descripcion 
    };
    transacciones.push(nuevaTransaccion);

    res.status(201).json({
        mensaje: "Transacción registrada con éxito",
        id_transaccion: nuevaTransaccion.id_transaccion
    });
});

// Servicio 3: Consultar saldo por ID de cuenta (GET)
app.get('/api/cuentas/:id/saldo', (req, res) => {
    const id = parseInt(req.params.id);
    const cuenta = cuentas.find(c => c.id_cuenta === id);

    if (cuenta) {
        res.status(200).json(cuenta);
    } else {
        res.status(404).json({ mensaje: "Cuenta no encontrada" });
    }
});

// Arrancar servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Servidor FinanzApp corriendo en http://localhost:${PORT}`);
});
// Importar librerías
const express = require("express");
const mongoose = require("mongoose");
const Usuario = require("./models/Usuario");

// Crear aplicación Express
const app = express();

// Permitir recibir JSON
app.use(express.json());

// Conexión a MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/autenticacion")
    .then(() => {
        console.log("Conectado a MongoDB");
    })
    .catch((error) => {
        console.log("Error de conexión:", error);
    });

/*
====================================
REGISTRO DE USUARIO
====================================
*/
app.post("/register", async (req, res) => {

    try {

        const { usuario, password } = req.body;

        // Verificar si el usuario ya existe
        const existe = await Usuario.findOne({ usuario });

        if (existe) {
            return res.status(400).json({
                mensaje: "El usuario ya existe"
            });
        }

        // Crear nuevo usuario
        const nuevoUsuario = new Usuario({
            usuario,
            password
        });

        await nuevoUsuario.save();

        res.status(201).json({
            mensaje: "Usuario registrado correctamente"
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error al registrar usuario"
        });
    }
});

/*
====================================
INICIO DE SESIÓN
====================================
*/
app.post("/login", async (req, res) => {

    try {

        const { usuario, password } = req.body;

        // Buscar usuario
        const usuarioEncontrado = await Usuario.findOne({
            usuario
        });

        if (!usuarioEncontrado) {
            return res.status(401).json({
                mensaje: "Error en la autenticación"
            });
        }

        // Validar contraseña
        if (usuarioEncontrado.password !== password) {

            return res.status(401).json({
                mensaje: "Error en la autenticación"
            });
        }

        // Acceso correcto
        res.status(200).json({
            mensaje: "Autenticación satisfactoria"
        });

    } catch (error) {

        res.status(500).json({
            mensaje: "Error del servidor"
        });
    }
});

// Ruta para listar usuarios
app.get("/usuarios", async (req, res) => {
    try {
        const usuarios = await Usuario.find();
        res.json(usuarios);
    } catch (error) {
        res.status(500).json({
            mensaje: "Error al obtener usuarios"
        });
    }
});

// Puerto del servidor
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Servidor ejecutándose en puerto ${PORT}`);
});

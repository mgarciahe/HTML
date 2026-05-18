const express = require('express');
const path = require('path');
const app = express();
const PORT = 4000;

// Middleware para servir archivos estáticos desde la carpeta "public"
app.use(express.static(path.join(__dirname, 'public')));

// Permite que express lea y procese los datos enviados a través de formularios HTML
app.use(express.urlencoded({ extended: true }));

// Ruta para manejar el formulario de contacto
app.post('/enviar_datos', (req, res) => {
    const { nombre, id } = req.body;
    console.log(`Nombre: ${nombre}, ID: ${id}`);
    res.send('Datos recibidos correctamente');
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

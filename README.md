const express = require('express');
const path = require('path');
const db = require('./db');

const app = express();
const PORT = 3000;


// middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


// RUTA PRINCIPAL
app.get('/', (req, res) => {

    res.sendFile(path.join(__dirname, 'views', 'index.html'));

});


// REGISTRAR ASISTENCIA
app.post('/asistencias', (req, res) => {

    const { nombre, correo } = req.body;

    console.log(`[SERVIDOR] Datos recibidos: ${nombre} - ${correo}`);

    const querySQL = `
        INSERT INTO asistentes(nombre, correo)
        VALUES (?, ?)
    `;

    db.query(querySQL, [nombre, correo], (err, results) => {

        if(err){
            console.error('Error al insertar datos:', err);

            return res.status(500).send('Error al registrar asistencia');
        }

        console.log(`[DB] Registro guardado con éxito. ID: ${results.insertId}`);

        res.send(`
            <!DOCTYPE html>

            <html lang="es">

            <head>
                <meta charset="UTF-8">
                <title>Registro Exitoso</title>
            </head>

            <body>

                <h1>¡Asistencia registrada con éxito!</h1>

                <p>
                    El usuario <strong>${nombre}</strong>
                    fue registrado correctamente.
                </p>

                <a href="/">Volver al inicio</a>

                <br><br>

                <a href="/asistencias">
                    Ver asistentes
                </a>

            </body>

            </html>
        `);

    });

});


// MOSTRAR ASISTENCIAS
app.get('/asistencias', (req, res) => {

    console.log('[SERVIDOR] Consultando asistentes...');

    const querySQL = `
        SELECT * FROM asistentes ORDER BY id
    `;

    db.query(querySQL, (err, resultado) => {

        if(err){

            console.error('Error al consultar DB:', err);

            return res.status(500).send(`
                <h1>Error al recuperar información</h1>
            `);

        }

        let filasHTML = '';

        resultado.forEach((asistente) => {

            filasHTML += `
                <tr>

                    <td>${asistente.id}</td>

                    <td>${asistente.nombre}</td>

                    <td>${asistente.correo}</td>

                </tr>
            `;

        });

        if(resultado.length === 0){

            filasHTML = `
                <tr>
                    <td colspan="3">
                        No hay asistentes registrados
                    </td>
                </tr>
            `;
        }

        res.send(`
            <!DOCTYPE html>

            <html lang="es">

            <head>

                <meta charset="UTF-8">

                <title>Lista de Asistentes</title>

                <link rel="stylesheet" href="/css/estilo.css">

            </head>

            <body>

                <header>
                    <h1>Lista de Asistentes</h1>
                </header>

                <section>

                    <table>

                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Correo</th>
                        </tr>

                        ${filasHTML}

                    </table>

                    <br>

                    <a href="/">Volver al inicio</a>

                </section>

            </body>

            </html>
        `);

    });

});


// INICIAR SERVIDOR
app.listen(PORT, () => {

    console.log(`Servidor funcionando en http://localhost:${PORT}`);

});

<!DOCTYPE html>

<html lang="es">

<head>

    <meta charset="UTF-8">

    <title>EcoEventos | Registro</title>

    <link rel="stylesheet" href="/css/estilo.css">

</head>

<body>

    <header>

        <h1>Bienvenido a EcoEventos</h1>

        <h2>Registro de asistentes</h2>

    </header>

    <main>

        <section>

            <p>
                <strong>Asistencias registradas</strong>
            </p>

            <a href="/asistencias">
                Ver lista de asistentes
            </a>

        </section>

        <br>

        <section>

            <h3>Registrar nueva asistencia</h3>

            <form action="/asistencias" method="POST">

                <div>

                    <label for="nombre">
                        Nombre:
                    </label>

                    <input 
                        type="text"
                        id="nombre"
                        name="nombre"
                        required
                        placeholder="Ingrese nombre"
                    >

                </div>

                <br>

                <div>

                    <label for="correo">
                        Correo:
                    </label>

                    <input 
                        type="email"
                        id="correo"
                        name="correo"
                        required
                        placeholder="correo@gmail.com"
                    >

                </div>

                <br>

                <button type="submit">
                    Registrar asistencia
                </button>

            </form>

        </section>

    </main>

</body>

</html>

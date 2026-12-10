
const mysql = require("mysql2");
require("dotenv").config();

const configuracion = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT ? Number(process.env.DB_PORT) : undefined,
    ssl: {
        ca: process.env.DB_CA?.replace(/\\n/g, "\n"),
        rejectUnauthorized: true
    }
};

console.log("Revisión de variables MySQL:", {
    host: configuracion.host,
    user: configuracion.user,
    database: configuracion.database,
    port: configuracion.port,
    passwordConfigurada: Boolean(configuracion.password),
    certificadoConfigurado: Boolean(configuracion.ssl.ca)
});

const conexion = mysql.createConnection(configuracion);

conexion.connect((error) => {
    if (error) {
        console.error("Error al conectar con MySQL:", error);
        return;
    }

    console.log("Conexión a MySQL establecida correctamente");
});

module.exports = conexion;

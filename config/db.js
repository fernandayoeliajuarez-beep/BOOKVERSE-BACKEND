
const mysql = require("mysql2");
require("dotenv").config();

const configuracion = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    ssl: {
        ca: process.env.DB_CA?.replace(/\\n/g, "\n"),
        rejectUnauthorized: true
    }
};

const conexion = mysql.createConnection(configuracion);

conexion.connect((error) => {
    if (error) {
        console.error("Error al conectar con MySQL:", error.message);
        return;
    }

    console.log("Conexión a MySQL establecida correctamente");
});

module.exports = conexion;

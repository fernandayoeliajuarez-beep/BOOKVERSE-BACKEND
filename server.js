
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const clientesRoutes = require("./routes/clientes");
const librosRoutes = require("./routes/libros");

const app = express();

const origenesPermitidos = [
    "http://localhost:5173",
    ...(process.env.FRONTEND_URL || "")
        .split(",")
        .map((url) => url.trim())
        .filter(Boolean)
];

app.use(cors({
    origin: (origin, callback) => {
        if (!origin || origenesPermitidos.includes(origin)) {
            return callback(null, true);
        }

        return callback(new Error("Origen no permitido por CORS"));
    }
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.send("Backend de BOOKVERSE funcionando correctamente");
});

app.use("/clientes", clientesRoutes);
app.use("/libros", librosRoutes);

const PORT = process.env.PORT || 3001;

app.listen(PORT, "0.0.0.0", () => {
    console.log("Backend de BOOKVERSE ejecutándose correctamente");
    console.log(`Servidor escuchando en el puerto ${PORT}`);
});

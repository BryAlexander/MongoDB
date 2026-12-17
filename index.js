const { conexion } = require("./basedatos/conexion");
const express = require("express");
const cors = require("cors");

//inicializar app
console.log("App de node arrancada");

//conectar a la base de datos
conexion();

// Crear servidor node
const app = express();
const puerto = 3900;

//configurar cors
app.use(cors());

//convertir body a objeto js
app.use(express.json()); //recibir datos con content-type app/jason
app.use(express.urlencoded({ extended: true })); //form-urlencoded

//crear rutas
const rutas_articulo = require("./rutas/articulo");
//Cargo las rutas
app.use("/api", rutas_articulo);
// Rutas pruebas
app.get("/probando", (req, res) => {
  console.log("Se ha ejecutado el endpoint ");

  return res.status(200).json([
    {
      curso: "Master en react",
      autor: "alexander",
      autor: "victorroblesweb.es/master-react",
    },
    {
      curso: "Master en react",
      autor: "alexander",
      autor: "victorroblesweb.es/master-react",
    },
  ]);
});
//crear servidor y escuchar peticiones http
app.listen(puerto, () => {
  console.log("Servidor corriendo en el puerto " + puerto);
});

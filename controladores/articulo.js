const validator = require("validator");
const Articulo = require("../modelos/Articulo");
const prueba = (req, rest) => {
  return rest.status(200).json({
    mensaje: "Soy una accion de prueba de mi controlador de articulos",
  });
};
const curso = (req, res) => {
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
};
const crear = (req, res) => {
  //recoger los parametros por post o guardar
  let parametros = req.body;
  //validar datos
  try {
    let validar_titulo =
      !validator.isEmpty(parametros.titulo) &&
      validator.isLength(parametros.titulo, { min: 5, max: undefined });
    let validar_contenido = !validator.isEmpty(parametros.contenido);

    if (!validar_titulo || !validar_contenido) {
      throw new Error("No se ha validado la informacion!!");
    }
  } catch (error) {
    return res.status(400).json({
      status: "error",
      mensaje: "faltan datos por enviar ",
    });
  }

  //crear el objeto a guardar
  const articulo = new Articulo(parametros);
  // asignar valores a objeto basado en el modelo(manual o automatico)
  //guardar el articulo en la base de datos
  articulo.save().then((error, articuloGuardado) => {
    if (error || !articuloGuardado) {
      return res.status(200).json({
        status: "success",
        articulo: articuloGuardado,
        mensaje: "Articulo creado con exito",
      });
    }
    //devolver resultado
    return res.status(400).json({
      status: "error",
      mensaje: "No se a guardado el articulo  ",
    });
  });
};
module.exports = {
  prueba,
  curso,
  crear,
};

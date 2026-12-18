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
const crear = async (req, res) => {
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
  try {
    const articuloGuardado = await articulo.save();

    return res.status(200).json({
      status: "success",
      articulo: articuloGuardado,
      mensaje: "Articulo creado con exito",
    });
  } catch (error) {
    return res.status(400).json({
      status: "error",
      mensaje: "No se ha guardado el articulo",
    });
  }
};
const listar = async (req, res) => {
  try {
    const articulos = await Articulo.find({})
      .sort({ fecha: -1 })
      .limit(3)
      .exec();

    if (articulos.length === 0) {
      return res.status(404).json({
        status: "error",
        mensaje: "No se han encontrado los articulos",
      });
    }

    return res.status(200).send({
      status: "success",
      contador: articulos.length,
      articulos,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      mensaje: "Error al consultar los articulos",
    });
  }
};

const uno = async (req, res) => {
  let id = req.params.id;

  try {
    const articulo = await Articulo.findById(id);

    if (!articulo) {
      return res.status(404).json({
        status: "error",
        mensaje: "No se ha encontrado el articulo",
      });
    }

    return res.status(200).json({
      status: "success",
      articulo,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      mensaje: "Error al buscar el articulo",
    });
  }
};
const borrar = async (req, res) => {
  let articulo_id = req.params.id;
  try {
    const articuloBorrado = await Articulo.findOneAndDelete({
      _id: articulo_id,
    });
    if (!articuloBorrado) {
      return res.status(400).json({
        status: "Error",
        mensaje: "no se ha encontrado el articulo",
      });
    }
    return res.status(200).json({
      status: "success",
      articuloBorrado,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      mensaje: "Error al eliminar el articulo",
    });
  }
};

const actualizar = async (req, res) => {
  let articuloActualizado_id = req.params.id;
  try {
    const articuloActualizado = await Articulo.findOneAndUpdate(
      { _id: articuloActualizado_id },
      req.body,
      {
        returnDocument: "after",
        runValidators: true,
      },
    );
    if (!articuloActualizado) {
      return res.status(400).json({
        status: "Error",
        mensaje: "no se ha encontrado el articulo",
      });
    }
    return res.status(200).json({
      status: "success",
      articuloActualizado,
    });
  } catch (error) {
    return res.status(500).json({
      status: "error",
      mensaje: "Error al actualizar el articulo",
    });
  }
};
module.exports = {
  prueba,
  curso,
  crear,
  listar,
  uno,
  borrar,
  actualizar,
};

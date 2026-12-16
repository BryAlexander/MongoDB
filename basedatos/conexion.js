const mongoose = require("mongoose");

const conexion = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/mi_blog");

    //Parametros dentro de objeto en caso de aviso
    //useNewUrlParser: true
    //useUnifiedTopology: true
    //UseCreateIndex: tru

    console.log("Conectado correctamente a la base de datos Mi blog");
  } catch (error) {
    console.log(error);
    throw new Error("No se ha podido conectar a la base de datps");
  }
};

module.exports = {
  conexion,
};

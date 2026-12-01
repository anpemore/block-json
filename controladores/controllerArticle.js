
const validator = require("validator");

const Articulo = require("../modelos/Articulo");

const prueba=(req, res)=>{

    return res.status(200).json({
         mensaje:"soy una accion de prueba en el controlador"
    });
}

const cursos=(req, res)=>{
     
     console.log("Se ha ejecutado el endpoint cursos");
    
     return res.status(200).json([{

         Curoso:"C++ y Java",
         autor:"Angel Ramon Perez",
         fecha:"28/11/2026",

      },
      {
         Curoso:"Css y javaScript",
         autor:"Angel Ramon Perez",
         fecha:"28/11/2026",

      },
      {
         Curoso:"Angular y Github",
         autor:"Angel Ramon Perez",
         fecha:"28/11/2026",

      },

     ]);
};

const crear=async (req, res)=>{
               //Recojer parametros por post
               let parametros= req.body;
               //validar datos
               try{

                    let validar_titulo = !validator.isEmpty(parametros.titulo) && 
                         validator.isLength(parametros.titulo,{min:5, max:undefined});

                    let validar_contenido = !validator.isEmpty(parametros.contenido);

                    if(!validar_titulo || !validar_contenido){
                         throw new Error("la informacion no se a validado");
                    }
               }
               catch(error){

                    return res.status(400).json({
                         status: "error",
                         mensaje: "faltan datos por enviar"
                    });
               }
               //crear el objeto a guardar

                const articulo = new Articulo(parametros);

               try {
                    const articuloGuardado = await articulo.save();

                    return res.status(201).json({
                         mensaje: "Artículo guardado exitosamente",
                         articulo: articuloGuardado
                    });

               } 
               catch (error) {

                    return res.status(400).json({
                         mensaje: "Error al guardar el artículo",
                         error: error.message
                   });

               }
   
};

const listar = async (req, res) => {
    try {
        const articulos = await Articulo.find();

        return res.status(200).json({
            status: "success",
            articulos: articulos
        });

    } catch (error) {
        return res.status(500).json({
            status: "error",
            mensaje: "Error al listar los articulos",
            error: error.message
        });
    }
};

module.exports={
     prueba,
     cursos,
     crear,
     listar
}
const { use } = require("react");
const{conexion} = require("./basedatos/conexion");
const express=require("express");
const cors=require("cors");

//inicializar app
console.log("App de node arrancada")

//conexion a la base de datos
conexion();

//Crear servidor Node
const app = express();
const puerto=3900;

//configurar el cors
app.use(cors());


// convertir body a objeto js

app.use(express.json()); //recibir datos con content-type app/json desde posman
app.use(express.urlencoded({extended: true}));//x-www-form-urlencoded

//RUTAS
   const rutasArticles = require('./rutas/articleRuta');
   app.use("/api",rutasArticles);


//crear rutas de pruebas
app.get("/probando",(req, res) => {
     
     console.log("Se a ejecutado el endpoint probando")
      
      return res.status(200).json([{
         Curoso:"Html y javaScript",
         autor:"Angel Ramon Perez",
         fecha:"28/11/2026",

      },
      {
         Curoso:"Html y javaScript",
         autor:"Angel Ramon Perez",
         fecha:"28/11/2026",

      },
  ] );
});

app.listen((puerto), ()=> {
     console.log("servidor corriendo en el puerto "+puerto)
});
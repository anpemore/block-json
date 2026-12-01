const express = require("express");
const router = express.Router();

const ArticleController = require("../controladores/controllerArticle");

//rutas de prueba
router.get("/ruta-de-prueba",ArticleController.prueba);
router.get("/cursos",ArticleController.cursos);
router.post("/guardar",ArticleController.crear);
router.get("/listar",ArticleController.listar);

module.exports=router;

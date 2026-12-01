const mongoose =require("mongoose");
const conexion=async()=>{
     try{
         await mongoose.connect("mongodb://localhost:27017/mi_block");
         console.log("conexion exitosa")
      }
     catch(error){
         console.log(error);
         throw new Error("No se logro la conexion con la base de datos");
     }
}
module.exports={
    conexion
}
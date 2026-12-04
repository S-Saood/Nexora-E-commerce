// import express from "express"
// import productModel from "../models/product.model.js"
// import {createProductValidator} from "../validator/product.validator.js"
// import {createproduct, readAllProducts, readSingleProduct, editProduct, deleteProduct} from "../controller/product.controller.js"
// import {authenticate} from "../middlewear/auth.middlewear.js"



// const router = express.Router()


// /*
// create the product data in DB, and images will be saved in imagekit*/

// //create product
// router.post("/create",  authenticate, (req, res, next)=>{
//   if(res.user.role !== "seller"){
//     return res.status(403).json({
//       message: "user is not authoriz e to creata products"
//     })
//   }
//   next()
// }, createproduct)




// //read all products
// router.get("/readAll", readAllProducts)




// //read single products
// router.get("/readSingleProduct", readSingleProduct)





// //delelte product

// router.delete("/deleteProduct", deleteProduct)





// //edit product
// router.put("/editProduct", editProduct)



// ``


// export default router;
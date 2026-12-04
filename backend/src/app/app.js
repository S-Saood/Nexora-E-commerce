import express from "express"
import connectDb from "../config/db.js"
import authRouter from "../routes/auth.routes.js"
// import productRouter from "../routes/product.routes.js"
import cookieParser from "cookie-parser"





const app = express()
app.use(express.json())
app.use(cookieParser())

await connectDb()


//for authentication 
app.use("/api/auth", authRouter)



//for product
// app.use("/api/product", productRouter)



export default app
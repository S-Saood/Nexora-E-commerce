import express from "express"
import {registerValidator, loginValidator} from "../validator/auth.validator.js"
import {register, login, refresh, getMe, logout} from "../controller/auth.controller.js"
import {authenticate} from "../middlewear/auth.middlewear.js"



const router = express.Router()


router.get("/test", (req, res)=>{
  res.status(200).json({
    success : true,
    message : "hello world"
  })
})





//register: POST/api/auth/regsiter
// name, email, passwordHash
router.post("/register", registerValidator, register)




//login: api POST/api/auth/login
// name, email, passwordHash
router.post("/login", loginValidator, login)





//refresh: POST/api/auth/refresh
router.post("/refresh", refresh)






//getMe: Get/api/auth/getMe
router.get("/me", authenticate, getMe)
export default router






//logout: POST/api/auth/logout
router.post("/logout", logout)

import  Router from "express";
import authController from "../Controllers/authController.js";
 import { check } from "express-validator";
// import authMiddleware from "../middlewaree/authMiddleware.js";
const router = new Router()

router.post("/registration" , 
    check("login" , "Логин пользователя не может быть пустым").notEmpty().trim() ,
    check("password" , "Пароль должен быть больше 6 символов и меньше 10 символов ").isLength({min: 6   ,max:10}), authController.registration)
router.post("/login" , authController.login)


// router.post("/login")
// router.get("/myprofile")
// router.get("/users")

export default router;
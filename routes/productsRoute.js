import Router from "express";
import ProductController from "../Controllers/ProductController.js";

const router = new Router()

router.post("/addproduct" , ProductController.create)



export default router;
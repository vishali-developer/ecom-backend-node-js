import express from "express";
const ProductRouter = express.Router();
import { AddProduct, UpdateProduct, DeleteProduct, GetAllProducts } from "../Controller/Product.Controller.js";
import { AuthenticateToken } from "../Middleware/User.Middleware.js";

ProductRouter.post("/add-product", AddProduct);
ProductRouter.delete("/delete-product/:id", DeleteProduct);
ProductRouter.put("/update-product/:id", UpdateProduct);
ProductRouter.get("/get-all-products", AuthenticateToken,  GetAllProducts);




export default ProductRouter;
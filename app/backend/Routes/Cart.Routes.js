import express from "express";
import { AddCart , GetCart ,DeleteCart , UpdateCart } from "../Controller/Cart.Controller.js";
import { AuthenticateToken } from "../Middleware/User.Middleware.js";
const CartRouter = express.Router();

CartRouter.post("/add-to-cart", AuthenticateToken ,  AddCart);
CartRouter.get("/get-all-carts", AuthenticateToken ,  GetCart);
CartRouter.delete("/delete-from-cart", AuthenticateToken ,  DeleteCart);
CartRouter.put("/update-cart", AuthenticateToken ,  UpdateCart);



export default CartRouter;

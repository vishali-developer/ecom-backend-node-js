import express from 'express';
import { UserDetailsCheckAndOrderCreated, PaymentCheckAndConfirmOrder , GetOrderDetails , DeleteOrder , UpdateOrderStatus} from '../Controller/Order.Controller.js'; 
import { AuthenticateToken } from '../Middleware/User.Middleware.js';
const OrderRouter = express.Router();



OrderRouter.post("/buy-product", AuthenticateToken, UserDetailsCheckAndOrderCreated);
OrderRouter.post("/payment-check-and-confirm-order", AuthenticateToken, PaymentCheckAndConfirmOrder);
OrderRouter.get("/get-order-details", AuthenticateToken , GetOrderDetails);
OrderRouter.delete("/delete-order", AuthenticateToken , DeleteOrder);   
OrderRouter.put("/update-order-status", AuthenticateToken , UpdateOrderStatus);


export default OrderRouter; 
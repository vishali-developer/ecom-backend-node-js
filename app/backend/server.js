import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import AuthRouter from "./Routes/User.Route.js";
import ProductRouter from "./Routes/Product.Route.js";
import CartRouter from "./Routes/Cart.Routes.js";
import OrderRouter from "./Routes/Order.Route.js";
import connectDB from "./Config/dbConnection.js";
dotenv.config();
const app = express();
app.use(cors(
    {
        origin: "http://localhost:5173",
        methods: ["GET", "POST", "PUT", "DELETE"],
        credentials: true
    }
));
app.use(express.json());
app.use("/user", AuthRouter);
app.use("/product", ProductRouter);
app.use("/cart", CartRouter);
app.use("/order" , OrderRouter);
app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));


app.get("/", (req, res) => {
    return res
        .status(200)
        .json({
            message: "Home Page",
            success: true,
            users: [{
                username: "Vishali",
                email: "vishali8662912@gmail.com",
                password: "00000000"
            }, {
               username:"new user",
               email:"newuser@gmail.com",
               password:"00000000" 
            }]
        });
});

app.listen(process.env.PORT || 2100, () => {
    console.log(`Server runnning on the ${process.env.PORT}`);
    connectDB();
})
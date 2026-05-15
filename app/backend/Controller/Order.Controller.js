import SignupModel from "../Models/User.Model.js";
import ProductModel from "../Models/Product.Model.js";
import OrderModel from "../Models/Order.Model.js";


// Check User Details are fill or not on the Database and then buy product
const UserDetailsCheckAndOrderCreated = async (req, res) => {
    try {
        const userId = req.user.id;
        const { product, quantity } = req.body;
        console.log(userId);
        if (!userId) {
            return res.status(404).json({ message: "Invalid User", success: false });
        }
        // Check User Details are fill or not on the Database and then buy product
        const userDetails = await SignupModel.findById(userId);
        const productDetails = await ProductModel.findById(product);
        console.log(userDetails, productDetails);
        const OrderConfirm = await OrderModel.create({ user_id: userId, product_id: product, quantity: quantity, total_price: productDetails.prod_price * quantity, user_data: userDetails , product_data: productDetails });
        await OrderConfirm.save();
        if (!userDetails.address === "" || !userDetails.phoneno === "" || !userDetails.city === "" || !userDetails.state === "" || !userDetails.country === "" || !userDetails.postalcode === "" || !userDetails.fname === "" || !userDetails.address2 === "" || !userDetails.altphoneno === "") {
            return res.status(404).json({ message: "User Details Not Found", success: false });
        }
        return res.status(200).json({ message: "Order Created Successfully", success: true, userId: userId, productId: product, quantity: quantity });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error", success: false });
    }
}



// After the payment check and confirm the order
const PaymentCheckAndConfirmOrder = async (req, res) => {
    try {
        const userId = req.user.id;
        const { product, quantity } = req.body;
        const { cod } = req.body;
        if (!cod) {
            return res.status(404).json({ message: "Payment Not Found", success: false });
        }
        const userDetails = await SignupModel.findById(userId);
        const productDetails = await ProductModel.findById(product);
        console.log(userDetails, productDetails);
        const PlacedOrder = await OrderModel.findOneAndUpdate({ user_id: userId, product_id: product}, { payment_method : cod, order_status: "placed" });
        return res.status(200).json({ message: "Order Placed Successfully", success: true , PlacedOrder });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error", success: false });
    }
}


// Get The Placed Order Details 
const GetOrderDetails = async (req, res) => {
    try {
        const userId = req.user.id;
        if (!userId) {
            return res.status(404).json({ message: "Invalid User", success: false });
        }
        const orderDetails = await OrderModel.find({ user_id: userId }).populate("product_id");
        return res.status(200).json({ message: "Order Fetched Successfully", success: true, orderDetails });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error", success: false });
    }
}

//Delete the pending & placed Order
const DeleteOrder = async (req, res) => {
    try {
        const userId = req.user.id;
        if (!userId) {
            return res.status(404).json({ message: "Invalid User", success: false });
        }
        const orderDetails = await OrderModel.findOneAndDelete({ user_id: userId }).populate("product_id");
        return res.status(200).json({ message: "Order Deleted Successfully", success: true, orderDetails });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error", success: false });
    }
}

// Update the Order Status as Per Order Shipping, Delivered & Cancelled
const UpdateOrderStatus = async (req, res) => {
    try {
        const userId = req.user.id;
        const { status } = req.body; 
        if (!userId) {
            return res.status(404).json({ message: "Invalid User", success: false });
        }
        await OrderModel.findOneAndUpdate({ user_id: userId }, { order_status: status });
        return res.status(200).json({ message: "Order Updated Successfully", success: true });
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal Server Error", success: false });
    }
}



export { UserDetailsCheckAndOrderCreated, PaymentCheckAndConfirmOrder, GetOrderDetails, DeleteOrder , UpdateOrderStatus };
import mongoose from "mongoose";

const orderSchema = mongoose.Schema({
    user_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "UserData",
        required: true
    },
    product_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ProductData",
        required: true
    },
    quantity: {
        type: Number,
        required: true
    },
    order_date: {
        type: Date,
        default: Date.now
    },
    total_price: {
        type: Number,
        required: true
    },
    user_data: {
        type: Array,
        required: true
    },
    product_data: {
        type: Array,
        required: true
    },
    payment_method: {
        type: String,
        required: false
    },
    order_status: {
        type: String,
        default: "Pending"
    }
});


const OrderModel = mongoose.model("OrderData", orderSchema);
export default OrderModel;
import mongoose from "mongoose";

const cartSchema = mongoose.Schema({
  user_id:{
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
  }
});


const CartModel = mongoose.model("CartData", cartSchema);
export default CartModel;
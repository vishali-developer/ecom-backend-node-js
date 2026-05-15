import CartModel from "../Models/Cart.Model.js";

const AddCart = async (req, res) => {
  try {
    const { productId , quantity } = req.body;
    const userId = req.user.id;
    console.log(productId, quantity ,userId);
    if(!productId || !quantity){
      return res.status(400).json({ message: "Product Id and Quantity is required", success: false });
    }
    if(!userId){
      return res.status(400).json({ message: "User Id is required", success: false });
    }
    const cart = await CartModel.create({ product_id:productId, user_id:userId, quantity });
    await cart.save();
    return res.status(201).json({ message: "Cart Added Successfully", success: true });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error", success: false });
  }
}



const GetCart = async (req, res) => {
 try {
  const userId =  req.user.id;
  if(!userId){
    return res.status(400).json({ message: "User Id is required", success: false });
  }
  const cart = await CartModel.find({ user_id: userId }).populate("product_id");
  return res.status(200).json({ message: "Cart Fetched Successfully", success: true , cart });
 } catch (error) {
  console.log(error);
    return res.status(500).json({ message: "Internal Server Error", success: false });
 }
}


const DeleteCart = async (req, res) => {
  try {
    const { productId } = req.body; 
    const userId = req.user.id;
     if(!productId){
      return res.status(400).json({ message: "Product Id is required", success: false });
    }
    if(!userId){
      return res.status(400).json({ message: "User Id is required", success: false });
    }
     const cart = await CartModel.findOneAndDelete({ product_id:productId, user_id:userId });
     return res.status(200).json({ message: "Deleted Cart Successfully", success: true });
  } catch (error) {
    console.log(error);
    return res.status(500).json({ message: "Internal Server Error", success: false });
  }
}


const UpdateCart = async(req, res) => {
  try {
    const { productId , quantity } = req.body;
    const userId = req.user.id;
    if(!productId || !quantity){
      return res.status(400).json({ message: "Product Id and Quantity is required", success: false });
    }
    if(!userId){
      return res.status(400).json({ message: "User Id is required", success: false });
    }
    const cart = await CartModel.findOneAndUpdate({ product_id:productId, user_id:userId }, { quantity });
    return res.status(200).json({ message: "Cart Updated Successfully", success: true });
  } catch (error) {
     console.log(error);
    return res.status(500).json({ message: "Internal Server Error", success: false });
  }
}

export { AddCart , GetCart , DeleteCart , UpdateCart};
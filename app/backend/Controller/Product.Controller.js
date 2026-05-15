import ProductModel from "../Models/Product.Model.js"

// Add Product Controller
const AddProduct = async (req, res) => {
   try {
     const { prod_name, prod_desc, prod_price, prod_images, prod_category, prod_brand, prod_color, prod_stock, prod_ratings, prod_reviews } = req.body;
     if(!prod_name || !prod_desc || !prod_price || !prod_images || !prod_category || !prod_brand || !prod_color || !prod_stock || !prod_ratings || !prod_reviews) {
       return res.status(400).json({ 
        message: "All fields are required", 
        success: false
       });
     }
     const newProduct = new ProductModel({
        prod_name, 
        prod_desc, 
        prod_price, 
        prod_images, 
        prod_category, 
        prod_brand, 
        prod_color, 
        prod_stock, 
        prod_ratings, 
        prod_reviews
     });
     await newProduct.save();
     return res.status(201).json({ 
        message: "Product Added Successfully", 
        success: true 
       });
   } catch (error) {
    console.log(error);
    return res.status(500).json({
        message: "Server Error", 
        success: false
    })
   }
}


// Delete Product Controller
const DeleteProduct = async (req , res) => {
    try {
        const { id } = req.params;
        const product = await ProductModel.findById(id);
        if(!product){
            return res.status(404).json({
                message: "Product Not Found", 
                success: false
            })
        }
        await ProductModel.findByIdAndDelete(id);   
        return res.status(200).json({
            message: "Product Deleted Successfully", 
            success: true
        })
    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            success: false
        })
    }
}


// Update Product Controller ( if you want to update only some fields then you can use this controller )
const UpdateProduct =async (req, res) => {
    try {
        const { id } = req.params;
        const { prod_name, prod_desc, prod_price, prod_images, prod_category, prod_brand, prod_color, prod_stock, prod_ratings, prod_reviews } = req.body;
        const product = await ProductModel.findById(id);
        if(!product){
            return res.status(404).json({
                message: "Product Not Found", 
                success: false
            });
        }
        const updatedProduct = await ProductModel.findByIdAndUpdate(id, { $set: req.body }, { new: true });
        return res.status(200).json({
            message: "Product Updated Successfully", 
            success: true,
            data: updatedProduct
        });
    } catch (error) {
        return res.status(500).json({
            message: "Server Error",
            success: false
        });
    }
}


// Get All Products Controller and Filtering, Sorting, Pagination can be implemented in this Controller but for now i am just fetching all products without any filtering , sorting and pagination
const GetAllProducts = async (req, res) => {
    try {
        const products = await ProductModel.find().lean();
        return res.status(200).json({
            message: "Products Fetched Successfully", 
            success: true,
            data: products
        });
    } catch (error) {
        console.log(error);
        return res.status(500).json({
            message: "Server Error", 
            success: false
        })
    }
}


export { AddProduct, DeleteProduct, UpdateProduct, GetAllProducts };
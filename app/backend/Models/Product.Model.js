import mongoose from "mongoose";

const ProductSchema = mongoose.Schema({
    prod_name:{
        type:String,
        require:true
    },
    prod_desc:[{
        type:String,
        require:true
    }],
    prod_price:{
        type:Number,
        require:true
    },
    prod_images: [{
        type: String,
        require: true
    }],
    prod_category:[{
        type:String, 
        require: true
    }],
    prod_brand:{
        type:String, 
        require: false
    },
    prod_color:[{
        type:String, 
        require: false
    }],
    prod_stock:{
        type:Number,
        require: true
    },
    prod_ratings:{
        type:String, 
        require: true
    },
    prod_reviews:{
        type:String, 
        require: false
    },
    },
    {
        timestamps: true
    })

const ProductModel = mongoose.model("ProductData", ProductSchema);
export default ProductModel;


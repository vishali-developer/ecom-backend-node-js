import axios from "axios";
import { useEffect, useState } from "react";


function Product() {
  const [products, setProducts] = useState([]);
  const fetchProducts = async () => {
     try {
      
       const response = await axios.get("http://localhost:2100/product/get-all-products", {
         headers: {
           "authorization": `${localStorage.getItem("token")}`
         }
       });
        console.log(response.data);
        const products = response.data.data;
        setProducts(products);
        console.log("Products Fetched Successfully");
     } catch (error) {
        console.log(error);
     }
  }
    

  useEffect(() => {
      fetchProducts();  
  }, []);
    return (
      <div className="w-full h-screen flex flex-col justify-center items-center">
        <h1>Products</h1>
        <div className="w-full h-auto flex flex-wrap justify-center items-center gap-4 mt-4">
          {products.map((product) => (
            <div key={product._id} className="w-50 h-auto flex flex-col justify-start items-start gap-2 p-4 border border-gray-300 rounded-lg shadow-lg">
              <img src={product.prod_images} alt="Product Image" className="w-80 h-auto object-cover rounded-lg" />
              <h2 className="text-lg font-semibold">{product.prod_name}</h2>
              <p className="text-sm text-gray-600">{product.prod_description}</p>
              <p className="text-sm text-gray-600">₹{product.prod_price}</p>
            </div>
          ))}
          
        </div>
        
      </div>
    );
};

export default Product;
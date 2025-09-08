import React,{useEffect} from "react"; 
import axios from "axios";
import {setProducts} from "../redux/actions/productActions";
import { useDispatch } from "react-redux";
import { ProductComponent } from "./ProductComponent";


export function ProductListing() {

  const dispatch = useDispatch();

  // Fetch products from an API or use Redux to get products
   const fetchProducts = async () => {
      try {
        const response = await axios.get("https://fakestoreapi.com/products");
        dispatch(setProducts(response.data)); // Assuming you have an action to set products 
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };

  useEffect(() => { 
    fetchProducts();
  }, []);

  return (
    <div className="ui grid container custom-product-listing">
     <ProductComponent />
     
    </div>
  );
}
import axios from "axios";
import { useParams } from "react-router-dom";
import React, { use, useEffect } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { selectedProduct,removeSelectedProduct } from "../redux/actions/productActions";

export function ProductDetail() {
  const { productId } = useParams(); // Get the product ID from the URL
  const product = useSelector((state) => state.product); // Get the selected product from the Redux store
  console.log("ProductDetail component rendered with product:", product);
    const dispatch = useDispatch();
  

  // This component will fetch and display product details based on the product ID from the URL
  const GetProduct = async() => {
    try {
      const response = await axios.get(`https://fakestoreapi.com/products/${productId}`);   
      console.log("Fetched product details:", response.data);
      dispatch(selectedProduct(response.data)); // Dispatch the action to set the selected product in the Redux store
    }
    catch (error) {
      console.error("Error fetching product details:", error);
    }
  };

  useEffect(() => {
    // Call the function to fetch product details when the component mounts
       GetProduct(); 
       return () => {
         // Cleanup function to remove the selected product when the component unmounts
         dispatch(removeSelectedProduct());
       }
  }, [productId]);

   if (!product || Object.keys(product).length === 0) {
    return <div>Loading...</div>;
  }

  const { id, title, image, price, category, description } = product;

  return (
    <div className="ui grid container">
      <div className="ui placeholder segment">
        <div className="ui two column stackable center aligned grid">
          <div className="ui vertical divider"></div>
          <div className="middle aligned row">
            <div className="column lp">
              <img className="ui fluid image" src={image} alt={title} />
            </div>
            <div className="column rp">
              <h1>{title}</h1>
              <h2>
                <a className="ui teal tag label">${price}</a>
              </h2>
              <h3 className="ui brown block header">{category}</h3>
              <p>{description}</p>
              <div className="ui vertical animated button" tabIndex="0">
                <div className="hidden content">Add to Cart</div>
                <div className="visible content">
                  <i className="shop icon"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
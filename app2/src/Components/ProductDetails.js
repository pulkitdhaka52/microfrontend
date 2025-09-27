import React from "react";
import { useDispatch } from "react-redux";
import { addToCart } from "app1/cartSlice";

export default function ProductDetails({ id, onNavigate }) {
  const dispatch = useDispatch();
  

  const handleAddToCart = () => {
    dispatch(addToCart({ id }));
    onNavigate?.("/cart");
  };

  return (
    <div>
      <h2>Product Details</h2>
      <button onClick={handleAddToCart}>Add to cart</button>
    </div>
  );
}

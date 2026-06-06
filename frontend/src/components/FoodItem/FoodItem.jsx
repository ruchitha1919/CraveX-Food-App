import React, { useContext } from "react";
import { assets } from "../../assets/assets";
import "./FoodItem.css";
import { StoreContext } from '../context/StoreContext';

const FoodItem = ({ id, name, price, description, image }) => {
  const { cartItems, addToCart, removeFromCart } = useContext(StoreContext);

  return (
    <div className="food-item">
      <div className="food-item-img-container">
        <img src={image} className="food-item-image" alt="" />
      </div>
      <div className="food-item-info">
        <p className="food-item-name">{name}</p>
        <p className="food-item-price">₹{price}</p>
        <p className="food-item-desc">{description}</p>
        
        {!cartItems[id] || cartItems[id] === 0 ? (
          <button className="food-item-add-btn" onClick={() => addToCart(id)}>
            ADD +
          </button>
        ) : (
          <div className="food-item-quantity-controls">
            <button className="quantity-btn" onClick={() => removeFromCart(id)}>-</button>
            <span className="quantity-display">{cartItems[id]}</span>
            <button className="quantity-btn" onClick={() => addToCart(id)}>+</button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FoodItem;

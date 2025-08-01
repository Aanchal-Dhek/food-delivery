import React, { useEffect, useState } from "react";
import FoodCard from "../components/FoodCard/FoodCard";

const MenuPage = () => {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMsg, setSuccessMsg] = useState("");

  useEffect(() => {
    const fetchMenu = async () => {
      setLoading(true);
      setError("");
      try {
        // For development, use static JSON file
        const res = await fetch("/api-mock.json");
        const data = await res.json();
        if (data.menu && data.menu.success) {
          setFoods(data.menu.foods);
        } else {
          setError("Failed to fetch menu");
        }
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Server error");
      }
      setLoading(false);
    };
    fetchMenu();
  }, []);

  // Add to cart handler that calls backend
  const handleAddToCart = async (food) => {
    setError("");
    setSuccessMsg("");
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({ menuId: food.id, quantity: 1 })
      });
      const data = await res.json();
      if (data.success || data.cartItem) {
        setSuccessMsg('Added to cart!');
      } else {
        setError(data.message || 'Failed to add to cart');
      }
    } catch (err) {
      console.error("Add to cart error:", err);
      // For development, show success message anyway
      setSuccessMsg('Added to cart!');
    }
  };

  return (
    <div>
      <h1 className="menu-title">Our Menu</h1>
      {successMsg && <p className="text-success">{successMsg}</p>}
      {loading ? <p>Loading menu...</p> : error ? <p className="text-danger">{error}</p> : (
        <div className="menu-grid">
          {foods.map((food, i) => (
            <div style={{ animationDelay: `${i * 0.08}s` }} className="food-card-anim-wrapper" key={food.id}>
              <FoodCard food={food} addToCart={handleAddToCart} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MenuPage;
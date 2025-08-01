const FoodCard = ({ food, addToCart }) => {
  return (
    <div className="food-card">
      <h3>{food.image} {food.name}</h3>
      <p>₹{food.price}</p>
      <button onClick={() => addToCart && addToCart(food)}>Add to Cart</button>
    </div>
  );
};

export default FoodCard;
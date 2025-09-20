// Food.js
import React, { useState } from "react";
import axios from "axios";
import FoodList from "./FoodList";

function Food() {
  const [food, setFood] = useState({ name: "", calories: "" });
  const [refresh, setRefresh] = useState(false);

  const handleChange = (e) => {
    setFood({ ...food, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/api/foods", food)
      .then(() => {
        setFood({ name: "", calories: "" });
        setRefresh(!refresh); // refresh FoodList
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="food-page">
      <h2>Add Food</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Food name"
          value={food.name}
          onChange={handleChange}
          required
        />
        <input
          type="number"
          name="calories"
          placeholder="Calories"
          value={food.calories}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Food</button>
      </form>

      {/* Food list */}
      <FoodList key={refresh} />
    </div>
  );
}

export default Food;

// Meal.js
import React, { useState } from "react";
import axios from "axios";
import MealList from "./MealList";

function Meal() {
  const [meal, setMeal] = useState({ name: "", date: "" });
  const [refresh, setRefresh] = useState(false); // toggle to refresh MealList

  const handleChange = (e) => {
    setMeal({ ...meal, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:8080/api/meals", meal)
      .then(() => {
        setMeal({ name: "", date: "" }); // clear form
        setRefresh(!refresh); // trigger MealList refresh
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="meal-page">
      <h2>Add Meal</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Meal name"
          value={meal.name}
          onChange={handleChange}
          required
        />
        <input
          type="date"
          name="date"
          value={meal.date}
          onChange={handleChange}
          required
        />
        <button type="submit">Add Meal</button>
      </form>

      {/* Show the meal list below */}
      <MealList key={refresh} />
    </div>
  );
}

export default Meal;

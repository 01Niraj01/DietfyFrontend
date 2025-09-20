
import { useEffect, useState } from "react";
import api from "../components/api";

function MealList() {
  const [meals, setMeals] = useState([]);

  useEffect(() => {
    api.getMeals().then(res => setMeals(res.data));
  }, []);

  return (
    <div className="container">
      <h2>Meal List</h2>
      <ul>
        {meals.map(meal => (
          <li key={meal.id}>{meal.name} - {meal.calories} cal</li>
        ))}
      </ul>
    </div>
  );
}

export default MealList;

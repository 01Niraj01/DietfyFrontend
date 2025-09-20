import { useState, useEffect } from "react";
import api from "../components/api";

function FoodLog() {
  const [foods, setFoods] = useState([]);
  const [name, setName] = useState("");
  const [calories, setCalories] = useState("");

  useEffect(() => {
    api.get("/food", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    }).then((res) => setFoods(res.data));
  }, []);

  const addFood = async (e) => {
    e.preventDefault();
    const res = await api.post("/food", { name, calories }, {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    });
    setFoods([...foods, res.data]);
    setName("");
    setCalories("");
  };

  return (
    <div className="container">
      <h2>Food Log</h2>
      <form onSubmit={addFood}>
        <input type="text" placeholder="Food name" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="number" placeholder="Calories" value={calories} onChange={(e) => setCalories(e.target.value)} />
        <button type="submit">Add Food</button>
      </form>
      <ul>
        {foods.map((food) => (
          <li key={food.id}>{food.name} - {food.calories} cal</li>
        ))}
      </ul>
    </div>
  );
}

export default FoodLog;

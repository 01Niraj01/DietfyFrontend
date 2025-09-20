// FoodList.js
import React, { useEffect, useState } from "react";
import axios from "axios";
import api from "../components/api";


function FoodList() {
  const [foods, setFoods] = useState([]);
  const [editingFood, setEditingFood] = useState(null);
  const [editData, setEditData] = useState({ name: "", calories: "" });

  useEffect(() => {
    fetchFoods();
  }, []);

  const fetchFoods = () => {
    axios.get("http://localhost:8080/api/foods")
      .then((res) => setFoods(res.data))
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    axios.delete(`http://localhost:8080/api/foods/${id}`)
      .then(() => setFoods(foods.filter((food) => food.id !== id)))
      .catch((err) => console.error(err));
  };

  const handleEdit = (food) => {
    setEditingFood(food.id);
    setEditData({ name: food.name, calories: food.calories });
  };

  const handleUpdate = (id) => {
    axios.put(`http://localhost:8080/api/foods/${id}`, editData)
      .then(() => {
        fetchFoods();
        setEditingFood(null);
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="food-list">
      <h2>My Foods</h2>
      <ul>
        {foods.map((food) => (
          <li key={food.id}>
            {editingFood === food.id ? (
              <>
                <input
                  type="text"
                  value={editData.name}
                  onChange={(e) => setEditData({ ...editData, name: e.target.value })}
                />
                <input
                  type="number"
                  value={editData.calories}
                  onChange={(e) => setEditData({ ...editData, calories: e.target.value })}
                />
                <button onClick={() => handleUpdate(food.id)}>Save</button>
                <button onClick={() => setEditingFood(null)}>Cancel</button>
              </>
            ) : (
              <>
                {food.name} - {food.calories} cal
                <button onClick={() => handleEdit(food)}>Edit</button>
                <button onClick={() => handleDelete(food.id)}>Delete</button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FoodList;

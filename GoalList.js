// src/components/GoalList.js
import React, { useState, useEffect } from "react";
import axios from "axios";

function GoalList() {
  const [goals, setGoals] = useState([]);
  const [title, setTitle] = useState("");
  const [target, setTarget] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch goals from backend
  useEffect(() => {
    fetchGoals();
  }, []);

  const fetchGoals = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/goals");
      setGoals(response.data);
    } catch (error) {
      console.error("Error fetching goals:", error);
    }
  };

  // Add goal
  const addGoal = async () => {
    if (!title || !target) return;
    try {
      const response = await axios.post("http://localhost:8080/api/goals", {
        title,
        target,
      });
      setGoals([...goals, response.data]);
      setTitle("");
      setTarget("");
    } catch (error) {
      console.error("Error adding goal:", error);
    }
  };

  // Update goal
  const updateGoal = async (id) => {
    try {
      const response = await axios.put(`http://localhost:8080/api/goals/${id}`, {
        title,
        target,
      });
      setGoals(goals.map((g) => (g.id === id ? response.data : g)));
      setTitle("");
      setTarget("");
      setEditingId(null);
    } catch (error) {
      console.error("Error updating goal:", error);
    }
  };

  // Delete goal
  const deleteGoal = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/goals/${id}`);
      setGoals(goals.filter((g) => g.id !== id));
    } catch (error) {
      console.error("Error deleting goal:", error);
    }
  };

  return (
    <div className="goal-container">
      <h2>Goal Tracker 🎯</h2>

      <div className="form-inline">
        <input
          type="text"
          placeholder="Goal Title (e.g. Drink more water)"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="text"
          placeholder="Target (e.g. 8 glasses/day)"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
        />
        {editingId ? (
          <button onClick={() => updateGoal(editingId)}>Update</button>
        ) : (
          <button onClick={addGoal}>Add</button>
        )}
      </div>

      <ul className="goal-list">
        {goals.map((g) => (
          <li key={g.id}>
            <b>{g.title}</b> → {g.target}
            <button
              onClick={() => {
                setTitle(g.title);
                setTarget(g.target);
                setEditingId(g.id);
              }}
            >
              Edit
            </button>
            <button onClick={() => deleteGoal(g.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default GoalList;

// src/components/HydrationList.js
import React, { useState, useEffect } from "react";
import axios from "axios";

function HydrationList() {
  const [hydrations, setHydrations] = useState([]);
  const [amount, setAmount] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch hydration records
  useEffect(() => {
    fetchHydrations();
  }, []);

  const fetchHydrations = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/hydration");
      setHydrations(response.data);
    } catch (error) {
      console.error("Error fetching hydration:", error);
    }
  };

  // Add hydration entry
  const addHydration = async () => {
    if (!amount) return;
    try {
      const response = await axios.post("http://localhost:8080/api/hydration", {
        amount,
        date: new Date().toISOString().split("T")[0], // today’s date
      });
      setHydrations([...hydrations, response.data]);
      setAmount("");
    } catch (error) {
      console.error("Error adding hydration:", error);
    }
  };

  // Update hydration entry
  const updateHydration = async (id) => {
    try {
      const response = await axios.put(
        `http://localhost:8080/api/hydration/${id}`,
        { amount }
      );
      setHydrations(
        hydrations.map((h) => (h.id === id ? response.data : h))
      );
      setAmount("");
      setEditingId(null);
    } catch (error) {
      console.error("Error updating hydration:", error);
    }
  };

  // Delete hydration entry
  const deleteHydration = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/hydration/${id}`);
      setHydrations(hydrations.filter((h) => h.id !== id));
    } catch (error) {
      console.error("Error deleting hydration:", error);
    }
  };

  return (
    <div className="hydration-container">
      <h2>Hydration Tracker 💧</h2>

      <div className="form-inline">
        <input
          type="number"
          placeholder="Amount (ml)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        {editingId ? (
          <button onClick={() => updateHydration(editingId)}>Update</button>
        ) : (
          <button onClick={addHydration}>Add</button>
        )}
      </div>

      <ul className="hydration-list">
        {hydrations.map((h) => (
          <li key={h.id}>
            {h.amount} ml - {h.date}
            <button onClick={() => { setAmount(h.amount); setEditingId(h.id); }}>
              Edit
            </button>
            <button onClick={() => deleteHydration(h.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default HydrationList;

// src/components/MoodList.js
import React, { useState, useEffect } from "react";
import axios from "axios";

function MoodList() {
  const [moods, setMoods] = useState([]);
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");
  const [editingId, setEditingId] = useState(null);

  // Fetch moods from backend
  useEffect(() => {
    fetchMoods();
  }, []);

  const fetchMoods = async () => {
    try {
      const response = await axios.get("http://localhost:8080/api/moods");
      setMoods(response.data);
    } catch (error) {
      console.error("Error fetching moods:", error);
    }
  };

  // Add mood
  const addMood = async () => {
    if (!mood) return;
    try {
      const response = await axios.post("http://localhost:8080/api/moods", {
        mood,
        note,
        date: new Date().toISOString().split("T")[0],
      });
      setMoods([...moods, response.data]);
      setMood("");
      setNote("");
    } catch (error) {
      console.error("Error adding mood:", error);
    }
  };

  // Update mood
  const updateMood = async (id) => {
    try {
      const response = await axios.put(`http://localhost:8080/api/moods/${id}`, {
        mood,
        note,
      });
      setMoods(moods.map((m) => (m.id === id ? response.data : m)));
      setMood("");
      setNote("");
      setEditingId(null);
    } catch (error) {
      console.error("Error updating mood:", error);
    }
  };

  // Delete mood
  const deleteMood = async (id) => {
    try {
      await axios.delete(`http://localhost:8080/api/moods/${id}`);
      setMoods(moods.filter((m) => m.id !== id));
    } catch (error) {
      console.error("Error deleting mood:", error);
    }
  };

  return (
    <div className="mood-container">
      <h2>Mood Tracker 😊</h2>

      <div className="form-inline">
        <select value={mood} onChange={(e) => setMood(e.target.value)}>
          <option value="">Select Mood</option>
          <option value="Happy">😊 Happy</option>
          <option value="Neutral">😐 Neutral</option>
          <option value="Sad">😢 Sad</option>
          <option value="Angry">😡 Angry</option>
          <option value="Excited">🤩 Excited</option>
        </select>
        <input
          type="text"
          placeholder="Optional Note"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        {editingId ? (
          <button onClick={() => updateMood(editingId)}>Update</button>
        ) : (
          <button onClick={addMood}>Add</button>
        )}
      </div>

      <ul className="mood-list">
        {moods.map((m) => (
          <li key={m.id}>
            {m.date} - <b>{m.mood}</b> {m.note && `(${m.note})`}
            <button
              onClick={() => {
                setMood(m.mood);
                setNote(m.note);
                setEditingId(m.id);
              }}
            >
              Edit
            </button>
            <button onClick={() => deleteMood(m.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default MoodList;

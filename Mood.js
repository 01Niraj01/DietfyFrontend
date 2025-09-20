import { useState, useEffect } from "react";
import api from "../components/api";

function Mood() {
  const [moods, setMoods] = useState([]);
  const [mood, setMood] = useState("");

  useEffect(() => {
    api.get("/mood", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    }).then((res) => setMoods(res.data));
  }, []);

  const addMood = async (e) => {
    e.preventDefault();
    const res = await api.post(
      "/mood",
      { mood },
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );
    setMoods([...moods, res.data]);
    setMood("");
  };

  return (
    <div className="container">
      <h2>Mood Tracker</h2>
      <form onSubmit={addMood}>
        <input
          type="text"
          placeholder="How do you feel?"
          value={mood}
          onChange={(e) => setMood(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {moods.map((m) => (
          <li key={m.id}>{m.mood}</li>
        ))}
      </ul>
    </div>
  );
}

export default Mood;

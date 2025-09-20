import { useState, useEffect } from "react";
import api from "../components/api";

function Weight() {
  const [weights, setWeights] = useState([]);
  const [value, setValue] = useState("");

  useEffect(() => {
    api.get("/weight", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    }).then((res) => setWeights(res.data));
  }, []);

  const addWeight = async (e) => {
    e.preventDefault();
    const res = await api.post(
      "/weight",
      { value },
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );
    setWeights([...weights, res.data]);
    setValue("");
  };

  return (
    <div className="container">
      <h2>Weight Tracker</h2>
      <form onSubmit={addWeight}>
        <input
          type="number"
          placeholder="Enter weight (kg)"
          value={value}
          onChange={(e) => setValue(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {weights.map((w) => (
          <li key={w.id}>{w.value} kg</li>
        ))}
      </ul>
    </div>
  );
}

export default Weight;

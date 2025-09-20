import { useState, useEffect } from "react";
import api from "../components/api";

function Goal() {
  const [goals, setGoals] = useState([]);
  const [goal, setGoal] = useState("");

  useEffect(() => {
    api.get("/goal", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    }).then((res) => setGoals(res.data));
  }, []);

  const addGoal = async (e) => {
    e.preventDefault();
    const res = await api.post(
      "/goal",
      { description: goal },
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );
    setGoals([...goals, res.data]);
    setGoal("");
  };

  return (
    <div className="container">
      <h2>Goals</h2>
      <form onSubmit={addGoal}>
        <input
          type="text"
          placeholder="Enter your goal"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {goals.map((g) => (
          <li key={g.id}>{g.description}</li>
        ))}
      </ul>
    </div>
  );
}

export default Goal;

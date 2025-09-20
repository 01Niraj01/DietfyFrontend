import { useState, useEffect } from "react";
import api from "../components/api";

function Activity() {
  const [activities, setActivities] = useState([]);
  const [activity, setActivity] = useState("");

  useEffect(() => {
    api.get("/activity", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    }).then((res) => setActivities(res.data));
  }, []);

  const addActivity = async (e) => {
    e.preventDefault();
    const res = await api.post(
      "/activity",
      { description: activity },
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );
    setActivities([...activities, res.data]);
    setActivity("");
  };

  return (
    <div className="container">
      <h2>Activity Tracker</h2>
      <form onSubmit={addActivity}>
        <input
          type="text"
          placeholder="Enter activity (e.g. Running)"
          value={activity}
          onChange={(e) => setActivity(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {activities.map((a) => (
          <li key={a.id}>{a.description}</li>
        ))}
      </ul>
    </div>
  );
}

export default Activity;

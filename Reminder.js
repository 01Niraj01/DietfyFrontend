import { useState, useEffect } from "react";
import api from "../components/api";

function Reminder() {
  const [reminders, setReminders] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    api.get("/reminder", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    }).then((res) => setReminders(res.data));
  }, []);

  const addReminder = async (e) => {
    e.preventDefault();
    const res = await api.post(
      "/reminder",
      { text },
      { headers: { Authorization: `Bearer ${localStorage.getItem("token")}` } }
    );
    setReminders([...reminders, res.data]);
    setText("");
  };

  return (
    <div className="container">
      <h2>Reminders</h2>
      <form onSubmit={addReminder}>
        <input
          type="text"
          placeholder="Enter reminder"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>
      <ul>
        {reminders.map((r) => (
          <li key={r.id}>{r.text}</li>
        ))}
      </ul>
    </div>
  );
}

export default Reminder;

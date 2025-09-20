import { useEffect, useState } from "react";
import api from "../components/api";

function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    api.get("/user/me", {
      headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
    }).then((res) => setUser(res.data))
      .catch(() => console.log("Error fetching user"));
  }, []);

  return (
    <div className="container">
      <h2>Dashboard</h2>
      {user ? <p>Welcome, {user.username}!</p> : <p>Loading...</p>}
    </div>
  );
}

export default Dashboard;

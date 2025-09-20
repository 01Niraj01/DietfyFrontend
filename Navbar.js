import { Link } from "react-router-dom";

function Navbar() {
  return (
   <nav className="navbar">
  <Link to="/dashboard">Dashboard</Link>
  <Link to="/foodlog">Food Log</Link>
  <Link to="/hydration">Hydration</Link>
  <Link to="/mood">Mood</Link>
  <Link to="/goal">Goals</Link>
  <Link to="/weight">Weight</Link>
<Link to="/activity">Activity</Link>
<Link to="/reminder">Reminders</Link>
<Link to="/">Logout</Link>
</nav>

  );
}

export default Navbar;

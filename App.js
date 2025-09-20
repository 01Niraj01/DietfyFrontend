import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Dashboard from "./components/Dashboard";
import FoodLog from "./components/FoodLog";
import Hydration from "./components/Hydration";
import Mood from "./components/Mood";
import Goal from "./components/Goal";
import Weight from "./components/Weight";
import Activity from "./components/Activity";
import Reminder from "./components/Reminder";
import Meal from "./components/Meal";
import MealList from "./components/MealList";

import "./App.css";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/foodlog" element={<FoodLog />} />
        <Route path="/hydration" element={<Hydration />} />
        <Route path="/mood" element={<Mood />} />
        <Route path="/goal" element={<Goal />} />
        <Route path="/weight" element={<Weight />} />
        <Route path="/activity" element={<Activity />} />
        <Route path="/reminder" element={<Reminder />} />
        <Route path="/meal" element={<Meal />} />
        <Route path="/meals" element={<MealList />} />
      </Routes>
    </Router>
  );
}

export default App;

import { Route, Routes } from "react-router-dom";

import Layout from "./layout/Layout";
import Home1 from "./pages/Home1";
import About1 from "./pages/About1";
import Contact1 from "./pages/Contact1";
import Login1 from "./pages/Login1";
import Signup from "./pages/Signup";

import Dashboard from "./component/dashboard/Dashboard";
import DashboardHome from "./pages/DashboardHome";
import Vehicles from "./pages/Veichiles";
import Drivers from "./pages/Drivers";
import Mmap from "./pages/Mmap";
import Booking from "./pages/Booking";
import Report from "./pages/Report";

function App() {
  return (
    <Routes>

      {/* Public Website */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home1 />} />
        <Route path="about" element={<About1 />} />
        <Route path="contact" element={<Contact1 />} />
        <Route path="login" element={<Login1 />} />
        <Route path="signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<DashboardHome />} />
        <Route path="vehicles" element={<Vehicles />} />
        <Route path="drivers" element={<Drivers />} />
        <Route path="routes" element={<Mmap />} />
        <Route path="booking" element={<Booking />} />
        <Route path="reports" element={<Report />} />
      </Route>
      </Route>

      
      

    </Routes>
  );
}

export default App;
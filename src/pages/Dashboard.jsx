import { Outlet } from "react-router-dom";
import DashboardSidebar from "./dashboard/DashboardSidebar";
import "./dashboard.css";
import "./header.css";

function Dashboard() {
  return (
    <div className="dashboard">

      <DashboardSidebar />

      <div className="dashboard-content">
        <Outlet />
      </div>

    </div>
  );
}

export default Dashboard;
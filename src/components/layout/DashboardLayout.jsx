import { Outlet } from "react-router-dom";

import Sidebar from "../sidebar/Sidebar";
import Navbar from "../navbar/Navbar";

const DashboardLayout = () => {
  return (
    <div style={{ display: "flex" }}>
      <Sidebar />
      <div style={{ flex: 1 }}>
        <Navbar />

        <main style={{ padding: 25 }}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;

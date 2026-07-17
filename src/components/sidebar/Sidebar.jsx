import { NavLink } from "react-router-dom";
import { FaChartPie, FaFolder, FaTasks, FaUsers, FaCog } from "react-icons/fa";
import { FaChartBar } from "react-icons/fa";

const menu = [
  {
    name: "Dashboard",
    path: "/",
    icon: <FaChartPie />,
  },
  {
    name: "Projects",
    path: "/projects",
    icon: <FaFolder />,
  },
  {
    name: "Tasks",
    path: "/tasks",
    icon: <FaTasks />,
  },
  {
    name: "Team",
    path: "/team",
    icon: <FaUsers />,
  },
  {
    name: "Settings",
    path: "/settings",
    icon: <FaCog />,
  },
  {
    name: "Reports",
    path: "/reports",
    icon: <FaChartBar />,
  },
];

const Sidebar = () => {
  return (
    <aside
      style={{
        width: 250,
        background: "#111827",
        color: "#fff",
        minHeight: "100vh",
        padding: 20,
      }}
    >
      <h2>TaskFlow</h2>

      {menu.map(({ name, path, icon }) => (
        <NavLink
          key={path}
          to={path}
          style={{
            display: "flex",
            gap: 10,
            padding: 12,
            color: "#fff",
            textDecoration: "none",
          }}
        >
          {icon}
          {name}
        </NavLink>
      ))}
    </aside>
  );
};

export default Sidebar;

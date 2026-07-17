import { useAuth } from "../../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <header
      style={{
        height: 70,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "0 30px",
        borderBottom: "1px solid #ddd",
      }}
    >
      <h3>Project Management System</h3>

      <div>
        <span>{user?.name || "Guest"}</span>

        <button
          onClick={logout}
          style={{
            marginLeft: 15,
          }}
        >
          Logout
        </button>
      </div>
    </header>
  );
};

export default Navbar;

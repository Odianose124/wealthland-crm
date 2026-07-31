import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Topbar() {
  const navigate = useNavigate();
  const { admin, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="bg-white h-20 shadow-sm flex items-center justify-between px-8">

      <div>
        <h2 className="text-2xl font-bold text-green-900">
          Admin Dashboard
        </h2>
      </div>

      <div className="flex items-center gap-4">

        <div className="text-right">
          <p className="font-semibold">
            {admin?.fullName}
          </p>

          <p className="text-sm text-gray-500">
            {admin?.role}
          </p>
        </div>

        <button
          onClick={handleLogout}
          className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg font-semibold"
        >
          Logout
        </button>

      </div>

    </header>
  );
}

export default Topbar;
import { Link, useNavigate } from "react-router-dom";

function Layout({ children }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");

    navigate("/login");
  };

  return (
    <div className="d-flex">

      <div
        className="bg-dark text-white p-3"
        style={{ width: "250px", minHeight: "100vh" }}
      >
        <h3>EIBMS</h3>

        <p style={{ fontSize: "14px" }}>
          Enterprise Inventory and Business Management System
        </p>

        <hr />

        <div className="d-grid gap-2">

          <Link className="btn btn-outline-light" to="/">
            Dashboard
          </Link>

          <Link className="btn btn-outline-light" to="/products">
            Products
          </Link>

          <Link className="btn btn-outline-light" to="/customers">
            Customers
          </Link>

          <Link className="btn btn-outline-light" to="/suppliers">
            Suppliers
          </Link>

          <Link className="btn btn-outline-light" to="/purchases">
            Purchases
          </Link>

          <Link className="btn btn-outline-light" to="/sales">
            Sales
          </Link>

          <Link className="btn btn-outline-light" to="/reports">
            Reports
          </Link>

          <hr />

          <button
            className="btn btn-outline-danger"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>

      </div>

      <div className="container-fluid p-4 bg-light">
        {children}
      </div>

    </div>
  );
}

export default Layout;
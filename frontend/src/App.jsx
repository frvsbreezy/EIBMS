import { BrowserRouter, Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleProtectedRoute from "./components/RoleProtectedRoute";

import Login from "./pages/Login";
import ForgotPassword from "./pages/ForgotPassword";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import Customers from "./pages/Customers";
import Suppliers from "./pages/Suppliers";
import Purchases from "./pages/Purchases";
import Sales from "./pages/Sales";
import Reports from "./pages/Reports";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />

        <Route
          path="/"
          element={
            <RoleProtectedRoute allowedRoles={["Administrator"]}>
              <ProtectedRoute>
                <Layout>
                  <Dashboard />
                </Layout>
              </ProtectedRoute>
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/products"
          element={
            <RoleProtectedRoute allowedRoles={["Administrator"]}>
              <ProtectedRoute>
                <Layout>
                  <Products />
                </Layout>
              </ProtectedRoute>
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/customers"
          element={
            <RoleProtectedRoute allowedRoles={["Administrator"]}>
              <ProtectedRoute>
                <Layout>
                  <Customers />
                </Layout>
              </ProtectedRoute>
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/suppliers"
          element={
            <RoleProtectedRoute allowedRoles={["Administrator"]}>
              <ProtectedRoute>
                <Layout>
                  <Suppliers />
                </Layout>
              </ProtectedRoute>
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/purchases"
          element={
            <RoleProtectedRoute allowedRoles={["Administrator"]}>
              <ProtectedRoute>
                <Layout>
                  <Purchases />
                </Layout>
              </ProtectedRoute>
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/sales"
          element={
            <RoleProtectedRoute allowedRoles={["Administrator"]}>
              <ProtectedRoute>
                <Layout>
                  <Sales />
                </Layout>
              </ProtectedRoute>
            </RoleProtectedRoute>
          }
        />

        <Route
          path="/reports"
          element={
            <RoleProtectedRoute allowedRoles={["Administrator"]}>
              <ProtectedRoute>
                <Layout>
                  <Reports />
                </Layout>
              </ProtectedRoute>
            </RoleProtectedRoute>
          }
        />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
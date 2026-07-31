import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import Subscribe from "./pages/Subscribe/Subscribe";

import Login from "./pages/Auth/Login";

import AdminLayout from "./pages/Admin/AdminLayout";
import Dashboard from "./pages/Admin/Dashboard";
import Subscribers from "./pages/Admin/Subscribers";

import ProtectedRoute from "./components/ProtectedRoute";
import SubscriberDetails from "./pages/Admin/SubscriberDetails";

function App() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Public Routes */}
        <Route path="/" element={<Home />} />

        <Route
          path="/subscribe"
          element={<Subscribe />}
        />

        <Route
  path="subscribers/:id"
  element={<SubscriberDetails />}
/>

        <Route
          path="/login"
          element={<Login />}
        />

        {/* Protected Admin Routes */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<Dashboard />} />

          <Route
            path="subscribers"
            element={<Subscribers />}
          />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;
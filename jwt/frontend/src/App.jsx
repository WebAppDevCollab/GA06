import "./App.css";
import { useState } from "react";
import ShippingForm from "./ShippingForm";
import ListOrders from "./ListOrders";
import ApiContext from "./ApiContext";
import Register from "./Register";
import Login from "./Login";
import VerifyOtp from "./VerifyOtp";
import Me from "./Me";
import ProtectedRoute from "./ProtectedRoute";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
} from "react-router-dom";

function App() {
  const apiUrl = "http://localhost:4000";
  const [apiKey, setApiKey] = useState(localStorage.getItem("token"));

  return (
    <ApiContext.Provider
      value={{ url: apiUrl, key: apiKey, setKey: setApiKey }}
    >
      <Router>
        <Routes>
          {/* Public routes */}
          <Route path="/register" element={<Register />}></Route>
          <Route path="/login" element={<Login />}></Route>
          <Route path="/verify-otp" element={<VerifyOtp />}></Route>

          {/* Protected routes - require token */}
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <ListOrders />
              </ProtectedRoute>
            }
          ></Route>
          <Route
            path="/me"
            element={
              <ProtectedRoute>
                <Me />
              </ProtectedRoute>
            }
          ></Route>
        </Routes>
      </Router>
    </ApiContext.Provider>
  );
}

export default App;

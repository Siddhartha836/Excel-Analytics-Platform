import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import OwnerRoute from "./components/OwnerRoute";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import OwnerLogin from "./pages/OwnerLogin";
import OwnerRegister from "./pages/OwnerRegister";
import OwnerDashboard from "./pages/OwnerDashboard";
import About from "./pages/About";
import Upload from "./pages/Upload";
import Files from "./pages/Files";
import Charts from "./pages/Charts";
import FooterPage from "./components/FooterPage";
import { setAuthToken } from "./services/API";
import ChatbotWidget from "./components/ChatbotWidget";
import "./App.css";

function AppContent({ user, setUser, owner, setOwner }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Redirect to home page on refresh if logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    const ownerToken = localStorage.getItem("ownerToken");
    const userRole = localStorage.getItem("userRole");
    const isFirstLoad = performance.getEntriesByType("navigation")[0]?.type === "reload";
    
    if (isFirstLoad) {
      if (ownerToken && userRole === "owner" && location.pathname !== "/owner/dashboard") {
        navigate("/owner/dashboard", { replace: true });
      } else if (token && userRole === "user" && location.pathname !== "/") {
        navigate("/", { replace: true });
      }
    }
  }, []);

  return (
    <>
      {!location.pathname.includes("/owner/") && <Navbar user={user} setUser={setUser} />}
      <div className="container">
        <Routes>
          {/* User Routes */}
          <Route
            path="/"
            element={
              <PrivateRoute>
                <Home />
              </PrivateRoute>
            }
          />
          <Route
            path="/about"
            element={
              <PrivateRoute>
                <About />
              </PrivateRoute>
            }
          />
          <Route
            path="/upload"
            element={
              <PrivateRoute>
                <Upload />
              </PrivateRoute>
            }
          />
          <Route
            path="/files"
            element={
              <PrivateRoute>
                <Files />
              </PrivateRoute>
            }
          />
          <Route
            path="/charts"
            element={
              <PrivateRoute>
                <Charts />
              </PrivateRoute>
            }
          />
          <Route
            path="/footerpage"
            element={
              <PrivateRoute>
                <FooterPage />
              </PrivateRoute>
            }
          />
          
          {/* Auth Routes */}
          <Route path="/login" element={<Login setUser={setUser} />} />
          <Route path="/register" element={<Register setUser={setUser} />} />
          
          {/* Owner Routes */}
          <Route path="/owner/login" element={<OwnerLogin setOwner={setOwner} />} />
          <Route path="/owner/register" element={<OwnerRegister />} />
          <Route
            path="/owner/dashboard"
            element={
              <OwnerRoute>
                <OwnerDashboard owner={owner} setOwner={setOwner} />
              </OwnerRoute>
            }
          />
          
          {/* Default Route */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
        {!location.pathname.includes("/owner/") && <ChatbotWidget />}
      </div>
    </>
  );
}

function App() {
  const [user, setUser] = useState(null);
  const [owner, setOwner] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const ownerToken = localStorage.getItem("ownerToken");
    const userRole = localStorage.getItem("userRole");
    
    if (token && userRole === "user") {
      setAuthToken(token);
    } else if (ownerToken && userRole === "owner") {
      setAuthToken(ownerToken);
    }
  }, []);

  return (
    <Router>
      <AppContent user={user} setUser={setUser} owner={owner} setOwner={setOwner} />
    </Router>
  );
}

export default App;
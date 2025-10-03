import React from "react";
import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import UserDetailsPage from "./pages/UserDetailsPage";
import AddUserPage from "./pages/AddUserPage";
import EditUserPage from "./pages/EditUserPage";
import DeleteUserPage from "./pages/DeleteUserPage";

function App() {
  return (
    <div style={{ maxWidth: 1200, margin: "0 auto", padding: 20 }}>
  
      <nav
        style={{
          marginBottom: 20,
          padding: "10px 0",
          borderBottom: "1px solid #ddd",
        }}
      >
        <Link
          to="/"
          style={{
            marginRight: 15,
            textDecoration: "none",
            color: "#0066cc",
            fontWeight: "500",
          }}
        >
          Home
        </Link>
      </nav>

     
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/users/:id" element={<UserDetailsPage />} />
        <Route path="/add" element={<AddUserPage />} />
        <Route path="/edit/:id" element={<EditUserPage />} />
        <Route path="/delete/:id" element={<DeleteUserPage />} />
      </Routes>
    </div>
  );
}

export default App;

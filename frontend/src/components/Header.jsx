import React from "react";
import { useNavigate } from "react-router-dom";
import "../index.css";

export default function Header() {
  const navigate = useNavigate();
  const loggedIn = !!localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <header className="header">
      <div className="header-inner">
        <h1 className="logo" onClick={() => navigate("/")}>
          Flogin
        </h1>
        <nav>
          {loggedIn ? (
            <button className="btn" onClick={handleLogout}>
              Đăng xuất
            </button>
          ) : (
            <button className="btn primary" onClick={() => navigate("/login")}>
              Đăng nhập
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}

import React from "react";
import { Link, useLocation } from "react-router-dom";

const Navbar = () => {
  const location = useLocation();

  const navStyle = {
    background: "rgba(255,255,255,0.4)",
    backdropFilter: "blur(10px)",
    padding: "1rem 2rem",
    position: "fixed",
    top: 0,
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    zIndex: 100,
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  };

  const linkStyle = (path) => ({
    textDecoration: "none",
    margin: "0 20px",
    fontWeight: "500",
    fontSize: "18px",
    color: location.pathname === path ? "#e7d1efff" : "#333",
    transition: "0.3s",
  });

  return (
    <nav style={navStyle}>
      <Link to="/" style={linkStyle("/")}>Home</Link>
      <Link to="/login" style={linkStyle("/login")}>Login</Link>
      <Link to="/mymemories" style={linkStyle("/mymemories")}>My Memories</Link>
      <Link to="/upload" style={linkStyle("/upload")}>Upload</Link>
    </nav>
  );
};

export default Navbar;

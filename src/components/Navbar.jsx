import React from "react";
import { Link } from "react-router-dom";

const Navbar = () => {

  const style = {
    display: "flex",
    gap: "20px",
    padding: "15px",
    background: "#222",
    color: "#fff"
  };

  return (
    <nav style={style}>

      <h2>🎨 Art Gallery</h2>

      <Link to="/" style={{ color: "#fff" }}>Home</Link>

      <Link to="/add" style={{ color: "#fff" }}>Add Art</Link>

    </nav>
  );
};

export default Navbar;

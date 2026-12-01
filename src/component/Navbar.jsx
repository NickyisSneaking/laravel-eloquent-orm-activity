import { NavLink } from "react-router-dom";

const link = ({ isActive }) => ({
  marginRight: 20,
  textDecoration: "none",
  color: "#222",
  fontWeight: isActive ? "bold" : "normal",
});

export default function Navbar() {
  return (
    <nav style={{ display: "flex", alignItems: "center", padding: "12px 24px", borderBottom: "1px solid #ddd" }}>
      <strong style={{ marginRight: "auto" }}>React</strong>
      <NavLink to="/" end style={link}>Home</NavLink>
      <NavLink to="/dashboard" style={link}>Dashboard</NavLink>
      <NavLink to="/product" end style={link}>Product Catalog</NavLink>
      <NavLink to="/product/create" style={link}>Add Product</NavLink>
      <NavLink to="/about" style={link}>About Me</NavLink>
    </nav>
  );
}


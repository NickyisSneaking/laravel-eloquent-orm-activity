import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/product", label: "Product Catalog", end: true },
  { to: "/product/create", label: "Add Product" },
  { to: "/about", label: "About Me" },
];

const linkStyle = ({ isActive }) => ({
  display: "block",
  padding: "10px 12px",
  marginBottom: 4,
  borderRadius: 8,
  textDecoration: "none",
  color: isActive ? "#3f43a8" : "#333",
  background: isActive ? "#e8e9fb" : "transparent",
  fontWeight: isActive ? "bold" : "normal",
});

export default function Sidebar() {
  return (
    <aside
      style={{
        width: 230, flexShrink: 0, height: "100vh", position: "sticky", top: 0,
        boxSizing: "border-box", padding: 16, background: "#f7f8fc",
        borderRight: "1px solid #e5e5e5", display: "flex", flexDirection: "column", textAlign: "left",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", marginBottom: 24 }}>
        <div
          style={{
            width: 34, height: 34, borderRadius: 8, background: "#5b5fc7", color: "#fff",
            display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", marginRight: 10,
          }}
        >
          LR
        </div>
        <strong>Laravel + React</strong>
      </div>

      <small style={{ color: "#999", letterSpacing: 1, marginBottom: 8 }}>MENU</small>
      {links.map((l) => (
        <NavLink key={l.to} to={l.to} end={l.end} style={linkStyle}>
          {l.label}
        </NavLink>
      ))}

      <div style={{ marginTop: "auto", display: "flex", alignItems: "center" }}>
        <div
          style={{
            width: 32, height: 32, borderRadius: "50%", background: "#e8e9fb", color: "#3f43a8",
            display: "flex", alignItems: "center", justifyContent: "center", fontWeight: "bold", marginRight: 10,
          }}
        >
          A
        </div>
        <div>
          <div style={{ fontSize: 14 }}>Admin User</div>
          <small style={{ color: "#999" }}>Administrator</small>
        </div>
      </div>
    </aside>
  );
}

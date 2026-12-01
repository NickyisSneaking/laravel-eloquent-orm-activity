import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getDashboard } from "../api/product";
import BarList from "../component/BarList";
import LineChart from "../component/LineChart";
import Donut from "../component/Donut";

const shortPeso = (n) => (n >= 1000 ? "₱" + Math.round(n / 1000) + "K" : "₱" + Math.round(n));
const peso = (n) => "₱" + Number(n || 0).toLocaleString("en-PH", { maximumFractionDigits: 0 });
const peso2 = (n) => "₱" + Number(n || 0).toLocaleString("en-PH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const box = { border: "1px solid #ddd", borderRadius: 8, padding: 16, textAlign: "left", background: "#fff" };
const btn = { display: "inline-block", padding: "8px 14px", borderRadius: 8, textDecoration: "none", fontSize: 14 };

function Panel({ title, subtitle, children }) {
  return (
    <div style={box}>
      <h4 style={{ margin: 0 }}>{title}</h4>
      <small style={{ color: "#777" }}>{subtitle}</small>
      <div style={{ marginTop: 12 }}>{children}</div>
    </div>
  );
}

function Kpi({ label, value, note }) {
  return (
    <div style={box}>
      <small style={{ color: "#777" }}>{label}</small>
      <h2 style={{ margin: "6px 0" }}>{value}</h2>
      <small style={{ color: "#777" }}>{note}</small>
    </div>
  );
}

const grid = { display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 16, marginBottom: 16 };

export default function Dashboard() {
  const [d, setD] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getDashboard()
      .then((res) => setD(res.data))
      .catch(() => setError("Could not load the dashboard. Is the backend running?"));
  }, []);

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  if (!d) return <p>Loading...</p>;

  const k = d.kpis;
  const i = d.insights;
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";
  const today = new Date().toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric" });

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: 16 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 12, marginBottom: 20, textAlign: "left" }}>
        <div>
          <small style={{ color: "#777" }}>{today}</small>
          <h1 style={{ margin: "4px 0" }}>{greeting}, Admin</h1>
          <span style={{ color: "#777" }}>Here is how your catalog and orders are doing.</span>
        </div>
        <div>
          <Link to="/product" style={{ ...btn, background: "#fff", color: "#333", border: "1px solid #ddd" }}>Browse catalog</Link>
          <Link to="/product/create" style={{ ...btn, background: "#5b5fc7", color: "#fff", marginLeft: 8 }}>+ Add product</Link>
        </div>
      </div>

      <div style={grid}>
        <Kpi label="Total sales value" value={peso(k.sales_value)} note={`avg ${peso2(k.avg_per_order)} per order`} />
        <Kpi label="Total products" value={k.total_products.toLocaleString()} note={`across ${k.categories} categories`} />
        <Kpi label="Orders" value={k.orders} note={`${k.units_ordered} units ordered`} />
        <Kpi label="Catalog value" value={peso(k.catalog_value)} note="price x quantity in stock" />
      </div>

       <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16, marginBottom: 16 }}>
        <Panel title="Monthly sales" subtitle="Sales value per month, last 12 months">
          <LineChart data={d.monthly_sales} format={shortPeso} />
        </Panel>
        <Panel title="Products by category" subtitle="Share of the catalog">
          <Donut items={d.products_by_category} />
        </Panel>
      </div>

      <div style={grid}>
        <Panel title="Sales by category" subtitle="Total value of ordered items">
          <BarList items={d.sales_by_category} format={peso} />
        </Panel>
        <Panel title="Recently added" subtitle="Latest products in the catalog">
          {d.recent.map((p) => (
            <div key={p.id} style={{ display: "flex", alignItems: "center", margin: "8px 0" }}>
              {p.image_url ? (
                <img src={p.image_url} alt={p.name} style={{ width: 40, height: 40, objectFit: "cover", borderRadius: 6 }} />
              ) : (
                <div style={{ width: 40, height: 40, borderRadius: 6, background: "#eee", textAlign: "center", lineHeight: "40px" }}>
                  {p.name.charAt(0)}
                </div>
              )}
              <div style={{ flex: 1, marginLeft: 10 }}>
                <div>{p.name}</div>
                <small style={{ color: "#777" }}>#{p.id} · {p.category}</small>
              </div>
              <strong>{peso2(p.price)}</strong>
            </div>
          ))}
          <Link to="/product">View all →</Link>
        </Panel>
      </div>

      <h2 style={{ textAlign: "left" }}>Query insights</h2>

      <div style={grid}>
        <Panel title="Product prices" subtitle="Highest-priced products (top 8)"><BarList items={i.highest} format={peso2} /></Panel>
        <Panel title="Products ordered by price" subtitle="Cheapest first (top 8)"><BarList items={i.cheapest} format={peso2} /></Panel>
        <Panel title="First five products" subtitle="The first five rows in the products table"><BarList items={i.first_five} format={peso2} /></Panel>
        <Panel title="Products per category" subtitle="Share of the catalog"><BarList items={d.products_by_category} /></Panel>
      </div>

      <div style={grid}>
        <Kpi label="Total price" value={peso2(i.price_total)} note="Sum of every product price" />
        <Kpi label="Average price" value={peso2(i.price_avg)} note="Average product price" />
        <Kpi label="Highest price" value={peso2(i.price_max)} note="Most expensive product" />
        <Kpi label="Lowest price" value={peso2(i.price_min)} note="Cheapest product" />
      </div>

      <div style={grid}>
        <Panel title="Total price per category" subtitle="Combined price of each category's products"><BarList items={i.total_per_category} format={peso} /></Panel>
        <Panel title="Average price per category" subtitle="Average product price in each category"><BarList items={i.avg_per_category} format={peso2} /></Panel>
        <Panel title="Lowest price per category" subtitle="Cheapest product in each category"><BarList items={i.min_per_category} format={peso2} /></Panel>
        <Panel title="Average price, ascending" subtitle="Categories from cheapest average to priciest"><BarList items={i.avg_ascending} format={peso2} /></Panel>
      </div>
    </div>
  );
}


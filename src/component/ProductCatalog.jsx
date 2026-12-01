import { useEffect, useState } from "react";
import { getProducts, deleteProduct } from "../api/product";
import { Link } from "react-router-dom";
import ConfirmModal from "./ConfirmModal";

export default function ProductCatalog() {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ current_page: 1, last_page: 1 });
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [toDelete, setToDelete] = useState(null);

  useEffect(() => {
    setLoading(true);
    getProducts(page)
      .then((res) => {
        setProducts(res.data.data);
        setMeta(res.data.meta);
        setError("");
      })
      .catch(() => setError("Could not load products. Is the backend running?"))
      .finally(() => setLoading(false));
  }, [page]);

  const confirmDelete = async () => {
    const p = toDelete;
    setToDelete(null);
    try {
      await deleteProduct(p.id);
      setProducts((list) => list.filter((x) => x.id !== p.id));
    } catch (err) {
      setError(err.response?.data?.message || "Could not delete this product.");
    }
  };

  return (
    <div style={{ maxWidth: 1000, margin: "0 auto" }}>
      <h2>Product Catalog</h2>
      {loading && <p>Loading...</p>}
      {error && <p style={{ color: "red" }}>{error}</p>}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
        {products.map((p) => (
          <div key={p.id} style={{ border: "1px solid #ddd", padding: 12, textAlign: "left" }}>
            {p.image_url ? (
              <img src={p.image_url} alt={p.name} style={{ width: "100%", height: 140, objectFit: "cover" }} />
            ) : (
              <div style={{ height: 140, background: "#eee", display: "flex", alignItems: "center", justifyContent: "center" }}>
                No image
              </div>
            )}
            <h4>{p.name}</h4>
            <small>{p.code || "no code"} {p.manufacturer && `· ${p.manufacturer}`}</small>
            <p>Price: {p.price}<br />Qty: {p.quantity} · {p.status}</p>
            <Link to={`/product/${p.id}/edit`} state={{ product: p }}>Edit</Link>
            <button onClick={() => setToDelete(p)} style={{ margin: 12 }}>Delete</button>
            <ConfirmModal
  open={Boolean(toDelete)}
  title="Delete product?"
  message={toDelete ? `Are you sure you want to delete "${toDelete.name}"?` : ""}
  onConfirm={confirmDelete}
  onCancel={() => setToDelete(null)}
/>

          </div>
        ))}
      </div>

      <div style={{ margin: 20 }}>
        <button disabled={page <= 1} onClick={() => setPage(page - 1)}>Prev</button>
        <span style={{ margin: "0 12px" }}>Page {meta.current_page} of {meta.last_page}</span>
        <button disabled={page >= meta.last_page} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </div>
  );
}
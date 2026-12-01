import { useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { createProduct, updateProduct } from "../api/product";

const empty = {
  code: "", name: "", description: "", manufacturer: "",
  price: "", cost: "", quantity: "",
};

const fields = [
  ["code", "Code (12 Char)", "text"],
  ["name", "Name", "text"],
  ["manufacturer", "Manufacturer", "text"],
  ["price", "Price", "number"],
  ["cost", "Cost", "number"],
  ["quantity", "Quantity", "number"],
];

export default function ProductForm() {
  const { id } = useParams();
  const { state } = useLocation();
  const navigate = useNavigate();
  const editing = Boolean(id);
  const existing = state?.product;

  const [form, setForm] = useState(
    editing && existing
      ? {
          code: existing.code || "",
          name: existing.name || "",
          description: existing.description || "",
          manufacturer: existing.manufacturer || "",
          price: existing.price ?? "",
          cost: existing.cost ?? "",
          quantity: existing.quantity ?? "",
        }
      : empty
  );
  const [image, setImage] = useState(null);
  const [fileKey, setFileKey] = useState(0);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState("");

  if (editing && !existing) {
    return <p>Open this page with the Edit link in the Product Catalog.</p>;
  }

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrors({});
    setMessage("");

    const data = new FormData();
    Object.entries(form).forEach(([k, v]) => data.append(k, v));
    if (image) data.append("image", image);

    try {
      if (editing) {
        await updateProduct(id, data);
        navigate("/product");
      } else {
        await createProduct(data);
        setMessage("Product created!");
        setForm(empty);
        setImage(null);
        setFileKey((k) => k + 1);
      }
    } catch (err) {
      console.error(err);
      if (err.response?.status === 422) {
        setErrors(err.response.data.errors);
      } else if (err.response) {
        setMessage(`Server error ${err.response.status} at ${err.config.baseURL}${err.config.url}`);
      } else {
        setMessage("Cannot reach the server. Is php artisan serve running on port 8000?");
      }
    }
  };

  return (
    <form onSubmit={handleSubmit} className="product-form">
      <h2>{editing ? "Edit Product" : "Create Protected Product"}</h2>

      {fields.slice(0, 2).map(([name, label, type]) => (
        <div key={name}>
          <input name={name} type={type} placeholder={label}
            value={form[name]} onChange={handleChange}
            maxLength={name === "code" ? 12 : undefined} />
          {errors[name] && <small style={{ color: "red" }}>{errors[name][0]}</small>}
        </div>
      ))}

      <textarea name="description" placeholder="Description"
        value={form.description} onChange={handleChange} />

      {fields.slice(2).map(([name, label, type]) => (
        <div key={name}>
          <input name={name} type={type} placeholder={label}
            value={form[name]} onChange={handleChange}
            step={name === "quantity" ? "1" : "0.01"} />
          {errors[name] && <small style={{ color: "red" }}>{errors[name][0]}</small>}
        </div>
      ))}

      <p>
        {editing
          ? "Choose a new picture only if you want to replace the current one."
          : "Drag & drop product picture here or click file input"}
      </p>
      <input key={fileKey} type="file" accept="image/*"
        onChange={(e) => setImage(e.target.files[0])} />
      {errors.image && <small style={{ color: "red" }}>{errors.image[0]}</small>}

      <button type="submit">{editing ? "Save Changes" : "Upload Product"}</button>
      {message && <p>{message}</p>}
    </form>
  );
}
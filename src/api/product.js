import axios from "axios";

const api = axios.create({
    baseURL: "http://localHost:8000/api",
    headers: { Accept: "application/json" },
});

export const createProduct = (formData) => api.post("/products", formData);
export const getProducts = (page = 1, perPage = 12) =>
  api.get("/products", { params: { page, per_page: perPage } });
// PHP can't read files sent with PUT, so we send POST and tell Laravel it's a PUT
export const updateProduct = (id, formData) => {
  formData.append("_method", "PUT");
  return api.post(`/products/${id}`, formData);
};
export const deleteProduct = (id) => api.delete(`/products/${id}`);
export const getDashboard = () => api.get("/dashboard");
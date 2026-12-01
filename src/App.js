import logo from './logo.svg';
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./component/Sidebar";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import ProductForm from "./component/ProductForm";
import ProductCatalog from "./component/ProductCatalog";

function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex", minHeight: "100vh" }}>
        <Sidebar />
        <main className="App" style={{ flex: 1, minWidth: 0, padding: 24 }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/product" element={<ProductCatalog />} />
            <Route path="/product/create" element={<ProductForm />} />
            <Route path="/product/:id/edit" element={<ProductForm />} />
            <Route path="/about" element={<h2>About Me</h2>} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;

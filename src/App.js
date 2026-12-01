import logo from './logo.svg';
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./pages/Home";
import ProductForm from "./component/ProductForm";
import ProductCatalog from "./component/ProductCatalog";

console.log({ Navbar, Home, ProductForm, ProductCatalog});
function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <div className="App">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product" element={<ProductCatalog />} />
          <Route path="/product/create" element={<ProductForm />} />
          <Route path="/about" element={<h2>About Me</h2>} />
          <Route path="/product/:id/edit" element={<ProductForm />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
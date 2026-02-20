import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import AddProduct from "./pages/AddProduct";
import Navbar from "./components/Navbar";
import UpdateProducts from "./pages/UpdateProduct"

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Products />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/product/:id" element={<ProductDetail />} />

        {/* Create Product */}
        <Route path="/add-product" element={<AddProduct />} />
        <Route path="/update-product/:id" element={<UpdateProducts />} />


        {/* 404 Page */}
        <Route path="*" element={<h2 style={{ textAlign: "center" }}>404 Page Not Found</h2>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

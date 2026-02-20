import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import "./AddProduct.css";

export default function AddProduct() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    image: null,
  });

  const [message, setMessage] = useState(null); // success/error
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "image") {
      setForm({ ...form, image: files[0] });
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const data = new FormData();
    data.append("title", form.title);
    data.append("price", form.price);
    data.append("description", form.description);
    data.append("image", form.image);

    try {
      await API.post("/products", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setMessage({ type: "success", text: "Product created successfully!" });

      // redirect to home after short delay
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Error creating product. Please try again!" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-container">
      <h2>Add New Product</h2>

      <form onSubmit={handleSubmit} className="add-product-form">
        <input
          name="title"
          placeholder="Product Title"
          value={form.title}
          onChange={handleChange}
          required
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          required
        />

        <input
          name="image"
          type="file"
          accept="image/*"
          onChange={handleChange}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Creating..." : "Create Product"}
        </button>

        {message && (
          <p className={`message ${message.type}`}>
            {message.text}
          </p>
        )}
      </form>
    </div>
  );
}
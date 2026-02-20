import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../api/axios";
import "./AddProduct.css"; // reuse same styles

export default function UpdateProduct() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    image: null, // can upload new image
  });

  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  // Fetch existing product data
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const res = await API.get(`/products/${id}`);
        setForm({
          title: res.data.title,
          price: res.data.price,
          description: res.data.description,
          image: null, // user can optionally upload a new image
        });
      } catch (err) {
        console.error(err);
        setMessage({ type: "error", text: "Failed to load product data" });
      }
    };

    fetchProduct();
  }, [id]);

  const handleChange = (e) => {
    if (e.target.name === "image") {
      setForm({ ...form, image: e.target.files[0] });
    } else {
      setForm({ ...form, [e.target.name]: e.target.value });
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
    if (form.image) data.append("image", form.image);

    try {
      await API.put(
  `/products/${id}`,
  data,
  {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`,
      "Content-Type": "multipart/form-data"
    }
  }
);
      setMessage({ type: "success", text: "Product updated successfully!" });

      // redirect to home page after 1.5s
      setTimeout(() => navigate("/"), 1500);
    } catch (err) {
      console.error(err);
      setMessage({ type: "error", text: "Error updating product. Try again!" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="add-product-container">
      <h2>Update Product</h2>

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
          onChange={handleChange}
        />
        <button type="submit" disabled={loading}>
          {loading ? "Updating..." : "Update Product"}
        </button>

        {message && (
          <p className={`message ${message.type}`}>{message.text}</p>
        )}
      </form>
    </div>
  );
}
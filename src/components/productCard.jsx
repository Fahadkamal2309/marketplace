import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import API from "../api/axios";

export default function ProductCard({ product }) {
  const navigate = useNavigate();
  const [isFav, setIsFav] = useState(false);
  const [loading, setLoading] = useState(false);

  // Check if product is in user's favorites
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) return;

    const fetchFavorites = async () => {
      try {
        const res = await API.get("/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        setIsFav(res.data.favorites.includes(product._id));
      } catch (err) {
        console.error("Failed to fetch user favorites", err);
      }
    };

    fetchFavorites();
  }, [product._id]);

  // Toggle favorite
  const toggleFavorite = async () => {
    const token = localStorage.getItem("token");
    if (!token) {
      alert("Please login to favorite products");
      return;
    }

    try {
      setLoading(true);
      const res = await API.post(
        `/products/${product._id}/favorite`,
        {},
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setIsFav(res.data.includes(product._id));
    } catch (err) {
      console.error("Favorite error:", err);
      alert("Error toggling favorite");
    } finally {
      setLoading(false);
    }
  };

  // Delete product
  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;

    try {
      await API.delete(`/products/${product._id}`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      alert("Product deleted successfully");
      window.location.reload(); // refresh the product list
    } catch (err) {
      console.error(err);
      alert("Error deleting product");
    }
  };

  // Image URL handling
  const getImageUrl = () => {
    if (!product.image) return "https://via.placeholder.com/300";
    if (product.image.startsWith("http")) return product.image;
    return `${API.defaults.baseURL}/uploads/${product.image}`;
  };

  return (
    <motion.div whileHover={{ scale: 1.03 }} className="product-card">
      <img src={getImageUrl()} alt={product.title} className="product-img" />

      <div className="product-title">{product.title}</div>
      <div className="product-price">₹{product.price}</div>

      <div className="card-buttons">
        <Link className="view-btn" to={`/product/${product._id}`}>
          View
        </Link>

        <button
          className="heart-btn"
          onClick={toggleFavorite}
          disabled={loading}
        >
          {isFav ? "❤️" : "🤍"}
        </button>

        {/* Admin Controls */}
       
          <div className="card-buttons">
            <button
  className="update-btn"
  onClick={() => navigate(`/update-product/${product._id}`)}
>
  Update
</button>
            <button className="delete-btn" onClick={handleDelete}>
              Delete
            </button>
          </div>
      
      </div>
    </motion.div>
  );
}
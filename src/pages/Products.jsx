import { useEffect, useState } from "react";
import API from "../api/axios";
import ProductCard from "../components/productCard";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const res = await API.get("/products", {
          params: { search, page },
        });

        setProducts(res.data);
      } catch (err) {
        console.error(err);
        setError("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, page]);

  return (
    <div className="container">
      <input
        className="search-bar"
        placeholder="Search products..."
        value={search}
        onChange={(e) => {
          setPage(1);
          setSearch(e.target.value);
        }}
      />

      {loading && <p>Loading products...</p>}
      {error && <p className="error">{error}</p>}

      <div className="products-grid">
        {!loading && products.length === 0 && <p>No products found</p>}

        {products.map((p) => (
          <ProductCard key={p._id} product={p} />
        ))}
      </div>

      <div className="pagination">
        <button
          onClick={() => setPage((prev) => Math.max(prev - 1, 1))}
          disabled={page === 1}
        >
          Prev
        </button>

        <span>Page {page}</span>

        <button
          onClick={() => setPage((prev) => prev + 1)}
          disabled={products.length === 0}
        >
          Next
        </button>
      </div>
    </div>
  );
}

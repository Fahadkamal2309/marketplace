import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    API.get(`/products`)
      .then(res => {
        const found = res.data.find(p => p._id === id);
        setProduct(found);
      });
  }, [id]);

  if (!product) return <p>Loading...</p>;

  return (
    <div style={{ padding: 40 }}>
      <h2>{product.title}</h2>
      <img src={product.image} alt="" width="300" />
      <p>{product.description}</p>
      <h3>${product.price}</h3>
    </div>
  );
}

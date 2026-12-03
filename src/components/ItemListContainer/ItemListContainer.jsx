import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ItemList } from "../ItemList/ItemList";
import { getByCategory, getProducts } from "../../services/productsService";
import "./ItemListContainer.css";

export const ItemListContainer = () => {
  const { category } = useParams();
  const [products, setProducts] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    setError(null);

    const request = category ? getByCategory(category) : getProducts();

    request
      .then((data) => setProducts(data))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  }, [category]);

  if (loading) return <p className="status-message">Cargando...</p>;
  if (error) return <p className="error status-message">{error}</p>;

  return (
    <section className="catalog-section">
      <div className="catalog-header">
        <h1 className="page-title">Nuestras plantas</h1>
        <p className="page-subtitle">
          {category
            ? `Categoría: ${category}`
            : "Plantas que le dan vida a tu casa"}
        </p>
      </div>
      <ItemList products={products} />
    </section>
  );
};
